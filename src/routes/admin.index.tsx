// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createFileRoute, Link, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Milestone,
  Users,
  Settings,
  Inbox,
  ShieldCheck,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Upload,
  CheckCircle2,
  Download,
  Eye,
  Mail,
  UserCog,
  UserCheck,
  UserPlus,
  Shield,
  Lock,
  Menu,
  X,
  RotateCcw,
  Image as ImageIcon,
} from "lucide-react";
import hero1080Webp from "@/assets/hero-1080.webp";
import why960Webp from "@/assets/why-960.webp";
import { Logo } from "@/components/site/Logo";
import {
  getAdminSessionServerFn,
  logoutServerFn,
  changeAdminPasswordServerFn,
} from "@/functions/auth";
import {
  getAdminDashboardDataServerFn,
  updateSiteSettingsServerFn,
  saveResourceServerFn,
  deleteResourceServerFn,
  saveJourneyPhaseServerFn,
  deleteJourneyPhaseServerFn,
  savePartnerServerFn,
  deletePartnerServerFn,
  updateContactStatusServerFn,
  deleteContactSubmissionServerFn,
  deleteSubscriberServerFn,
  uploadMediaServerFn,
  saveUserServerFn,
  deleteUserServerFn,
} from "@/functions/cms-fns";
import type { ResourceCategory } from "@/db/schema";

