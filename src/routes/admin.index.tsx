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
} from "lucide-react";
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

type TabKey = "overview" | "resources" | "journey" | "partners" | "settings" | "inbox" | "security";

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

  return (
    <div className="min-h-dvh bg-[#F7F9FC] text-[#1E1B2E] flex flex-col lg:flex-row">
      {/* SIDEBAR */}
      <aside className="w-full lg:w-68 bg-white border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between shrink-0">
        <div className="p-5">
          <div className="flex items-center justify-between gap-2 pb-5 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <Logo size="sm" />
            </Link>
            <span className="rounded-full bg-[#4E427F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              CMS
            </span>
          </div>

          <nav
            className="mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5"
            aria-label="CMS Navigation"
          >
            {[
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              {
                id: "resources",
                label: `Resources (${data.resources.length})`,
                icon: BookOpen,
              },
              { id: "journey", label: `Journey (${data.phases.length})`, icon: Milestone },
              { id: "partners", label: `Partners (${data.partners.length})`, icon: Users },
              { id: "settings", label: "Pages & SEO", icon: Settings },
              {
                id: "inbox",
                label: "Inbox & Newsletter",
                icon: Inbox,
                badge: unreadContactsCount > 0 ? unreadContactsCount : undefined,
              },
              { id: "security", label: "Account Security", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabKey)}
                  className={`flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all text-left ${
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

        <div className="p-5 border-t border-border bg-[#FAFBFD] flex lg:flex-col justify-between items-center lg:items-stretch gap-3">
          <div className="text-xs">
            <p className="font-bold text-[#1E1B2E] truncate">{data.admin.name}</p>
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

      {/* MAIN CONTENT */}
      <main className="flex-1 p-5 md:p-8 lg:p-10 max-w-6xl">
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        ].map((stat) => (
          <button
            key={stat.label}
            onClick={() => onNavigateTab(stat.tab)}
            className="soft-card soft-card-hover p-5 text-left"
          >
            <p className="text-xs font-semibold text-muted-foreground">{stat.label}</p>
            <p className="mt-2 font-display text-3xl font-extrabold" style={{ color: stat.color }}>
              {stat.value}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">{stat.sub} →</p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="soft-card p-6 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold">Recent Open Resources</h2>
            <button
              onClick={() => onNavigateTab("resources")}
              className="text-xs font-semibold text-[#4E427F] hover:underline"
            >
              Manage all →
            </button>
          </div>
          <div className="divide-y divide-border">
            {data.resources.slice(0, 5).map((r) => (
              <div key={r.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1E1B2E] truncate">{r.title}</p>
                  <p className="text-[11px] text-muted-foreground">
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

        <div className="soft-card p-6 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold">Recent Contact Messages</h2>
            <button
              onClick={() => onNavigateTab("inbox")}
              className="text-xs font-semibold text-[#4E427F] hover:underline"
            >
              Open inbox →
            </button>
          </div>
          {data.contacts.length === 0 ? (
            <p className="text-xs text-muted-foreground py-8 text-center">
              Belum ada pesan masuk dari halaman Contact.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {data.contacts.slice(0, 5).map((c) => (
                <div key={c.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1E1B2E]">
                      {c.name}{" "}
                      <span className="font-normal text-muted-foreground">({c.email})</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                      {c.message}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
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

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Format</label>
                <input
                  value={editing.fileType || "PDF"}
                  onChange={(e) => setEditing({ ...editing, fileType: e.target.value })}
                  className="w-full rounded-xl border border-border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Language</label>
                <input
                  value={editing.language || "EN / ID"}
                  onChange={(e) => setEditing({ ...editing, language: e.target.value })}
                  className="w-full rounded-xl border border-border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Date Label</label>
                <input
                  value={editing.publishedDateLabel || ""}
                  onChange={(e) => setEditing({ ...editing, publishedDateLabel: e.target.value })}
                  placeholder="Mar 2026"
                  className="w-full rounded-xl border border-border px-3 py-2 text-sm"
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

            <div>
              <label className="block text-xs font-semibold mb-1">
                Download File URL (or Upload Document)
              </label>
              <div className="flex gap-2">
                <input
                  value={editing.fileUrl || ""}
                  onChange={(e) => setEditing({ ...editing, fileUrl: e.target.value })}
                  className="flex-1 rounded-xl border border-border px-3.5 py-2 text-xs"
                />
                <label className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-muted px-3 py-2 text-xs font-semibold cursor-pointer hover:bg-border">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingFile ? "..." : "Upload"}
                  <input type="file" className="hidden" onChange={(e) => handleUpload(e, "file")} />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Thumbnail Image (Auto-converted to WebP)
              </label>
              <div className="flex gap-2">
                <input
                  value={editing.thumbnailUrl || ""}
                  onChange={(e) => setEditing({ ...editing, thumbnailUrl: e.target.value })}
                  placeholder="/uploads/cover.webp (optional)"
                  className="flex-1 rounded-xl border border-border px-3.5 py-2 text-xs"
                />
                <label className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-muted px-3 py-2 text-xs font-semibold cursor-pointer hover:bg-border">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingThumb ? "..." : "Image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleUpload(e, "thumb")}
                  />
                </label>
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

      <div className="soft-card bg-white overflow-hidden">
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
                    <p className="font-bold text-[#1E1B2E]">{r.title}</p>
                    <p className="text-[11px] font-mono text-muted-foreground">
                      /resources/{r.slug}
                    </p>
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
            <div className="grid grid-cols-2 gap-2">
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

      {/* Global SEO */}
      <div className="soft-card p-6 bg-white space-y-4">
        <h2 className="font-display text-lg font-bold border-b border-border pb-2">
          1. Global SEO & Brand Identity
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
            <label className="block text-xs font-semibold mb-1">Default OpenGraph Image URL</label>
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

      {/* Homepage Hero & Why */}
      <div className="soft-card p-6 bg-white space-y-4">
        <h2 className="font-display text-lg font-bold border-b border-border pb-2">
          2. Homepage Content (Hero & "Why This Matters")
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
        </div>
      </div>

      {/* Program & About */}
      <div className="soft-card p-6 bg-white space-y-4">
        <h2 className="font-display text-lg font-bold border-b border-border pb-2">
          3. Program, About & Contact Information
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

          <div className="sm:col-span-2">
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

          <div>
            <label className="block text-xs font-semibold mb-1">Primary Contact Organization</label>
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

        <div className="soft-card bg-white overflow-hidden">
          {subscribers.length === 0 ? (
            <p className="p-8 text-center text-xs text-muted-foreground">
              Belum ada pendaftar newsletter.
            </p>
          ) : (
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
