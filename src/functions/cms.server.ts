import { randomBytes } from "node:crypto";
import { mkdir, writeFile, copyFile, access } from "node:fs/promises";
import path from "node:path";
import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";
import { asc, desc, eq, gt, lt, and, or } from "drizzle-orm";
import { db } from "../db";
import {
  users,
  sessions,
  siteSettings,
  journeyPhases,
  resources,
  partners,
  contactSubmissions,
  newsletterSubscribers,
  type ResourceCategory,
  type ProgramObjectiveItem,
  type AboutValueItem,
  type GlanceCardItem,
  type ContactPathwayItem,
} from "../db/schema";
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_JOURNEY_PHASES,
  DEFAULT_RESOURCES,
  DEFAULT_PARTNERS,
} from "../db/defaults";
import { getOrSetCache, invalidateCache } from "../lib/cache";
import { verifyPassword, hashPassword } from "./password";
import {
  checkRateLimit,
  resetRateLimit,
  getClientIp,
  hashSessionToken,
  sanitizeHtml,
  sanitizeUrl,
  validateUploadFile,
} from "./security.server";

const SESSION_COOKIE_NAME = "good_ai_admin_session";
const SESSION_TTL_DAYS = 7;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  try {
    const rawToken = getCookie(SESSION_COOKIE_NAME);
    if (!rawToken || rawToken.length < 32) return null;

    const hashedToken = hashSessionToken(rawToken);
    const now = new Date();
    const rows = await db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
      })
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(
        and(
          or(eq(sessions.id, hashedToken), eq(sessions.id, rawToken)),
          gt(sessions.expiresAt, now),
        ),
      )
      .limit(1);

    return rows[0] ?? null;
  } catch (err) {
    console.error("Error reading admin session:", err);
    return null;
  }
}

export async function requireAdmin(): Promise<AdminUser> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    throw new Error("UNAUTHORIZED: Silakan login kembali ke dashboard admin.");
  }
  return admin;
}

export async function handleAdminLogin(data: { email: string; password: string }) {
  const ip = getClientIp();
  const email = data.email.trim().toLowerCase().slice(0, 190);
  const rateKey = `login:${ip}:${email}`;

  // OWASP A07: Brute-force protection (max 5 failed attempts per 15 minutes)
  const limit = checkRateLimit(rateKey, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return {
      ok: false as const,
      error: `Terlalu banyak percobaan login gagal. Silakan coba lagi dalam ${limit.retryAfterSeconds} detik.`,
    };
  }

  try {
    const userRows = await db.select().from(users).where(eq(users.email, email)).limit(1);
    const user = userRows[0];

    if (!user || !verifyPassword(data.password, user.passwordHash)) {
      return {
        ok: false as const,
        error: "Email atau password tidak sesuai.",
      };
    }

    resetRateLimit(rateKey);

    // Clean up expired sessions asynchronously
    await db
      .delete(sessions)
      .where(lt(sessions.expiresAt, new Date()))
      .catch(() => undefined);

    const rawToken = randomBytes(32).toString("hex");
    const hashedToken = hashSessionToken(rawToken);
    const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);

    // OWASP A02: Store only the SHA-256 hash of the session token in MySQL
    await db.insert(sessions).values({
      id: hashedToken,
      userId: user.id,
      expiresAt,
    });

    setCookie(SESSION_COOKIE_NAME, rawToken, {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: SESSION_TTL_DAYS * 24 * 60 * 60,
    });

    return {
      ok: true as const,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  } catch (err) {
    console.error("Database error during handleAdminLogin:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return {
      ok: false as const,
      error: `Koneksi database MySQL gagal: ${detail}. Silakan restart terminal 'npm run dev' jika baru saja memperbarui file .env.`,
    };
  }
}

export async function handleAdminLogout() {
  const rawToken = getCookie(SESSION_COOKIE_NAME);
  if (rawToken) {
    const hashedToken = hashSessionToken(rawToken);
    await db.delete(sessions).where(or(eq(sessions.id, hashedToken), eq(sessions.id, rawToken)));
  }
  deleteCookie(SESSION_COOKIE_NAME, { path: "/" });
  return { ok: true };
}

