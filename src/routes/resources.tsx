import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Download, FileText, BookOpen, Wrench, Layers } from "lucide-react";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Open Resources — AI for Good Journalism" },
      {
        name: "description",
        content:
          "A digital knowledge library of research, learning materials, tools and documentation from AI for Good Journalism initiative.",
      },
      { property: "og:title", content: "Open Resources — AI for Good Journalism" },
      {
        property: "og:description",
        content: "Free, open and openly licensed resources from the program.",
      },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: ResourcesPage,
});

type Cat = "Research" | "Learning Materials" | "Tools" | "Documentation";
const categories: { name: "All" | Cat; icon: React.ReactNode }[] = [
  { name: "All", icon: <Layers className="h-3.5 w-3.5" /> },
  { name: "Research", icon: <FileText className="h-3.5 w-3.5" /> },
  { name: "Learning Materials", icon: <BookOpen className="h-3.5 w-3.5" /> },
  { name: "Tools", icon: <Wrench className="h-3.5 w-3.5" /> },
  { name: "Documentation", icon: <FileText className="h-3.5 w-3.5" /> },
];

type Resource = {
  title: string;
  category: Cat;
  description: string;
  type: string;
  lang: string;
  date: string;
  featured?: boolean;
  tint: string;
};
const resources: Resource[] = [
  {
    title: "Landscape Review: AI in Environmental Journalism",
    category: "Research",
    description: "A synthesis of current tools, practices and open questions across the field.",
    type: "PDF",
    lang: "EN / ID",
    date: "Mar 2026",
    featured: true,
    tint: "#59B0A0",
  },
  {
    title: "Newsroom Needs Assessment (Indonesia)",
    category: "Research",
    description:
      "Findings from interviews with environmental reporters, editors and independent media.",
    type: "PDF",
    lang: "ID",
    date: "Apr 2026",
    featured: true,
    tint: "#52B1E0",
  },
  {
    title: "Co-creation Workshop Kit",
    category: "Learning Materials",
    description:
      "Facilitator notes, activities and worksheets for running responsible AI workshops.",
    type: "ZIP",
    lang: "EN / ID",
    date: "May 2026",
    tint: "#4E427F",
  },
  {
    title: "Prompting for Environmental Reporting",
    category: "Learning Materials",
    description: "A short guide to using generative AI carefully in investigative reporting.",
    type: "PDF",
    lang: "EN",
    date: "Jun 2026",
    tint: "#59B0A0",
  },
  {
    title: "Field Verification Prototype",
    category: "Tools",
    description: "Open prototype for cross-checking claims about environmental data.",
    type: "Web",
    lang: "EN",
    date: "Jul 2026",
    tint: "#52B1E0",
  },
  {
    title: "Bias & Transparency Checklist",
    category: "Documentation",
    description: "A working checklist for newsrooms adopting AI systems.",
    type: "MD",
    lang: "EN / ID",
    date: "Aug 2026",
    tint: "#4E427F",
  },
  {
    title: "Model Card Template for Newsrooms",
    category: "Documentation",
    description: "A lightweight template to document AI models used in reporting.",
    type: "MD",
    lang: "EN",
    date: "Sep 2026",
    tint: "#59B0A0",
  },
  {
    title: "Open Education Resource: Responsible AI 101",
    category: "Learning Materials",
    description: "A modular course introducing responsible AI for journalists and students.",
    type: "Web",
    lang: "EN / ID",
    date: "Oct 2026",
    tint: "#52B1E0",
  },
];

function ResourcesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"All" | Cat>("All");

  const filtered = useMemo(
    () =>
      resources.filter(
        (r) =>
          (cat === "All" || r.category === cat) &&
          (q.trim() === "" || (r.title + r.description).toLowerCase().includes(q.toLowerCase())),
      ),
    [q, cat],
  );

  const featured = resources.filter((r) => r.featured);

  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-10">
        <p className="eyebrow text-[#59B0A0]">Open Resources</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold max-w-4xl leading-[1.08] text-[#1E1B2E]">
          A living <span className="text-[#4E427F]">knowledge library</span>, openly shared.
        </h1>
        <p className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
          Research, learning materials, tools and documentation from AI for Good Journalism
          initiative — free to read, reuse and adapt.
        </p>

        <div className="mt-10 flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <label htmlFor="search" className="sr-only">
              Search resources
            </label>
            <input
              id="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search resources, topics, formats…"
              className="w-full rounded-full border border-border bg-white pl-11 pr-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-[#59B0A0] shadow-xs"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.name}
                onClick={() => setCat(c.name)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  cat === c.name
                    ? "bg-[#4E427F] text-white border-[#4E427F] shadow-xs"
                    : "bg-white border-border text-[#1E1B2E] hover:bg-muted"
                }`}
              >
                {c.icon}
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container-x pb-16">
        <p className="eyebrow text-[#59B0A0] mb-4">Featured</p>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((r) => (
            <ResourceCard key={r.title} r={r} large />
          ))}
        </div>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <p className="eyebrow text-[#59B0A0] mb-4">All resources ({filtered.length})</p>
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-16 text-center">
            <p className="font-display text-2xl font-bold text-[#1E1B2E]">Nothing quite matches.</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Try a different keyword or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => (
              <ResourceCard key={r.title} r={r} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function ResourceCard({ r, large }: { r: Resource; large?: boolean }) {
  return (
    <article className="soft-card soft-card-hover overflow-hidden flex flex-col border border-border">
      <div
        className={`relative ${large ? "h-44" : "h-32"} overflow-hidden`}
        style={{ background: `linear-gradient(135deg, ${r.tint}30, ${r.tint}10)` }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: `radial-gradient(ellipse at 80% 20%, white, transparent 60%)` }}
        />
        <div className="absolute bottom-3 left-4 flex items-center gap-2">
          <span className="rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1E1B2E] shadow-xs">
            {r.category}
          </span>
          <span className="rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1E1B2E] shadow-xs">
            {r.type}
          </span>
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3
          className={`font-display ${large ? "text-xl" : "text-lg"} font-bold text-[#1E1B2E] leading-tight`}
        >
          {r.title}
        </h3>
        <p className="mt-2 text-xs text-muted-foreground flex-1 leading-relaxed">{r.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="font-medium">
            {r.lang} · {r.date}
          </span>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-[#4E427F] text-white px-3 py-1.5 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs">
            <Download className="h-3 w-3" /> Download
          </button>
        </div>
      </div>
    </article>
  );
}