export const Route = createFileRoute("/admin/")({
  beforeLoad: async () => {
    const admin = await getAdminSessionServerFn();
    if (!admin) {
      throw redirect({ to: "/admin/login" });
    }
    return { admin };
  },
  loader: async () => {
    return await getAdminDashboardDataServerFn();
  },
  head: () => ({
    meta: [
      { title: "CMS Dashboard — AI for Good Journalism" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboardPage,
});

type DashboardData = Awaited<ReturnType<typeof getAdminDashboardDataServerFn>>;
type ResourceRow = DashboardData["resources"][number];
type PhaseRow = DashboardData["phases"][number];
type PartnerRow = DashboardData["partners"][number];
type UserRow = DashboardData["users"][number];

type TabKey =
  "overview" | "resources" | "journey" | "partners" | "settings" | "inbox" | "users" | "security";

const BRAND_TINTS = [
  { label: "Harmony Teal (#59B0A0)", value: "#59B0A0" },
  { label: "Trust Blue (#52B1E0)", value: "#52B1E0" },
  { label: "Insight Purple (#4E427F)", value: "#4E427F" },
];

const ICON_OPTIONS = [
  "Microscope",
  "Users",
  "Sparkles",
  "FileText",
  "BookOpen",
  "Leaf",
  "Compass",
  "Search",
  "GraduationCap",
  "Handshake",
  "Newspaper",
  "MessageCircle",
  "Wrench",
];

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function AdminDashboardPage() {
  const data = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [toast, setToast] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function showNotification(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  async function refreshData(msg?: string) {
    await router.invalidate();
    if (msg) showNotification(msg);
  }

  async function handleLogout() {
    await logoutServerFn();
    await navigate({ to: "/admin/login" });
  }

  const unreadContactsCount = data.contacts.filter((c) => c.status === "unread").length;
  const isSuperAdmin = data.admin.role === "admin";

  const navigationItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "resources",
      label: `Resources (${data.resources.length})`,
      shortLabel: `Resources (${data.resources.length})`,
      icon: BookOpen,
    },
    {
      id: "journey",
      label: `Journey (${data.phases.length})`,
      shortLabel: `Journey (${data.phases.length})`,
      icon: Milestone,
    },
    {
      id: "partners",
      label: `Partners (${data.partners.length})`,
      shortLabel: `Partners (${data.partners.length})`,
      icon: Users,
    },
    ...(isSuperAdmin
      ? [{ id: "settings", label: "Pages & SEO", shortLabel: "Settings", icon: Settings }]
      : []),
    {
      id: "inbox",
      label: "Inbox & Newsletter",
      shortLabel: "Inbox",
      icon: Inbox,
      badge: unreadContactsCount > 0 ? unreadContactsCount : undefined,
    },
    ...(isSuperAdmin
      ? [
          {
            id: "users",
            label: `Users & Roles (${data.users?.length ?? 1})`,
            shortLabel: `Users (${data.users?.length ?? 1})`,
            icon: UserCog,
          },
        ]
      : []),
    { id: "security", label: "Account Security", shortLabel: "Security", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-hidden bg-[#F7F9FC] text-[#1E1B2E] flex flex-col lg:flex-row">
      {/* 1. MOBILE STICKY APP HEADER (hidden on lg) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-border px-3.5 py-2.5 flex items-center justify-between lg:hidden w-full max-w-full">
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <Logo size="sm" />
          <span className="rounded-full bg-[#4E427F] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            CMS
          </span>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-[#FAFBFD] px-3 py-1.5 text-xs font-semibold text-[#1E1B2E] hover:bg-muted transition-colors shadow-2xs"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span className="capitalize">{activeTab}</span>
          </button>
        </div>
      </header>

      {/* 2. MOBILE MENU DRAWER / MODAL SHEET */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-white animate-fade-in overflow-y-auto">
          <div className="p-4 border-b border-border flex items-center justify-between bg-[#FAFBFD]">
            <div className="flex items-center gap-2">
              <Logo size="sm" />
              <span className="rounded-full bg-[#4E427F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                CMS Menu
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-xl border border-border text-muted-foreground hover:text-foreground"
              aria-label="Close Menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="p-4 space-y-1 flex-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as TabKey);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-xs font-semibold transition-all text-left ${
                    isActive ? "bg-[#4E427F] text-white shadow-xs" : "text-[#1E1B2E] hover:bg-muted"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isActive ? "bg-white text-[#4E427F]" : "bg-[#59B0A0] text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-border bg-[#FAFBFD] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-xs text-[#1E1B2E]">{data.admin.name}</p>
                <p className="text-muted-foreground text-[11px]">{data.admin.email}</p>
              </div>
              <span className="rounded-full bg-[#4E427F]/10 text-[#4E427F] px-2.5 py-0.5 text-[10px] font-bold uppercase">
                {data.admin.role}
              </span>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Link
                to="/"
                target="_blank"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-[#1E1B2E]"
              >
                <ExternalLink className="h-3.5 w-3.5" /> View Live Site
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. MOBILE QUICK HORIZONTAL TAB STRIP */}
      <div className="lg:hidden w-full max-w-full bg-white border-b border-border overflow-x-auto scrollbar-none px-3 py-2 flex gap-1.5 shrink-0">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as TabKey)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                isActive
                  ? "bg-[#4E427F] text-white shadow-2xs"
                  : "bg-[#F7F9FC] text-muted-foreground hover:bg-muted"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.shortLabel || item.label}</span>
              {item.badge && (
                <span className="rounded-full bg-[#59B0A0] text-white px-1.5 py-0.2 text-[9px] font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 4. DESKTOP PERMANENT SIDEBAR (hidden on mobile, flex on lg) */}
      <aside className="hidden lg:flex lg:w-68 bg-white border-r border-border flex-col justify-between shrink-0 h-screen sticky top-0">
        <div className="p-5 overflow-y-auto">
          <div className="flex items-center justify-between gap-2 pb-5 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <Logo size="sm" />
            </Link>
            <span className="rounded-full bg-[#4E427F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              CMS
            </span>
          </div>

          <nav className="mt-5 space-y-1" aria-label="CMS Navigation">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabKey)}
                  className={`w-full flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all text-left ${
                    isActive
                      ? "bg-[#4E427F] text-white shadow-xs"
                      : "text-[#1E1B2E]/80 hover:bg-muted"
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isActive ? "bg-white text-[#4E427F]" : "bg-[#59B0A0] text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-border bg-[#FAFBFD] space-y-3 shrink-0">
          <div className="text-xs min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-bold text-[#1E1B2E] truncate">{data.admin.name}</p>
              <span
                className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                  data.admin.role === "admin"
                    ? "bg-[#4E427F]/10 text-[#4E427F]"
                    : "bg-[#59B0A0]/15 text-[#246B5E]"
                }`}
              >
                {data.admin.role}
              </span>
            </div>
            <p className="text-muted-foreground text-[11px] truncate">{data.admin.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-[#1E1B2E] hover:border-[#4E427F]"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live Site
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* 5. MAIN CONTENT */}
      <main className="flex-1 p-3.5 xs:p-4 sm:p-6 md:p-8 lg:p-10 max-w-6xl w-full max-w-full min-w-0 overflow-x-hidden">
        {toast && (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl bg-[#1E1B2E] text-white px-4 py-3 text-xs font-semibold shadow-lg animate-fade-up"
          >
            <CheckCircle2 className="h-4 w-4 text-[#59B0A0]" />
            {toast}
          </div>
        )}

        {activeTab === "overview" && <OverviewSection data={data} onNavigateTab={setActiveTab} />}
        {activeTab === "resources" && (
          <ResourcesManagerSection resources={data.resources} onRefresh={refreshData} />
        )}
        {activeTab === "journey" && (
          <JourneyManagerSection phases={data.phases} onRefresh={refreshData} />
        )}
        {activeTab === "partners" && (
          <PartnersManagerSection partners={data.partners} onRefresh={refreshData} />
        )}
        {activeTab === "settings" && (
          <SettingsManagerSection settings={data.settings} onRefresh={refreshData} />
        )}
        {activeTab === "inbox" && (
          <InboxManagerSection
            contacts={data.contacts}
            subscribers={data.subscribers}
            onRefresh={refreshData}
          />
        )}
        {activeTab === "users" && (
          <UsersManagerSection
            users={data.users || []}
            currentAdminId={data.admin.id}
            currentAdminRole={data.admin.role}
            onRefresh={refreshData}
          />
        )}
        {activeTab === "security" && (
          <SecurityManagerSection admin={data.admin} onRefresh={refreshData} />
        )}
      </main>
    </div>
  );
}

// ============================================================================
// 1. OVERVIEW SECTION
// ============================================================================
function OverviewSection({
  data,
  onNavigateTab,
}: {
  data: DashboardData;
  onNavigateTab: (t: TabKey) => void;
}) {
  const unreadCount = data.contacts.filter((c) => c.status === "unread").length;

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">MySQL Content Management System</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#1E1B2E]">
          Welcome back, {data.admin.name}
        </h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Seluruh perubahan yang Anda simpan di sini langsung memperbarui database MySQL dan
          meng-invalidate cache SSR halaman publik secara instan.
        </p>
      </div>

      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {[
          {
            label: "Open Resources (OER)",
            value: data.resources.length,
            sub: `${data.resources.filter((r) => r.isFeatured).length} featured`,
            tab: "resources" as TabKey,
            color: "#4E427F",
          },
          {
            label: "Journey Phases",
            value: data.phases.length,
            sub: "Timeline stages",
            tab: "journey" as TabKey,
            color: "#59B0A0",
          },
          {
            label: "Contact Inbox",
            value: data.contacts.length,
            sub: `${unreadCount} unread messages`,
            tab: "inbox" as TabKey,
            color: "#52B1E0",
          },
          {
            label: "Newsletter Subscribers",
            value: data.subscribers.length,
            sub: "Active emails",
            tab: "inbox" as TabKey,
            color: "#246B5E",
          },
          {
            label: "Users & Roles",
            value: data.users?.length ?? 1,
            sub: `${data.users?.filter((u) => u.role === "admin").length ?? 1} admin, ${(data.users?.length ?? 1) - (data.users?.filter((u) => u.role === "admin").length ?? 1)} editor`,
            tab: "users" as TabKey,
            color: "#4E427F",
          },
        ].map((stat) => (
          <button
            key={stat.label}
            onClick={() => onNavigateTab(stat.tab)}
            className="soft-card soft-card-hover p-4 sm:p-5 text-left w-full overflow-hidden"
          >
            <p className="text-xs font-semibold text-muted-foreground truncate">{stat.label}</p>
            <p
              className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold"
              style={{ color: stat.color }}
            >
              {stat.value}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground truncate">{stat.sub} →</p>
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <div className="soft-card p-4 sm:p-6 bg-white overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-base sm:text-lg font-bold truncate">
              Recent Open Resources
            </h2>
            <button
              onClick={() => onNavigateTab("resources")}
              className="text-xs font-semibold text-[#4E427F] hover:underline shrink-0"
            >
              Manage all →
            </button>
          </div>
          <div className="divide-y divide-border">
            {data.resources.slice(0, 5).map((r) => (
              <div key={r.id} className="py-2.5 sm:py-3 flex items-center justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#1E1B2E] truncate">{r.title}</p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {r.category} · {r.fileType} · {r.publishedDateLabel}
                  </p>
                </div>
                <Link
                  to="/resources/$slug"
                  params={{ slug: r.slug }}
                  target="_blank"
                  className="shrink-0 rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold hover:border-[#4E427F]"
                >
                  View
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="soft-card p-4 sm:p-6 bg-white overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-base sm:text-lg font-bold truncate">
              Recent Contact Messages
            </h2>
            <button
              onClick={() => onNavigateTab("inbox")}
              className="text-xs font-semibold text-[#4E427F] hover:underline shrink-0"
            >
              Open inbox →
            </button>
          </div>
          {data.contacts.length === 0 ? (
            <p className="text-xs text-muted-foreground py-6 text-center">
              Belum ada pesan masuk dari halaman Contact.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {data.contacts.slice(0, 5).map((c) => (
                <div key={c.id} className="py-2.5 sm:py-3 flex items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#1E1B2E] truncate">
                      {c.name}{" "}
                      <span className="font-normal text-muted-foreground">({c.email})</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5 break-words">
                      {c.message}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      c.status === "unread"
                        ? "bg-[#59B0A0]/20 text-[#246B5E]"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. RESOURCES (OER) MANAGER SECTION
// ============================================================================
function ResourcesManagerSection({
  resources,
  onRefresh,
}: {
  resources: ResourceRow[];
  onRefresh: (msg?: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState<Partial<ResourceRow> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);

  function startNew() {
    setEditing({
      title: "",
      slug: "",
      category: "Research",
      description: "",
      contentHtml: "<p>Write detailed summary and key findings here...</p>",
      fileType: "PDF",
      fileUrl: "/resources/",
      language: "EN / ID",
      publishedDateLabel: "Nov 2026",
      tint: "#59B0A0",
      thumbnailUrl: "",
      isFeatured: false,
      isPublished: true,
      metaTitle: "",
      metaDescription: "",
      sortOrder: resources.length + 1,
    });
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>, target: "file" | "thumb") {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    if (target === "file") setUploadingFile(true);
    else setUploadingThumb(true);

    try {
      const base64Data = await fileToBase64(file);
      const res = await uploadMediaServerFn({
        data: {
          fileName: file.name,
          mimeType: file.type || "application/octet-stream",
          base64Data,
        },
      });
      if (res.ok) {
        if (target === "file") {
          setEditing({ ...editing, fileUrl: res.url, fileType: res.fileType });
        } else {
          setEditing({ ...editing, thumbnailUrl: res.url });
        }
      }
    } finally {
      setUploadingFile(false);
      setUploadingThumb(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || !editing.title) return;
    setSaving(true);
    try {
      await saveResourceServerFn({
        data: {
          id: editing.id,
          slug: editing.slug || "",
          title: editing.title,
          category: (editing.category as ResourceCategory) || "Research",
          description: editing.description || "",
          contentHtml: editing.contentHtml || "<p></p>",
          fileType: editing.fileType || "PDF",
          fileUrl: editing.fileUrl || "#",
          language: editing.language || "EN / ID",
          publishedDateLabel: editing.publishedDateLabel || "2026",
          tint: editing.tint || "#59B0A0",
          thumbnailUrl: editing.thumbnailUrl || null,
          isFeatured: Boolean(editing.isFeatured),
          isPublished: editing.isPublished !== false,
          metaTitle: editing.metaTitle || null,
          metaDescription: editing.metaDescription || null,
          sortOrder: Number(editing.sortOrder) || 0,
        },
      });
      setEditing(null);
      await onRefresh("Resource berhasil disimpan ke MySQL.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number, title: string) {
    if (!window.confirm(`Hapus resource "${title}"?`)) return;
    await deleteResourceServerFn({ data: { id } });
    await onRefresh("Resource berhasil dihapus.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Knowledge Library</p>
          <h1 className="font-display text-2xl font-extrabold">Open Education Resources (OER)</h1>
        </div>
        <button
          onClick={startNew}
          className="inline-flex items-center gap-2 rounded-full bg-[#4E427F] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#3D3366] shadow-xs"
        >
          <Plus className="h-4 w-4" /> Add Resource
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="soft-card p-6 md:p-8 bg-white space-y-5">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="font-display text-xl font-bold">
              {editing.id ? `Edit Resource #${editing.id}` : "Create New Resource"}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold mb-1">Title *</label>
              <input
                required
                value={editing.title || ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                URL Slug (auto-generated if empty)
              </label>
              <input
                value={editing.slug || ""}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="landscape-review-ai-journalism"
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={editing.category || "Research"}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as ResourceCategory })
                }
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm bg-white"
              >
                <option value="Research">Research</option>
                <option value="Learning Materials">Learning Materials</option>
                <option value="Tools">Tools</option>
                <option value="Documentation">Documentation</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Format</label>
                <input
                  value={editing.fileType || "PDF"}
                  onChange={(e) => setEditing({ ...editing, fileType: e.target.value })}
                  className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Language</label>
                <input
                  value={editing.language || "EN / ID"}
                  onChange={(e) => setEditing({ ...editing, language: e.target.value })}
                  className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Date Label</label>
                <input
                  value={editing.publishedDateLabel || ""}
                  onChange={(e) => setEditing({ ...editing, publishedDateLabel: e.target.value })}
                  placeholder="Mar 2026"
                  className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Short Description *</label>
              <textarea
                required
                rows={2}
                value={editing.description || ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Full Detail Content (HTML supported for `/resources/$slug`)
              </label>
              <textarea
                rows={5}
                value={editing.contentHtml || ""}
                onChange={(e) => setEditing({ ...editing, contentHtml: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-xs font-mono"
              />
            </div>

            {/* Cover Image (Thumbnail) Card */}
            <div className="sm:col-span-2 border border-border rounded-2xl p-4 bg-slate-50/70 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#1E1B2E]">
                    Cover Gambar Resource (Thumbnail)
                  </label>
                  <p className="text-[11px] text-muted-foreground">
                    Ditampilkan di bagian atas kartu katalog materi. Rekomendasi rasio 16:9 (min.
                    640×360px).
                  </p>
                </div>
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    editing.thumbnailUrl
                      ? "bg-[#246B5E]/10 text-[#246B5E]"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {editing.thumbnailUrl ? "Cover Terpasang" : "Warna Polos (Default)"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="relative aspect-[16/9] w-full sm:w-56 overflow-hidden rounded-xl border border-border bg-slate-100 shrink-0 shadow-xs flex items-center justify-center">
                  {editing.thumbnailUrl ? (
                    <img
                      src={editing.thumbnailUrl}
                      alt="Cover Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="h-full w-full flex flex-col items-center justify-center text-muted-foreground gap-1.5 p-3 text-center"
                      style={{
                        background: `linear-gradient(135deg, ${editing.tint || "#59B0A0"}30, ${editing.tint || "#59B0A0"}10)`,
                      }}
                    >
                      <ImageIcon className="h-6 w-6 text-muted-foreground/60" />
                      <span className="text-[10px] font-medium">Belum ada cover gambar</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2.5 flex-1 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E427F] text-white px-3.5 py-2 font-semibold hover:bg-[#3D3366] cursor-pointer shadow-xs transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingThumb
                        ? "Mengunggah cover..."
                        : editing.thumbnailUrl
                          ? "Ganti Cover Gambar"
                          : "Upload Cover Gambar"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif"
                        disabled={uploadingThumb}
                        className="hidden"
                        onChange={(e) => handleUpload(e, "thumb")}
                      />
                    </label>
                    {editing.thumbnailUrl && (
                      <button
                        type="button"
                        onClick={() => setEditing({ ...editing, thumbnailUrl: "" })}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 font-medium text-muted-foreground hover:text-red-600 hover:border-red-200 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Hapus Cover
                      </button>
                    )}
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    Sistem otomatis mengompresi dan mengonversi gambar ke format WebP kualitas 82.
                  </p>
                  {editing.thumbnailUrl && (
                    <p className="text-[11px] font-mono text-muted-foreground truncate">
                      File: <span className="text-[#4E427F]">{editing.thumbnailUrl}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* File PDF / Dokumen Unduhan Card */}
            <div className="sm:col-span-2 border border-border rounded-2xl p-4 bg-slate-50/70 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#1E1B2E]">
                    Berkas Unduhan (File PDF / Dokumen)
                  </label>
                  <p className="text-[11px] text-muted-foreground">
                    File yang otomatis diunduh pengunjung saat mengklik tombol "Download" di halaman
                    materi.
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#4E427F]/10 text-[#4E427F]">
                  Format: {editing.fileType || "PDF"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 items-start">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E427F] text-white px-3.5 py-2 text-xs font-semibold hover:bg-[#3D3366] cursor-pointer shadow-xs transition-colors">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingFile ? "Mengunggah berkas..." : "Upload File PDF / Dokumen Baru"}
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.zip,.md,.txt"
                      disabled={uploadingFile}
                      className="hidden"
                      onChange={(e) => handleUpload(e, "file")}
                    />
                  </label>
                  {editing.fileUrl &&
                    editing.fileUrl !== "#" &&
                    editing.fileUrl !== "/resources/" && (
                      <a
                        href={editing.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-medium text-[#1E1B2E] hover:border-[#4E427F] transition-colors"
                      >
                        <Download className="h-3.5 w-3.5 text-[#4E427F]" />
                        Test Unduh Berkas
                        <ExternalLink className="h-3 w-3 text-muted-foreground" />
                      </a>
                    )}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-muted-foreground mb-1">
                  Atau edit path / URL berkas unduhan secara manual:
                </label>
                <input
                  value={editing.fileUrl || ""}
                  onChange={(e) => setEditing({ ...editing, fileUrl: e.target.value })}
                  placeholder="/resources/nama-file.pdf atau https://..."
                  className="w-full rounded-xl border border-border px-3.5 py-2 text-xs font-mono bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Accent Color Tint</label>
              <select
                value={editing.tint || "#59B0A0"}
                onChange={(e) => setEditing({ ...editing, tint: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm bg-white"
              >
                {BRAND_TINTS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-6 pt-5">
              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.isFeatured)}
                  onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })}
                  className="h-4 w-4 rounded"
                />
                Featured Resource
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.isPublished !== false}
                  onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
                  className="h-4 w-4 rounded"
                />
                Published
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold">Order:</span>
                <input
                  type="number"
                  value={editing.sortOrder ?? 0}
                  onChange={(e) =>
                    setEditing({ ...editing, sortOrder: Number(e.target.value) || 0 })
                  }
                  className="w-16 rounded-xl border border-border px-2.5 py-1 text-xs"
                />
              </div>
            </div>

            <div className="sm:col-span-2 border-t border-border pt-4 mt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#246B5E] mb-3">
                SEO Meta Tags (Optional — auto-filled from Title & Description if blank)
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold mb-1">Meta Title</label>
                  <input
                    value={editing.metaTitle || ""}
                    onChange={(e) => setEditing({ ...editing, metaTitle: e.target.value })}
                    className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Meta Description</label>
                  <input
                    value={editing.metaDescription || ""}
                    onChange={(e) => setEditing({ ...editing, metaDescription: e.target.value })}
                    className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full border border-border px-5 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#4E427F] text-white px-6 py-2 text-xs font-semibold hover:bg-[#3D3366]"
            >
              {saving ? "Saving..." : "Save Resource"}
            </button>
          </div>
        </form>
      )}

      {/* 1. Mobile Cards List */}
      <div className="space-y-3 sm:hidden">
        {resources.map((r) => (
          <div key={r.id} className="soft-card p-4 bg-white space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="h-14 w-20 rounded-xl border border-border overflow-hidden bg-slate-100 shrink-0 flex items-center justify-center">
                {r.thumbnailUrl ? (
                  <img src={r.thumbnailUrl} alt={r.title} className="h-full w-full object-cover" />
                ) : (
                  <div
                    className="h-full w-full flex items-center justify-center text-[10px] font-bold text-muted-foreground"
                    style={{ background: `linear-gradient(135deg, ${r.tint}30, ${r.tint}10)` }}
                  >
                    {r.fileType}
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold">
                    {r.category}
                  </span>
                  <span className="rounded-full bg-muted/60 text-muted-foreground px-2 py-0.5 text-[10px] font-semibold">
                    {r.fileType}
                  </span>
                  {r.isPublished ? (
                    <span className="rounded-full bg-[#59B0A0]/20 text-[#246B5E] px-2 py-0.5 text-[10px] font-bold">
                      Published
                    </span>
                  ) : (
                    <span className="rounded-full bg-muted text-muted-foreground px-2 py-0.5 text-[10px] font-bold">
                      Draft
                    </span>
                  )}
                  {r.isFeatured && (
                    <span className="rounded-full bg-[#4E427F]/15 text-[#4E427F] px-2 py-0.5 text-[10px] font-bold">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-xs font-bold text-[#1E1B2E] line-clamp-2">
                  {r.title}
                </h3>
                <p className="mt-0.5 text-[11px] font-mono text-muted-foreground truncate">
                  /resources/{r.slug}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border text-[11px] text-muted-foreground">
              <span>
                {r.publishedDateLabel} · #{r.sortOrder}
              </span>
              <div className="flex items-center gap-1.5">
                <Link
                  to="/resources/$slug"
                  params={{ slug: r.slug }}
                  target="_blank"
                  className="p-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground"
                  title="Preview"
                >
                  <Eye className="h-3.5 w-3.5" />
                </Link>
                <button
                  onClick={() => setEditing(r)}
                  className="p-1.5 rounded-lg border border-border text-[#4E427F] hover:bg-muted"
                  title="Edit"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(r.id, r.title)}
                  className="p-1.5 rounded-lg border border-border text-destructive hover:bg-destructive/10"
                  title="Delete"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Desktop Table */}
      <div className="hidden sm:block soft-card bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border bg-[#FAFBFD] text-muted-foreground">
                <th className="py-3.5 px-4 font-semibold">#</th>
                <th className="py-3.5 px-4 font-semibold">Title & Slug</th>
                <th className="py-3.5 px-4 font-semibold">Category</th>
                <th className="py-3.5 px-4 font-semibold">Format / Date</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {resources.map((r) => (
                <tr key={r.id} className="hover:bg-muted/30">
                  <td className="py-3.5 px-4 font-mono text-muted-foreground">{r.sortOrder}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-14 rounded-lg border border-border overflow-hidden bg-slate-100 shrink-0 flex items-center justify-center">
                        {r.thumbnailUrl ? (
                          <img
                            src={r.thumbnailUrl}
                            alt={r.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div
                            className="h-full w-full flex items-center justify-center text-[9px] font-bold text-muted-foreground"
                            style={{
                              background: `linear-gradient(135deg, ${r.tint}30, ${r.tint}10)`,
                            }}
                          >
                            {r.fileType}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[#1E1B2E]">{r.title}</p>
                        <p className="text-[11px] font-mono text-muted-foreground">
                          /resources/{r.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold">
                      {r.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground">
                    {r.fileType} · {r.language} · {r.publishedDateLabel}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5">
                      {r.isPublished ? (
                        <span className="rounded-full bg-[#59B0A0]/20 text-[#246B5E] px-2 py-0.5 text-[10px] font-bold">
                          Published
                        </span>
                      ) : (
                        <span className="rounded-full bg-muted text-muted-foreground px-2 py-0.5 text-[10px] font-bold">
                          Draft
                        </span>
                      )}
                      {r.isFeatured && (
                        <span className="rounded-full bg-[#4E427F]/15 text-[#4E427F] px-2 py-0.5 text-[10px] font-bold">
                          Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Link
                        to="/resources/$slug"
                        params={{ slug: r.slug }}
                        target="_blank"
                        className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-[#1E1B2E]"
                        title="Preview SEO Page"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => setEditing(r)}
                        className="p-1.5 rounded-lg hover:bg-muted text-[#4E427F]"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(r.id, r.title)}
                        className="p-1.5 rounded-lg hover:bg-destructive/10 text-destructive"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. JOURNEY TIMELINE MANAGER SECTION
// ============================================================================
function JourneyManagerSection({
  phases,
  onRefresh,
}: {
  phases: PhaseRow[];
  onRefresh: (msg?: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState<Partial<PhaseRow> | null>(null);
  const [outputsText, setOutputsText] = useState("");
  const [saving, setSaving] = useState(false);

  function openEditor(phase?: PhaseRow) {
    if (phase) {
      setEditing(phase);
      setOutputsText((phase.outputs || []).join(", "));
    } else {
      const nextNum = String(phases.length + 1).padStart(2, "0");
      setEditing({
        sortOrder: phases.length + 1,
        phaseNumber: nextNum,
        tag: `Phase ${nextNum}`,
        shortTitle: "",
        shortDesc: "",
        title: "",
        description: "",
        tint: "#59B0A0",
        icon: "Microscope",
        isPublished: true,
      });
      setOutputsText("Key output 1, Key output 2, Key output 3");
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || !editing.title) return;
    setSaving(true);
    try {
      await saveJourneyPhaseServerFn({
        data: {
          id: editing.id,
          sortOrder: Number(editing.sortOrder) || 1,
          phaseNumber: editing.phaseNumber || "01",
          tag: editing.tag || "Phase 01",
          shortTitle: editing.shortTitle || editing.title,
          shortDesc: editing.shortDesc || editing.description || "",
          title: editing.title,
          description: editing.description || "",
          outputs: outputsText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          tint: editing.tint || "#59B0A0",
          icon: editing.icon || "Microscope",
          isPublished: editing.isPublished !== false,
        },
      });
      setEditing(null);
      await onRefresh("Tahapan Journey berhasil disimpan.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number, title: string) {
    if (!window.confirm(`Hapus fase "${title}"?`)) return;
    await deleteJourneyPhaseServerFn({ data: { id } });
    await onRefresh("Fase Journey dihapus.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Program Timeline</p>
          <h1 className="font-display text-2xl font-extrabold">Journey Phases</h1>
        </div>
        <button
          onClick={() => openEditor()}
          className="inline-flex items-center gap-2 rounded-full bg-[#4E427F] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#3D3366]"
        >
          <Plus className="h-4 w-4" /> Add Phase
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="soft-card p-6 md:p-8 bg-white space-y-4">
          <h2 className="font-display text-xl font-bold border-b border-border pb-3">
            {editing.id ? `Edit ${editing.tag}` : "Add New Journey Phase"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Phase Number</label>
              <input
                required
                value={editing.phaseNumber || ""}
                onChange={(e) => setEditing({ ...editing, phaseNumber: e.target.value })}
                placeholder="01"
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Tag Label</label>
              <input
                required
                value={editing.tag || ""}
                onChange={(e) => setEditing({ ...editing, tag: e.target.value })}
                placeholder="Phase 01"
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Sort Order</label>
              <input
                type="number"
                value={editing.sortOrder ?? 1}
                onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Full Phase Title (Journey Page) *
              </label>
              <input
                required
                value={editing.title || ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Short Title (Homepage Card) *
              </label>
              <input
                required
                value={editing.shortTitle || ""}
                onChange={(e) => setEditing({ ...editing, shortTitle: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold mb-1">
                Short Description (Homepage Highlight Card)
              </label>
              <input
                required
                value={editing.shortDesc || ""}
                onChange={(e) => setEditing({ ...editing, shortDesc: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold mb-1">
                Full Description (Journey Timeline)
              </label>
              <textarea
                required
                rows={3}
                value={editing.description || ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold mb-1">
                Phase Outputs (comma-separated)
              </label>
              <input
                value={outputsText}
                onChange={(e) => setOutputsText(e.target.value)}
                placeholder="Landscape review, Field interviews, Reading list"
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Icon</label>
              <select
                value={editing.icon || "Microscope"}
                onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm bg-white"
              >
                {ICON_OPTIONS.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Color Tint</label>
              <select
                value={editing.tint || "#59B0A0"}
                onChange={(e) => setEditing({ ...editing, tint: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm bg-white"
              >
                {BRAND_TINTS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center pt-5">
              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.isPublished !== false}
                  onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
                  className="h-4 w-4 rounded"
                />
                Published
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full border border-border px-5 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#4E427F] text-white px-6 py-2 text-xs font-semibold"
            >
              {saving ? "Saving..." : "Save Phase"}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {phases.map((p) => (
          <div
            key={p.id}
            className="soft-card p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#246B5E]">
                  {p.tag}
                </span>
                <span className="text-xs text-muted-foreground">({p.shortTitle})</span>
              </div>
              <h3 className="mt-1 font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground max-w-2xl">{p.description}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.outputs.map((o) => (
                  <span
                    key={o}
                    className="rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-semibold"
                  >
                    {o}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => openEditor(p)}
                className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold hover:border-[#4E427F]"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p.id, p.title)}
                className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-destructive hover:bg-destructive/10"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 4. PARTNERS MANAGER SECTION
// ============================================================================
function PartnersManagerSection({
  partners,
  onRefresh,
}: {
  partners: PartnerRow[];
  onRefresh: (msg?: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState<Partial<PartnerRow> | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || !editing.name) return;
    setSaving(true);
    try {
      await savePartnerServerFn({
        data: {
          id: editing.id,
          sortOrder: Number(editing.sortOrder) || 1,
          name: editing.name,
          role: editing.role || "",
          description: editing.description || "",
          websiteUrl: editing.websiteUrl || null,
          logoUrl: editing.logoUrl || null,
          tint: editing.tint || "#59B0A0",
          isPublished: editing.isPublished !== false,
        },
      });
      setEditing(null);
      await onRefresh("Data Partner berhasil disimpan.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number, name: string) {
    if (!window.confirm(`Hapus partner "${name}"?`)) return;
    await deletePartnerServerFn({ data: { id } });
    await onRefresh("Partner dihapus.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Collaborators</p>
          <h1 className="font-display text-2xl font-extrabold">Partner Organizations</h1>
        </div>
        <button
          onClick={() =>
            setEditing({
              sortOrder: partners.length + 1,
              name: "",
              role: "",
              description: "",
              websiteUrl: "",
              tint: "#59B0A0",
              isPublished: true,
            })
          }
          className="inline-flex items-center gap-2 rounded-full bg-[#4E427F] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#3D3366]"
        >
          <Plus className="h-4 w-4" /> Add Partner
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="soft-card p-6 bg-white space-y-4">
          <h2 className="font-display text-lg font-bold border-b border-border pb-3">
            {editing.id ? `Edit ${editing.name}` : "New Partner Organization"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold mb-1">Organization Name *</label>
              <input
                required
                value={editing.name || ""}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Role / Subtitle *</label>
              <input
                required
                value={editing.role || ""}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Description *</label>
              <textarea
                required
                rows={2}
                value={editing.description || ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Website URL</label>
              <input
                value={editing.websiteUrl || ""}
                onChange={(e) => setEditing({ ...editing, websiteUrl: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Tint</label>
                <select
                  value={editing.tint || "#59B0A0"}
                  onChange={(e) => setEditing({ ...editing, tint: e.target.value })}
                  className="w-full rounded-xl border border-border px-3 py-2 text-sm bg-white"
                >
                  {BRAND_TINTS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Order</label>
                <input
                  type="number"
                  value={editing.sortOrder ?? 1}
                  onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })}
                  className="w-full rounded-xl border border-border px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full border border-border px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#4E427F] text-white px-5 py-2 text-xs font-semibold"
            >
              {saving ? "Saving..." : "Save Partner"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {partners.map((p) => (
          <div key={p.id} className="soft-card p-6 bg-white flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#246B5E]">
                {p.role}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold">{p.name}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{p.description}</p>
            </div>
            <div className="mt-5 pt-3 border-t border-border flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground">Order #{p.sortOrder}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEditing(p)}
                  className="text-xs font-semibold text-[#4E427F] hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id, p.name)}
                  className="text-xs font-semibold text-destructive hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 5. PAGES & SITE SETTINGS SECTION
// ============================================================================
function SettingsManagerSection({
  settings,
  onRefresh,
}: {
  settings: DashboardData["settings"];
  onRefresh: (msg?: string) => Promise<void>;
}) {
  const [form, setForm] = useState(settings);
  const [themesText, setThemesText] = useState(settings.programThemes.join(", "));
  const [saving, setSaving] = useState(false);
  const [subTab, setSubTab] = useState<"homepage" | "pages" | "seo">("homepage");
  const [uploadingHero, setUploadingHero] = useState(false);
  const [uploadingWhy, setUploadingWhy] = useState(false);

  async function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    field: "heroImage" | "whyImage",
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (field === "heroImage") setUploadingHero(true);
    else setUploadingWhy(true);

    try {
      const base64Data = await fileToBase64(file);
      const res = await uploadMediaServerFn({
        data: {
          fileName: file.name,
          mimeType: file.type || "image/jpeg",
          base64Data,
        },
      });
      if (res.ok) {
        setForm((prev) => ({ ...prev, [field]: res.url }));
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Gagal mengunggah gambar.";
      alert(msg);
    } finally {
      if (field === "heroImage") setUploadingHero(false);
      else setUploadingWhy(false);
      e.target.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSiteSettingsServerFn({
        data: {
          ...form,
          programThemes: themesText
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        },
      });
      await onRefresh("Pengaturan Halaman & SEO berhasil diperbarui.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Global Content & SEO</p>
          <h1 className="font-display text-2xl font-extrabold">Pages & Site Settings</h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[#4E427F] text-white px-6 py-2.5 text-xs font-semibold hover:bg-[#3D3366] shadow-xs"
        >
          {saving ? "Saving changes..." : "Save All Changes"}
        </button>
      </div>

      {/* Sub-Tabs Navigation */}
      <div className="flex border-b border-border gap-2 pb-px overflow-x-auto">
        <button
          type="button"
          onClick={() => setSubTab("homepage")}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
            subTab === "homepage"
              ? "border-[#4E427F] text-[#4E427F] bg-[#4E427F]/5 rounded-t-xl"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <span>🏠</span> Homepage & Banners
        </button>
        <button
          type="button"
          onClick={() => setSubTab("pages")}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
            subTab === "pages"
              ? "border-[#4E427F] text-[#4E427F] bg-[#4E427F]/5 rounded-t-xl"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <span>📄</span> Program & About Pages
        </button>
        <button
          type="button"
          onClick={() => setSubTab("seo")}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
            subTab === "seo"
              ? "border-[#4E427F] text-[#4E427F] bg-[#4E427F]/5 rounded-t-xl"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <span>⚙️</span> Global SEO & Contact
        </button>
      </div>

      {/* Global SEO */}
      {subTab === "seo" && (
        <div className="soft-card p-6 bg-white space-y-4">
          <h2 className="font-display text-lg font-bold border-b border-border pb-2">
            Global SEO & Brand Identity
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold mb-1">Site Name</label>
              <input
                value={form.siteName}
                onChange={(e) => setForm({ ...form, siteName: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Default Tagline</label>
              <input
                value={form.siteTagline}
                onChange={(e) => setForm({ ...form, siteTagline: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Canonical Site URL</label>
              <input
                value={form.siteUrl}
                onChange={(e) => setForm({ ...form, siteUrl: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Default OpenGraph Image URL
              </label>
              <input
                value={form.ogImage}
                onChange={(e) => setForm({ ...form, ogImage: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Global Meta Description</label>
              <textarea
                rows={2}
                value={form.siteDescription}
                onChange={(e) => setForm({ ...form, siteDescription: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* Homepage Hero & Why */}
      {subTab === "homepage" && (
        <div className="soft-card p-6 bg-white space-y-4">
          <h2 className="font-display text-lg font-bold border-b border-border pb-2">
            Homepage Content (Hero & "Why This Matters")
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold mb-1">Hero Badge</label>
              <input
                value={form.heroBadge}
                onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Hero Highlight Phrase (colored in Teal)
              </label>
              <input
                value={form.heroHighlight}
                onChange={(e) => setForm({ ...form, heroHighlight: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Hero Headline</label>
              <input
                value={form.heroTitle}
                onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Hero Subtitle</label>
              <textarea
                rows={2}
                value={form.heroSubtitle}
                onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Hero Floating Field Note</label>
              <input
                value={form.heroFieldNote}
                onChange={(e) => setForm({ ...form, heroFieldNote: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>

            {/* Hero Image Upload */}
            <div className="sm:col-span-2 border-t border-border pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label className="block text-xs font-semibold">
                  Hero Section Image (Gambar Banner Utama)
                </label>
                <span
                  className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                    form.heroImage
                      ? "bg-[#246B5E]/10 text-[#246B5E]"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {form.heroImage ? "Gambar Kustom Aktif" : "Gambar Bawaan (Default)"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full sm:w-64 max-h-44 overflow-hidden rounded-2xl border border-border bg-slate-50 shrink-0 shadow-xs">
                  <img
                    src={form.heroImage || hero1080Webp}
                    alt="Hero Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E427F] text-white px-3.5 py-2 font-semibold hover:bg-[#3D3366] cursor-pointer shadow-xs transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingHero ? "Mengunggah..." : "Upload Gambar Hero"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif"
                        disabled={uploadingHero}
                        onChange={(e) => handleImageUpload(e, "heroImage")}
                        className="hidden"
                      />
                    </label>
                    {form.heroImage && (
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, heroImage: null })}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 font-medium text-muted-foreground hover:text-red-600 hover:border-red-200 transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset ke Default
                      </button>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-[11px]">
                    Rekomendasi rasio 4:3 atau 16:9 (lebar min. 1080px). Sistem otomatis mengonversi
                    ke format WebP agar website tetap cepat dibuka.
                  </p>
                  {form.heroImage && (
                    <p className="text-[11px] text-muted-foreground truncate max-w-sm">
                      URL: <code className="text-[#4E427F] font-mono">{form.heroImage}</code>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Hero Image Upload */}
            <div className="sm:col-span-2 border-t border-border pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label className="block text-xs font-semibold">
                  Hero Section Image (Gambar Banner Utama)
                </label>
                <span
                  className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                    form.heroImage
                      ? "bg-[#246B5E]/10 text-[#246B5E]"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {form.heroImage ? "Gambar Kustom Aktif" : "Gambar Bawaan (Default)"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full sm:w-64 max-h-44 overflow-hidden rounded-2xl border border-border bg-slate-50 shrink-0 shadow-xs">
                  <img
                    src={form.heroImage || hero1080Webp}
                    alt="Hero Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E427F] text-white px-3.5 py-2 font-semibold hover:bg-[#3D3366] cursor-pointer shadow-xs transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingHero ? "Mengunggah..." : "Upload Gambar Hero"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif"
                        disabled={uploadingHero}
                        onChange={(e) => handleImageUpload(e, "heroImage")}
                        className="hidden"
                      />
                    </label>
                    {form.heroImage && (
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, heroImage: null })}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 font-medium text-muted-foreground hover:text-red-600 hover:border-red-200 transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset ke Default
                      </button>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-[11px]">
                    Rekomendasi rasio 4:3 atau 16:9 (lebar min. 1080px). Sistem otomatis mengonversi
                    ke format WebP agar website tetap cepat dibuka.
                  </p>
                  {form.heroImage && (
                    <p className="text-[11px] text-muted-foreground truncate max-w-sm">
                      URL: <code className="text-[#4E427F] font-mono">{form.heroImage}</code>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Why Section Headline</label>
              <input
                value={form.whyTitle}
                onChange={(e) => setForm({ ...form, whyTitle: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Why Highlight Phrase</label>
              <input
                value={form.whyHighlight}
                onChange={(e) => setForm({ ...form, whyHighlight: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2 space-y-2">
              <label className="block text-xs font-semibold">Why Paragraphs (1, 2, 3)</label>
              <textarea
                rows={2}
                value={form.whyParagraph1}
                onChange={(e) => setForm({ ...form, whyParagraph1: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
              />
              <textarea
                rows={2}
                value={form.whyParagraph2}
                onChange={(e) => setForm({ ...form, whyParagraph2: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
              />
              <textarea
                rows={2}
                value={form.whyParagraph3}
                onChange={(e) => setForm({ ...form, whyParagraph3: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
              />
            </div>

            {/* Why Section Image Upload */}
            <div className="sm:col-span-2 border-t border-border pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label className="block text-xs font-semibold">
                  Why Section Image (Gambar "Why This Matters")
                </label>
                <span
                  className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                    form.whyImage
                      ? "bg-[#246B5E]/10 text-[#246B5E]"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {form.whyImage ? "Gambar Kustom Aktif" : "Gambar Bawaan (Default)"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="relative aspect-square w-36 sm:w-40 max-h-40 overflow-hidden rounded-2xl border border-border bg-slate-50 shrink-0 shadow-xs">
                  <img
                    src={form.whyImage || why960Webp}
                    alt="Why Section Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#4E427F] text-white px-3.5 py-2 font-semibold hover:bg-[#3D3366] cursor-pointer shadow-xs transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingWhy ? "Mengunggah..." : "Upload Gambar Why Section"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif"
                        disabled={uploadingWhy}
                        onChange={(e) => handleImageUpload(e, "whyImage")}
                        className="hidden"
                      />
                    </label>
                    {form.whyImage && (
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, whyImage: null })}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 font-medium text-muted-foreground hover:text-red-600 hover:border-red-200 transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset ke Default
                      </button>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-[11px]">
                    Rekomendasi rasio 1:1 (persegi) atau 4:3 (min. 800px). Sistem otomatis
                    mengonversi ke WebP untuk performa maksimal.
                  </p>
                  {form.whyImage && (
                    <p className="text-[11px] text-muted-foreground truncate max-w-sm">
                      URL: <code className="text-[#4E427F] font-mono">{form.whyImage}</code>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Program & About */}
      {subTab === "pages" && (
        <div className="soft-card p-6 bg-white space-y-4">
          <h2 className="font-display text-lg font-bold border-b border-border pb-2">
            Program & About Pages Content
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Program Page Headline</label>
              <input
                value={form.programHeadline}
                onChange={(e) => setForm({ ...form, programHeadline: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Program Page Description</label>
              <textarea
                rows={2}
                value={form.programDescription}
                onChange={(e) => setForm({ ...form, programDescription: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Program Themes (comma-separated)
              </label>
              <input
                value={themesText}
                onChange={(e) => setThemesText(e.target.value)}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2 pt-2 border-t border-border">
              <label className="block text-xs font-semibold mb-1">About Page Headline</label>
              <input
                value={form.aboutHeadline}
                onChange={(e) => setForm({ ...form, aboutHeadline: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mission Statement</label>
              <textarea
                rows={2}
                value={form.aboutMission}
                onChange={(e) => setForm({ ...form, aboutMission: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Vision Statement</label>
              <textarea
                rows={2}
                value={form.aboutVision}
                onChange={(e) => setForm({ ...form, aboutVision: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Approach Description</label>
              <textarea
                rows={2}
                value={form.aboutApproach}
                onChange={(e) => setForm({ ...form, aboutApproach: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* SEO & Contact Info Extension */}
      {subTab === "seo" && (
        <div className="soft-card p-6 bg-white space-y-4">
          <h2 className="font-display text-lg font-bold border-b border-border pb-2">
            Contact & Organization Information
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Primary Contact Organization
              </label>
              <input
                value={form.contactOrg}
                onChange={(e) => setForm({ ...form, contactOrg: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Contact Email</label>
              <input
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Contact Location</label>
              <input
                value={form.contactLocation}
                onChange={(e) => setForm({ ...form, contactLocation: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Response Time Note</label>
              <input
                value={form.responseTimeNote}
                onChange={(e) => setForm({ ...form, responseTimeNote: e.target.value })}
                className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[#4E427F] text-white px-8 py-3 text-xs font-semibold hover:bg-[#3D3366] shadow-xs"
        >
          {saving ? "Saving changes..." : "Save All Page & SEO Settings"}
        </button>
      </div>
    </form>
  );
}

// ============================================================================
// 6. INBOX & NEWSLETTER SUBSCRIBERS SECTION
// ============================================================================
function InboxManagerSection({
  contacts,
  subscribers,
  onRefresh,
}: {
  contacts: DashboardData["contacts"];
  subscribers: DashboardData["subscribers"];
  onRefresh: (msg?: string) => Promise<void>;
}) {
  function exportSubscribersCsv() {
    const header = "id,email,status,created_at\n";
    const rows = subscribers
      .map((s) => `${s.id},"${s.email}",${s.status},${s.createdAt}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "newsletter-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-10">
      <div>
        <p className="eyebrow">Audience Engagement</p>
        <h1 className="font-display text-2xl font-extrabold">Contact Inbox & Newsletter</h1>
      </div>

      {/* Contact Messages */}
      <div className="space-y-4">
        <h2 className="font-display text-lg font-bold">
          Contact Form Submissions ({contacts.length})
        </h2>
        {contacts.length === 0 ? (
          <div className="soft-card p-10 bg-white text-center text-xs text-muted-foreground">
            Belum ada pesan masuk.
          </div>
        ) : (
          <div className="space-y-3">
            {contacts.map((c) => (
              <div key={c.id} className="soft-card p-5 bg-white space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        c.status === "unread"
                          ? "bg-[#59B0A0]/20 text-[#246B5E]"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {c.status}
                    </span>
                    <p className="font-bold text-sm text-[#1E1B2E]">{c.name}</p>
                    {c.organization && (
                      <span className="text-xs text-muted-foreground">· {c.organization}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {c.status === "unread" ? (
                      <button
                        onClick={async () => {
                          await updateContactStatusServerFn({
                            data: { id: c.id, status: "read" },
                          });
                          await onRefresh("Pesan ditandai sudah dibaca.");
                        }}
                        className="rounded-full border border-border px-3 py-1 text-[11px] font-semibold hover:border-[#4E427F]"
                      >
                        Mark as read
                      </button>
                    ) : (
                      <button
                        onClick={async () => {
                          await updateContactStatusServerFn({
                            data: { id: c.id, status: "unread" },
                          });
                          await onRefresh("Pesan ditandai belum dibaca.");
                        }}
                        className="rounded-full border border-border px-3 py-1 text-[11px] font-semibold"
                      >
                        Mark unread
                      </button>
                    )}
                    <button
                      onClick={async () => {
                        await deleteContactSubmissionServerFn({ data: { id: c.id } });
                        await onRefresh("Pesan dihapus.");
                      }}
                      className="rounded-full border border-border px-2.5 py-1 text-[11px] text-destructive hover:bg-destructive/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <a
                    href={`mailto:${c.email}`}
                    className="inline-flex items-center gap-1 text-[#4E427F] font-medium hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" /> {c.email}
                  </a>
                  {c.topic && <span>Topic: {c.topic}</span>}
                  {c.createdAt && <span>{new Date(c.createdAt).toLocaleString()}</span>}
                </div>
                <p className="pt-2 text-xs text-[#1E1B2E] leading-relaxed whitespace-pre-wrap">
                  {c.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Newsletter Subscribers */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">
            Newsletter Subscribers ({subscribers.length})
          </h2>
          {subscribers.length > 0 && (
            <button
              onClick={exportSubscribersCsv}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-1.5 text-xs font-semibold hover:border-[#4E427F]"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
          )}
        </div>

        {/* 1. Mobile Subscribers Cards */}
        <div className="space-y-2.5 sm:hidden">
          {subscribers.map((s) => (
            <div
              key={s.id}
              className="soft-card p-3.5 bg-white flex items-center justify-between gap-2"
            >
              <div className="min-w-0 flex-1">
                <p className="font-medium text-xs text-[#1E1B2E] truncate">{s.email}</p>
                <p className="text-[10px] text-muted-foreground">
                  {s.createdAt
                    ? new Date(s.createdAt).toLocaleDateString("id-ID", {
                        dateStyle: "medium",
                      })
                    : "-"}
                </p>
              </div>
              <button
                onClick={async () => {
                  await deleteSubscriberServerFn({ data: { id: s.id } });
                  await onRefresh("Subscriber dihapus.");
                }}
                className="shrink-0 text-destructive text-xs hover:underline font-semibold p-1"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* 2. Desktop Subscribers Table */}
        <div className="hidden sm:block soft-card bg-white overflow-hidden">
          {subscribers.length === 0 ? (
            <p className="p-8 text-center text-xs text-muted-foreground">
              Belum ada pendaftar newsletter.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-border bg-[#FAFBFD] text-muted-foreground">
                    <th className="py-3 px-4 font-semibold">Email</th>
                    <th className="py-3 px-4 font-semibold">Subscribed At</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {subscribers.map((s) => (
                    <tr key={s.id}>
                      <td className="py-3 px-4 font-medium">{s.email}</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {s.createdAt ? new Date(s.createdAt).toLocaleDateString() : "-"}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={async () => {
                            await deleteSubscriberServerFn({ data: { id: s.id } });
                            await onRefresh("Subscriber dihapus.");
                          }}
                          className="text-destructive hover:underline font-semibold"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. ACCOUNT SECURITY SECTION
// ============================================================================
function SecurityManagerSection({
  admin,
  onRefresh,
}: {
  admin: DashboardData["admin"];
  onRefresh: (msg?: string) => Promise<void>;
}) {
  const [newName, setNewName] = useState(admin.name);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await changeAdminPasswordServerFn({
        data: { currentPassword, newPassword, newName },
      });
      if (res.ok) {
        setCurrentPassword("");
        setNewPassword("");
        await onRefresh("Profil & password admin berhasil diperbarui.");
      } else {
        setError(res.error);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <p className="eyebrow">Administrator</p>
        <h1 className="font-display text-2xl font-extrabold">Account Security</h1>
      </div>

      <form onSubmit={handleSubmit} className="soft-card p-6 bg-white space-y-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Display Name</label>
          <input
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Current Password *</label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            New Password * (min. 6 characters)
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl border border-border px-3.5 py-2 text-sm"
          />
        </div>

        {error && (
          <p className="text-xs font-semibold text-destructive" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[#4E427F] text-white px-6 py-2.5 text-xs font-semibold hover:bg-[#3D3366]"
        >
          {saving ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// 8. USERS & ROLES MANAGER SECTION
// ============================================================================
function UsersManagerSection({
  users,
  currentAdminId,
  currentAdminRole,
  onRefresh,
}: {
  users: UserRow[];
  currentAdminId: number;
  currentAdminRole: string;
  onRefresh: (msg?: string) => Promise<void>;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserRow | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "editor">("editor");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  function openCreateModal() {
    setEditingUser(null);
    setName("");
    setEmail("");
    setPassword("");
    setRole("editor");
    setError(null);
    setModalOpen(true);
  }

  function openEditModal(u: UserRow) {
    setEditingUser(u);
    setName(u.name);
    setEmail(u.email);
    setPassword("");
    setRole(u.role === "admin" ? "admin" : "editor");
    setError(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await saveUserServerFn({
        data: {
          id: editingUser?.id,
          name,
          email,
          password: password.trim() ? password.trim() : undefined,
          role,
        },
      });
      setModalOpen(false);
      await onRefresh(
        editingUser ? "Pengguna berhasil diperbarui." : "Pengguna baru berhasil ditambahkan.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan data pengguna.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(u: UserRow) {
    if (u.id === currentAdminId) {
      alert("Anda tidak dapat menghapus akun Anda sendiri yang sedang aktif.");
      return;
    }
    if (!confirm(`Apakah Anda yakin ingin menghapus pengguna "${u.name}" (${u.email})?`)) {
      return;
    }
    setDeletingId(u.id);
    try {
      await deleteUserServerFn({ data: { id: u.id } });
      await onRefresh("Pengguna berhasil dihapus.");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Gagal menghapus pengguna.");
    } finally {
      setDeletingId(null);
    }
  }

  const adminCount = users.filter((u) => u.role === "admin").length;
  const editorCount = users.filter((u) => u.role === "editor").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Access Control & Team</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#1E1B2E]">
            Users & Roles
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Kelola akun administrator dan editor untuk berkolaborasi mengelola konten jurnalistik.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4E427F] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs w-full sm:w-auto"
        >
          <Plus className="h-4 w-4" /> Tambah User Baru
        </button>
      </div>

      {/* Role Summary Badges */}
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
        <div className="soft-card p-4 flex items-center gap-3 bg-white">
          <div className="h-10 w-10 rounded-xl bg-[#4E427F]/10 flex items-center justify-center text-[#4E427F]">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1E1B2E]">Administrator ({adminCount})</p>
            <p className="text-[11px] text-muted-foreground">
              Akses penuh ke seluruh konfigurasi, CMS, dan user
            </p>
          </div>
        </div>
        <div className="soft-card p-4 flex items-center gap-3 bg-white">
          <div className="h-10 w-10 rounded-xl bg-[#59B0A0]/10 flex items-center justify-center text-[#246B5E]">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1E1B2E]">Editor Konten ({editorCount})</p>
            <p className="text-[11px] text-muted-foreground">
              Akses menulis & mengelola materi Open Resources & Journey
            </p>
          </div>
        </div>
      </div>

      {/* Users List - Responsive Card view on Mobile & Table on sm+ */}
      {/* 1. Mobile Cards */}
      <div className="space-y-3 sm:hidden">
        {users.map((u) => {
          const isCurrent = u.id === currentAdminId;
          const isAdmin = u.role === "admin";
          return (
            <div key={u.id} className="soft-card p-4 bg-white space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-xs uppercase shrink-0 ${
                      isAdmin ? "bg-[#4E427F] text-white" : "bg-[#59B0A0] text-white"
                    }`}
                  >
                    {u.name.slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-[#1E1B2E] truncate flex items-center gap-1.5">
                      {u.name}
                      {isCurrent && (
                        <span className="text-[10px] text-muted-foreground font-normal">
                          (Anda)
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">{u.email}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shrink-0 ${
                    isAdmin ? "bg-[#4E427F]/10 text-[#4E427F]" : "bg-[#59B0A0]/15 text-[#246B5E]"
                  }`}
                >
                  {isAdmin ? <Shield className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}
                  {u.role}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border text-[11px] text-muted-foreground">
                <span>
                  Didaftarkan:{" "}
                  {u.createdAt ? new Date(u.createdAt).toLocaleDateString("id-ID") : "-"}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(u)}
                    className="p-1.5 rounded-lg border border-border text-[#1E1B2E] hover:bg-muted"
                    title="Edit user"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(u)}
                    disabled={isCurrent || deletingId === u.id}
                    className="p-1.5 rounded-lg border border-border text-destructive hover:bg-destructive/10 disabled:opacity-40"
                    title={isCurrent ? "Tidak dapat menghapus akun sendiri" : "Hapus user"}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Desktop Table */}
      <div className="hidden sm:block soft-card bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFBFD] text-muted-foreground border-b border-border">
              <tr>
                <th className="py-3 px-4 font-semibold">User</th>
                <th className="py-3 px-4 font-semibold">Email</th>
                <th className="py-3 px-4 font-semibold">Role</th>
                <th className="py-3 px-4 font-semibold">Dibuat Pada</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => {
                const isCurrent = u.id === currentAdminId;
                const isAdmin = u.role === "admin";
                return (
                  <tr key={u.id} className="hover:bg-[#FAFBFD]/80">
                    <td className="py-3.5 px-4 font-bold text-[#1E1B2E]">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-[11px] uppercase ${
                            isAdmin ? "bg-[#4E427F] text-white" : "bg-[#59B0A0] text-white"
                          }`}
                        >
                          {u.name.slice(0, 2)}
                        </div>
                        <div>
                          <span>{u.name}</span>
                          {isCurrent && (
                            <span className="ml-1.5 rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground font-normal">
                              Akun Anda
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground">{u.email}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isAdmin
                            ? "bg-[#4E427F]/10 text-[#4E427F]"
                            : "bg-[#59B0A0]/15 text-[#246B5E]"
                        }`}
                      >
                        {isAdmin ? (
                          <Shield className="h-3 w-3" />
                        ) : (
                          <UserCheck className="h-3 w-3" />
                        )}
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground">
                      {u.createdAt
                        ? new Date(u.createdAt).toLocaleDateString("id-ID", {
                            dateStyle: "medium",
                          })
                        : "-"}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(u)}
                          className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] font-semibold text-[#1E1B2E] hover:bg-muted transition-colors"
                        >
                          <Pencil className="h-3 w-3" /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(u)}
                          disabled={isCurrent || deletingId === u.id}
                          className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] font-semibold text-destructive hover:bg-destructive/10 disabled:opacity-40 transition-colors"
                          title={isCurrent ? "Tidak dapat menghapus akun sendiri" : "Hapus user"}
                        >
                          <Trash2 className="h-3 w-3" /> Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Dialog for Add / Edit User */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="soft-card w-full max-w-md bg-white p-6 shadow-2xl rounded-2xl animate-fade-up max-h-[90dvh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h2 className="font-display text-lg font-bold text-[#1E1B2E]">
                {editingUser ? "Edit Pengguna" : "Tambah Pengguna Baru"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="text-muted-foreground hover:text-[#1E1B2E] text-xs font-semibold px-2 py-1 rounded-md"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1E1B2E] mb-1">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Budi Santoso"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-border px-3.5 py-2.5 text-xs text-[#1E1B2E] focus:outline-none focus:border-[#4E427F]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E1B2E] mb-1">
                  Alamat Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="nama@media.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-border px-3.5 py-2.5 text-xs text-[#1E1B2E] focus:outline-none focus:border-[#4E427F]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E1B2E] mb-1">
                  {editingUser ? "Password Baru (Opsional)" : "Password Awal *"}
                </label>
                <input
                  type="password"
                  required={!editingUser}
                  minLength={6}
                  placeholder={
                    editingUser
                      ? "Kosongkan bila tidak diubah (min. 6 karakter)"
                      : "Minimal 6 karakter"
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-border px-3.5 py-2.5 text-xs text-[#1E1B2E] focus:outline-none focus:border-[#4E427F]"
                />
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {editingUser
                    ? "Isi hanya jika ingin mereset password akun ini."
                    : "Password untuk login pertama kali."}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E1B2E] mb-1">
                  Peran (Role) *
                </label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <label
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                      role === "editor"
                        ? "border-[#59B0A0] bg-[#59B0A0]/10 font-bold text-[#246B5E]"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="editor"
                      checked={role === "editor"}
                      onChange={() => setRole("editor")}
                      className="sr-only"
                    />
                    <UserCheck className="h-4 w-4 shrink-0" />
                    <div>
                      <p className="text-xs">Editor</p>
                      <p className="text-[10px] font-normal opacity-80">Kelola konten</p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                      role === "admin"
                        ? "border-[#4E427F] bg-[#4E427F]/10 font-bold text-[#4E427F]"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="admin"
                      checked={role === "admin"}
                      onChange={() => setRole("admin")}
                      className="sr-only"
                    />
                    <Shield className="h-4 w-4 shrink-0" />
                    <div>
                      <p className="text-xs">Admin</p>
                      <p className="text-[10px] font-normal opacity-80">Akses penuh</p>
                    </div>
                  </label>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-semibold text-destructive">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-border px-4 py-2 text-xs font-semibold text-[#1E1B2E] hover:bg-muted"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#4E427F] text-white px-5 py-2 text-xs font-semibold hover:bg-[#3D3366] disabled:opacity-60"
                >
                  {saving ? "Menyimpan..." : editingUser ? "Simpan Perubahan" : "Buat Pengguna"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