export async function handleChangeAdminPassword(data: {
  currentPassword: string;
  newPassword: string;
  newName?: string;
}) {
  const admin = await requireAdmin();
  const userRows = await db.select().from(users).where(eq(users.id, admin.id)).limit(1);

  const user = userRows[0];
  if (!user || !verifyPassword(data.currentPassword, user.passwordHash)) {
    return { ok: false as const, error: "Password saat ini salah." };
  }
  if (data.newPassword.length < 8) {
    return { ok: false as const, error: "Password baru minimal 8 karakter." };
  }

  await db
    .update(users)
    .set({
      passwordHash: hashPassword(data.newPassword),
      ...(data.newName ? { name: data.newName.trim().slice(0, 190) } : {}),
    })
    .where(eq(users.id, admin.id));

  return { ok: true as const };
}

export async function fetchPublicSiteData() {
  return getOrSetCache("public:site_data", async () => {
    try {
      const [settingsRows, phaseRows, resourceRows, partnerRows] = await Promise.all([
        db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1),
        db
          .select()
          .from(journeyPhases)
          .where(eq(journeyPhases.isPublished, true))
          .orderBy(asc(journeyPhases.sortOrder), asc(journeyPhases.id)),
        db
          .select()
          .from(resources)
          .where(eq(resources.isPublished, true))
          .orderBy(asc(resources.sortOrder), desc(resources.id)),
        db
          .select()
          .from(partners)
          .where(eq(partners.isPublished, true))
          .orderBy(asc(partners.sortOrder), asc(partners.id)),
      ]);

      const rawSettings = settingsRows[0] ?? DEFAULT_SITE_SETTINGS;
      const normalizedSiteUrl =
        rawSettings.siteUrl === "https://www.aiforgoodjournalism.com" ||
        rawSettings.siteUrl === "https://goodai.hahabid.com"
          ? "https://goodai.id"
          : rawSettings.siteUrl;

      return {
        settings: {
          ...DEFAULT_SITE_SETTINGS,
          ...rawSettings,
          siteUrl: normalizedSiteUrl,
          updatedAt:
            "updatedAt" in rawSettings && rawSettings.updatedAt instanceof Date
              ? rawSettings.updatedAt.toISOString()
              : new Date().toISOString(),
        },
        phases: phaseRows.map((p) => ({
          id: p.id,
          sortOrder: p.sortOrder,
          phaseNumber: p.phaseNumber,
          tag: p.tag,
          shortTitle: p.shortTitle,
          shortDesc: p.shortDesc,
          title: p.title,
          description: p.description,
          outputs: Array.isArray(p.outputs) ? p.outputs : [],
          tint: p.tint,
          icon: p.icon,
          isPublished: p.isPublished,
        })),
        resources: resourceRows.map((r) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          category: r.category,
          description: r.description,
          contentHtml: sanitizeHtml(r.contentHtml),
          fileType: r.fileType,
          fileUrl: sanitizeUrl(r.fileUrl, "#"),
          language: r.language,
          publishedDateLabel: r.publishedDateLabel,
          tint: r.tint,
          thumbnailUrl: r.thumbnailUrl ? sanitizeUrl(r.thumbnailUrl) : null,
          isFeatured: r.isFeatured,
          isPublished: r.isPublished,
          metaTitle: r.metaTitle ?? null,
          metaDescription: r.metaDescription ?? null,
          sortOrder: r.sortOrder,
          updatedAt: r.updatedAt instanceof Date ? r.updatedAt.toISOString() : "",
        })),
        partners: partnerRows.map((pt) => ({
          id: pt.id,
          sortOrder: pt.sortOrder,
          name: pt.name,
          role: pt.role,
          description: pt.description,
          websiteUrl: pt.websiteUrl ? sanitizeUrl(pt.websiteUrl) : null,
          logoUrl: pt.logoUrl ? sanitizeUrl(pt.logoUrl) : null,
          tint: pt.tint,
          isPublished: pt.isPublished,
        })),
      };
    } catch (error) {
      console.error("Fallback to default site data (MySQL error):", error);
      return {
        settings: {
          ...DEFAULT_SITE_SETTINGS,
          updatedAt: new Date().toISOString(),
        },
        phases: DEFAULT_JOURNEY_PHASES.map((p, idx) => ({ id: idx + 1, ...p })),
        resources: DEFAULT_RESOURCES.map((r, idx) => ({
          id: idx + 1,
          thumbnailUrl: null,
          updatedAt: new Date().toISOString(),
          ...r,
        })),
        partners: DEFAULT_PARTNERS.map((pt, idx) => ({
          id: idx + 1,
          logoUrl: null,
          ...pt,
        })),
      };
    }
  });
}

