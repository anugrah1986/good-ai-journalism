// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Download, FileText, BookOpen, Wrench, Layers, ArrowUpRight } from "lucide-react";
import { getPublicSiteDataServerFn } from "@/functions/cms-fns";
import type { ResourceCategory } from "@/db/schema";

export const Route = createFileRoute("/resources")({
  loader: async () => {
    return await getPublicSiteDataServerFn();
  },
  head: ({ loaderData }) => {
    const siteUrl = loaderData?.settings?.siteUrl ?? "https://goodai.id";
    const siteName = loaderData?.settings?.siteName ?? "AI for Good Journalism";
    const title = `Open Resources — ${siteName}`;
    const description =
      "A digital knowledge library of research, learning materials, tools and documentation from AI for Good Journalism initiative.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/resources` },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/resources` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description,
            url: `${siteUrl}/resources`,
          }),
        },
      ],
    };
  },
  component: ResourcesPage,
});

const categories: { name: "All" | ResourceCategory; icon: React.ReactNode }[] = [
  { name: "All", icon: <Layers className="h-3.5 w-3.5" /> },
  { name: "Research", icon: <FileText className="h-3.5 w-3.5" /> },
  { name: "Learning Materials", icon: <BookOpen className="h-3.5 w-3.5" /> },
  { name: "Tools", icon: <Wrench className="h-3.5 w-3.5" /> },
  { name: "Documentation", icon: <FileText className="h-3.5 w-3.5" /> },
];

type LoadedResource = Awaited<ReturnType<typeof getPublicSiteDataServerFn>>["resources"][number];

function ResourcesPage() {
  const { resources } = Route.useLoaderData();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"All" | ResourceCategory>("All");

  const filtered = useMemo(
    () =>
      resources.filter(
        (r) =>
          (cat === "All" || r.category === cat) &&
          (q.trim() === "" ||
            (r.title + " " + r.description).toLowerCase().includes(q.toLowerCase())),
      ),
    [resources, q, cat],
  );

  const featured = useMemo(() => resources.filter((r) => r.isFeatured), [resources]);

  return (
    <>
      <section className="container-x pt-10 sm:pt-14 md:pt-20 pb-8 sm:pb-10">
        <p className="eyebrow">Open Resources</p>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold max-w-4xl leading-[1.1] text-[#1E1B2E] tracking-tight break-words">
          A living <span className="text-[#4E427F]">knowledge library</span>, openly shared.
        </h1>
        <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          Research, learning materials, tools and documentation from AI for Good Journalism
          initiative — free to read, reuse and adapt.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col md:flex-row md:items-center gap-3 sm:gap-4">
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
      {featured.length > 0 && (
        <section className="container-x pb-12 sm:pb-16">
          <p className="eyebrow mb-4">Featured</p>
          <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
            {featured.map((r) => (
              <ResourceCard key={r.id} r={r} large />
            ))}
          </div>
        </section>
      )}

      <section className="container-x pb-16 sm:pb-24 md:pb-32">
        <p className="eyebrow mb-4">All resources ({filtered.length})</p>
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-10 sm:p-16 text-center">
            <p className="font-display text-xl sm:text-2xl font-bold text-[#1E1B2E]">
              Nothing quite matches.
            </p>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
              Try a different keyword or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => (
              <ResourceCard key={r.id} r={r} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function ResourceCard({ r, large }: { r: LoadedResource; large?: boolean }) {
  return (
    <article className="soft-card soft-card-hover overflow-hidden flex flex-col border border-border group">
      <div
        className={`relative ${large ? "h-48 sm:h-52" : "h-36 sm:h-40"} overflow-hidden`}
        style={{ background: `linear-gradient(135deg, ${r.tint}35, ${r.tint}15)` }}
      >
        {r.thumbnailUrl ? (
          <>
            <img
              src={r.thumbnailUrl}
              alt={r.title}
              loading="lazy"
              decoding="async"
              width={640}
              height={360}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-25">
            <BookOpen className="h-14 w-14 text-[#4E427F]" />
          </div>
        )}
        <div className="absolute bottom-3 left-4 flex items-center gap-2 z-10">
          <span className="rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1E1B2E] shadow-xs">
            {r.category}
          </span>
          <span className="rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1E1B2E] shadow-xs">
            {r.fileType}
          </span>
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3
          className={`font-display ${large ? "text-xl" : "text-lg"} font-bold text-[#1E1B2E] leading-tight`}
        >
          <Link
            to="/resources/$slug"
            params={{ slug: r.slug }}
            className="hover:text-[#4E427F] transition-colors"
          >
            {r.title}
          </Link>
        </h3>
        <p className="mt-2 text-xs text-muted-foreground flex-1 leading-relaxed">{r.description}</p>
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground gap-3">
          <span className="font-medium truncate">
            {r.language} · {r.publishedDateLabel}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/resources/$slug"
              params={{ slug: r.slug }}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-[#1E1B2E] hover:border-[#246B5E] transition-colors"
            >
              Read <ArrowUpRight className="h-3 w-3" />
            </Link>
            <a
              href={r.fileUrl || "#"}
              download={
                r.fileType !== "Web" && r.fileUrl && !r.fileUrl.startsWith("http") ? "" : undefined
              }
              target={r.fileUrl?.startsWith("http") ? "_blank" : undefined}
              rel={r.fileUrl?.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#4E427F] text-white px-3 py-1.5 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs"
            >
              <Download className="h-3 w-3" /> Download
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