export async function handleGetResourceBySlug(slug: string) {
  const safeSlug = slugify(slug);
  const siteData = await fetchPublicSiteData();
  const resource = siteData.resources.find((r) => r.slug === safeSlug) ?? null;
  const related = siteData.resources
    .filter((r) => r.slug !== safeSlug && (resource ? r.category === resource.category : true))
    .slice(0, 3);
  return {
    resource,
    related,
    settings: siteData.settings,
  };
}

export async function handleSubmitContact(data: {
  name: string;
  organization?: string;
  email: string;
  topic?: string;
  message: string;
}) {
  const ip = getClientIp();
  const limit = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return {
      ok: false as const,
      error: "Too many messages submitted recently. Please wait a few minutes.",
    };
  }

  const name = data.name.trim().slice(0, 190);
  const email = data.email.trim().toLowerCase().slice(0, 190);
  const message = data.message.trim().slice(0, 5000);

  if (!name || !email || !message) {
    return { ok: false as const, error: "Name, email, and message are required." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false as const, error: "Please enter a valid email address." };
  }

  await db.insert(contactSubmissions).values({
    name,
    organization: data.organization?.trim().slice(0, 190) || null,
    email,
    topic: data.topic?.trim().slice(0, 190) || null,
    message,
    status: "unread",
  });

  return { ok: true as const };
}

export async function handleSubscribeNewsletter(data: { email: string }) {
  const ip = getClientIp();
  const limit = checkRateLimit(`newsletter:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return {
      ok: false as const,
      error: "Too many subscription requests. Please try again later.",
    };
  }

  const email = data.email.trim().toLowerCase().slice(0, 190);
  if (!email || !EMAIL_REGEX.test(email)) {
    return { ok: false as const, error: "Please enter a valid email address." };
  }

  const existing = await db
    .select()
    .from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.email, email))
    .limit(1);

  if (existing.length === 0) {
    await db.insert(newsletterSubscribers).values({
      email,
      status: "active",
    });
  }

  return { ok: true as const };
}

export async function handleGetAdminDashboardData() {
  const admin = await requireAdmin();

  const [
    settingsRows,
    phaseRows,
    resourceRows,
    partnerRows,
    contactRows,
    subscriberRows,
    userRows,
  ] = await Promise.all([
    db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1),
    db.select().from(journeyPhases).orderBy(asc(journeyPhases.sortOrder), asc(journeyPhases.id)),
    db.select().from(resources).orderBy(asc(resources.sortOrder), desc(resources.id)),
    db.select().from(partners).orderBy(asc(partners.sortOrder), asc(partners.id)),
    db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt)),
    db.select().from(newsletterSubscribers).orderBy(desc(newsletterSubscribers.createdAt)),
    db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        createdAt: users.createdAt,
      })
      .from(users)
      .orderBy(asc(users.id)),
  ]);

  const rawSettings = settingsRows[0] ?? DEFAULT_SITE_SETTINGS;
  const normalizedSiteUrl =
    rawSettings.siteUrl === "https://www.aiforgoodjournalism.com" ||
    rawSettings.siteUrl === "https://goodai.hahabid.com"
      ? "https://goodai.id"
      : rawSettings.siteUrl;

  return {
    admin,
    settings: {
      ...DEFAULT_SITE_SETTINGS,
      ...rawSettings,
      siteUrl: normalizedSiteUrl,
      updatedAt:
        "updatedAt" in rawSettings && rawSettings.updatedAt instanceof Date
          ? rawSettings.updatedAt.toISOString()
          : "",
    },
    phases: phaseRows.map((p) => ({
      ...p,
      outputs: Array.isArray(p.outputs) ? p.outputs : [],
      updatedAt: p.updatedAt instanceof Date ? p.updatedAt.toISOString() : "",
    })),
    resources: resourceRows.map((r) => ({
      ...r,
      createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : "",
      updatedAt: r.updatedAt instanceof Date ? r.updatedAt.toISOString() : "",
    })),
    partners: partnerRows.map((pt) => ({
      ...pt,
      updatedAt: pt.updatedAt instanceof Date ? pt.updatedAt.toISOString() : "",
    })),
    contacts: contactRows.map((c) => ({
      ...c,
      createdAt: c.createdAt instanceof Date ? c.createdAt.toISOString() : "",
    })),
    subscribers: subscriberRows.map((s) => ({
      ...s,
      createdAt: s.createdAt instanceof Date ? s.createdAt.toISOString() : "",
    })),
    users: userRows.map((u) => ({
      ...u,
      role: u.role as "admin" | "editor",
      createdAt: u.createdAt instanceof Date ? u.createdAt.toISOString() : "",
    })),
  };
}

export async function handleUpdateSiteSettings(data: {
  siteName: string;
  siteTagline: string;
  siteDescription: string;
  siteUrl: string;
  ogImage: string;
  contactEmail: string;
  contactLocation: string;
  contactOrg: string;
  contactOrgDesc: string;
  responseTimeNote: string;
  heroBadge: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroFieldNote: string;
  heroImage?: string | null;
  whyEyebrow: string;
  whyTitle: string;
  whyHighlight: string;
  whyParagraph1: string;
  whyParagraph2: string;
  whyParagraph3: string;
  whyImage?: string | null;
  programHeadline: string;
  programDescription: string;
  programThemes: string[];
  programObjectives: ProgramObjectiveItem[];
  aboutHeadline: string;
  aboutMission: string;
  aboutVision: string;
  aboutApproach: string;
  aboutValues: AboutValueItem[];
  glanceCards: GlanceCardItem[];
  contactPathways: ContactPathwayItem[];
}) {
  const admin = await requireAdmin();
  if (admin.role !== "admin") {
    throw new Error("Hanya Admin yang memiliki hak akses untuk mengubah pengaturan Pages & SEO.");
  }
  await db
    .update(siteSettings)
    .set({
      ...data,
      siteUrl: sanitizeUrl(data.siteUrl, "https://goodai.id"),
      ogImage: sanitizeUrl(data.ogImage, "/logo.png"),
      heroImage: data.heroImage ? sanitizeUrl(data.heroImage, "") || null : null,
      whyImage: data.whyImage ? sanitizeUrl(data.whyImage, "") || null : null,
    })
    .where(eq(siteSettings.id, 1));
  invalidateCache();
  return { ok: true as const };
}

export async function handleSaveResource(data: {
  id?: number;
  slug?: string;
  title: string;
  category: ResourceCategory;
  description: string;
  contentHtml: string;
  fileType: string;
  fileUrl: string;
  language: string;
  publishedDateLabel: string;
  tint: string;
  thumbnailUrl?: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  metaTitle?: string | null;
  metaDescription?: string | null;
  sortOrder: number;
}) {
  await requireAdmin();
  const slug = slugify(data.slug || data.title).slice(0, 190);

  const payload = {
    slug,
    title: data.title.trim().slice(0, 250),
    category: data.category,
    description: data.description.trim(),
    contentHtml: sanitizeHtml(data.contentHtml),
    fileType: data.fileType.trim().slice(0, 40) || "PDF",
    fileUrl: sanitizeUrl(data.fileUrl, "#"),
    language: data.language.trim().slice(0, 40) || "EN / ID",
    publishedDateLabel: data.publishedDateLabel.trim().slice(0, 40) || "2026",
    tint: data.tint || "#59B0A0",
    thumbnailUrl: data.thumbnailUrl ? sanitizeUrl(data.thumbnailUrl) : null,
    isFeatured: Boolean(data.isFeatured),
    isPublished: Boolean(data.isPublished),
    metaTitle:
      data.metaTitle?.trim().slice(0, 250) || `${data.title.trim()} — AI for Good Journalism`,
    metaDescription: data.metaDescription?.trim() || data.description.trim(),
    sortOrder: Number(data.sortOrder) || 0,
  };

  if (data.id) {
    await db.update(resources).set(payload).where(eq(resources.id, data.id));
  } else {
    await db.insert(resources).values(payload);
  }

  invalidateCache();
  return { ok: true as const, slug };
}

export async function handleDeleteResource(data: { id: number }) {
  await requireAdmin();
  await db.delete(resources).where(eq(resources.id, data.id));
  invalidateCache();
  return { ok: true as const };
}

export async function handleSaveJourneyPhase(data: {
  id?: number;
  sortOrder: number;
  phaseNumber: string;
  tag: string;
  shortTitle: string;
  shortDesc: string;
  title: string;
  description: string;
  outputs: string[];
  tint: string;
  icon: string;
  isPublished: boolean;
}) {
  await requireAdmin();
  const payload = {
    sortOrder: Number(data.sortOrder) || 1,
    phaseNumber: data.phaseNumber.trim().slice(0, 20),
    tag: data.tag.trim().slice(0, 50),
    shortTitle: data.shortTitle.trim().slice(0, 100),
    shortDesc: data.shortDesc.trim().slice(0, 250),
    title: data.title.trim().slice(0, 190),
    description: data.description.trim(),
    outputs: data.outputs.map((o) => o.trim()).filter(Boolean),
    tint: data.tint || "#59B0A0",
    icon: data.icon || "Microscope",
    isPublished: Boolean(data.isPublished),
  };

  if (data.id) {
    await db.update(journeyPhases).set(payload).where(eq(journeyPhases.id, data.id));
  } else {
    await db.insert(journeyPhases).values(payload);
  }

  invalidateCache();
  return { ok: true as const };
}

export async function handleDeleteJourneyPhase(data: { id: number }) {
  await requireAdmin();
  await db.delete(journeyPhases).where(eq(journeyPhases.id, data.id));
  invalidateCache();
  return { ok: true as const };
}

export async function handleSavePartner(data: {
  id?: number;
  sortOrder: number;
  name: string;
  role: string;
  description: string;
  websiteUrl?: string | null;
  logoUrl?: string | null;
  tint: string;
  isPublished: boolean;
}) {
  await requireAdmin();
  const payload = {
    sortOrder: Number(data.sortOrder) || 1,
    name: data.name.trim().slice(0, 190),
    role: data.role.trim().slice(0, 190),
    description: data.description.trim(),
    websiteUrl: data.websiteUrl ? sanitizeUrl(data.websiteUrl) : null,
    logoUrl: data.logoUrl ? sanitizeUrl(data.logoUrl) : null,
    tint: data.tint || "#59B0A0",
    isPublished: Boolean(data.isPublished),
  };

  if (data.id) {
    await db.update(partners).set(payload).where(eq(partners.id, data.id));
  } else {
    await db.insert(partners).values(payload);
  }

  invalidateCache();
  return { ok: true as const };
}

export async function handleDeletePartner(data: { id: number }) {
  await requireAdmin();
  await db.delete(partners).where(eq(partners.id, data.id));
  invalidateCache();
  return { ok: true as const };
}

export async function handleUpdateContactStatus(data: {
  id: number;
  status: "unread" | "read" | "archived";
}) {
  await requireAdmin();
  await db
    .update(contactSubmissions)
    .set({ status: data.status })
    .where(eq(contactSubmissions.id, data.id));
  return { ok: true as const };
}

export async function handleDeleteContactSubmission(data: { id: number }) {
  await requireAdmin();
  await db.delete(contactSubmissions).where(eq(contactSubmissions.id, data.id));
  return { ok: true as const };
}

export async function handleDeleteSubscriber(data: { id: number }) {
  await requireAdmin();
  await db.delete(newsletterSubscribers).where(eq(newsletterSubscribers.id, data.id));
  return { ok: true as const };
}

export async function handleSaveUser(data: {
  id?: number;
  name: string;
  email: string;
  password?: string;
  role: "admin" | "editor";
}) {
  const currentAdmin = await requireAdmin();
  if (currentAdmin.role !== "admin") {
    throw new Error("Hanya Admin yang memiliki hak akses untuk mengelola pengguna.");
  }

  const name = data.name.trim().slice(0, 190);
  if (!name) {
    throw new Error("Nama lengkap wajib diisi.");
  }

  const email = data.email.trim().toLowerCase().slice(0, 190);
  if (!email || !EMAIL_REGEX.test(email)) {
    throw new Error("Format alamat email tidak valid.");
  }

  const role: "admin" | "editor" = data.role === "editor" ? "editor" : "admin";

  if (data.id) {
    const existing = await db.select().from(users).where(eq(users.id, data.id)).limit(1);
    if (existing.length === 0) {
      throw new Error("Pengguna tidak ditemukan.");
    }

    const duplicates = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(2);
    if (duplicates.some((u) => u.id !== data.id)) {
      throw new Error("Alamat email sudah digunakan oleh pengguna lain.");
    }

    // Guard: Prevent demoting the last admin to editor
    if (existing[0].role === "admin" && role !== "admin") {
      const adminCount = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.role, "admin"));
      if (adminCount.length <= 1) {
        throw new Error("Tidak dapat mengubah peran admin terakhir menjadi editor.");
      }
    }

    if (data.password && data.password.trim().length > 0) {
      if (data.password.trim().length < 6) {
        throw new Error("Password baru minimal 6 karakter.");
      }
      const passwordHash = hashPassword(data.password.trim());
      await db.update(users).set({ name, email, role, passwordHash }).where(eq(users.id, data.id));
    } else {
      await db.update(users).set({ name, email, role }).where(eq(users.id, data.id));
    }

    return { ok: true as const, id: data.id };
  }

  // Creating new user
  if (!data.password || data.password.trim().length < 6) {
    throw new Error("Password awal minimal 6 karakter.");
  }

  const existingEmail = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  if (existingEmail.length > 0) {
    throw new Error("Alamat email sudah terdaftar. Silakan gunakan email lain.");
  }

  const passwordHash = hashPassword(data.password.trim());
  await db.insert(users).values({
    name,
    email,
    passwordHash,
    role,
  });

  return { ok: true as const };
}

export async function handleDeleteUser(data: { id: number }) {
  const currentAdmin = await requireAdmin();
  if (currentAdmin.role !== "admin") {
    throw new Error("Hanya Admin yang memiliki hak akses untuk menghapus pengguna.");
  }

  if (currentAdmin.id === data.id) {
    throw new Error("Anda tidak dapat menghapus akun Anda sendiri yang sedang aktif.");
  }

  const target = await db.select().from(users).where(eq(users.id, data.id)).limit(1);
  if (target.length === 0) {
    throw new Error("Pengguna tidak ditemukan.");
  }

  if (target[0].role === "admin") {
    const adminCount = await db.select({ id: users.id }).from(users).where(eq(users.role, "admin"));
    if (adminCount.length <= 1) {
      throw new Error("Tidak dapat menghapus satu-satunya akun Admin yang tersisa pada sistem.");
    }
  }

  await db.delete(sessions).where(eq(sessions.userId, data.id));
  await db.delete(users).where(eq(users.id, data.id));

  return { ok: true as const };
}

export async function handleUploadMedia(data: {
  fileName: string;
  mimeType: string;
  base64Data: string;
}) {
  await requireAdmin();

  const uploadsDir = path.resolve(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const rawBuffer = Buffer.from(data.base64Data, "base64");
  const ext = path.extname(data.fileName).toLowerCase();
  const baseName = slugify(path.basename(data.fileName, ext)).slice(0, 80) || "media";
  const timestamp = Date.now();

  const isImage =
    data.mimeType.startsWith("image/") &&
    !data.mimeType.includes("svg") &&
    [".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(ext);

  // OWASP A01 / A04: Validate file extension allowlist and maximum file size
  const validation = validateUploadFile(ext, rawBuffer.byteLength, isImage);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  if (isImage) {
    const sharpModule = await import("sharp");
    const sharp = sharpModule.default ?? sharpModule;
    const outFileName = `${baseName}-${timestamp}.webp`;
    const outPath = path.resolve(uploadsDir, outFileName);

    if (!outPath.startsWith(uploadsDir + path.sep)) {
      throw new Error("Invalid file upload path.");
    }

    await sharp(rawBuffer)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outPath);

    await syncUploadToOutputPublic(outFileName, outPath);

    return {
      ok: true as const,
      url: `/uploads/${outFileName}`,
      fileType: "WEBP",
    };
  }

  const outFileName = `${baseName}-${timestamp}${ext}`;
  const outPath = path.resolve(uploadsDir, outFileName);
  if (!outPath.startsWith(uploadsDir + path.sep)) {
    throw new Error("Invalid file upload path.");
  }

  await writeFile(outPath, rawBuffer);
  await syncUploadToOutputPublic(outFileName, outPath);

  return {
    ok: true as const,
    url: `/uploads/${outFileName}`,
    fileType: ext.replace(".", "").toUpperCase(),
  };
}

async function syncUploadToOutputPublic(fileName: string, sourcePath: string) {
  try {
    const outputPublicDir = path.resolve(process.cwd(), ".output", "public");
    await access(outputPublicDir);
    const outputUploadsDir = path.join(outputPublicDir, "uploads");
    await mkdir(outputUploadsDir, { recursive: true });
    await copyFile(sourcePath, path.join(outputUploadsDir, fileName));
  } catch {
    // .output/public does not exist in dev mode; safe to ignore
  }
}
