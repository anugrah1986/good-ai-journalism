// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Download, Calendar, Globe, FileText, ArrowUpRight } from "lucide-react";
import { getResourceBySlugServerFn } from "@/functions/cms-fns";
import { getAccessibleTextColor } from "@/lib/utils";

export const Route = createFileRoute("/resources_/$slug")({
  loader: async ({ params }) => {
    const result = await getResourceBySlugServerFn({ data: params.slug });
    if (!result.resource) {
      throw notFound();
    }
    return result;
  },
  head: ({ loaderData }) => {
    const r = loaderData?.resource;
    const settings = loaderData?.settings;
    const siteUrl = settings?.siteUrl ?? "https://goodai.id";
    const siteName = settings?.siteName ?? "AI for Good Journalism";
    const title = r?.metaTitle || `${r?.title ?? "Resource"} — ${siteName}`;
    const description = r?.metaDescription || r?.description || "";
    const url = `${siteUrl}/resources/${r?.slug ?? ""}`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "LearningResource",
                name: r?.title,
                description,
                url,
                inLanguage: r?.language,
                learningResourceType: r?.category,
                encodingFormat: r?.fileType,
                isAccessibleForFree: true,
                publisher: {
                  "@type": "Organization",
                  name: siteName,
                  url: siteUrl,
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Open Resources",
                    item: `${siteUrl}/resources`,
                  },
                  { "@type": "ListItem", position: 3, name: r?.title, item: url },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: ResourceDetailPage,
});

function ResourceDetailPage() {
  const { resource: r, related } = Route.useLoaderData();
  if (!r) return null;

  const accentText = getAccessibleTextColor(r.tint);

  return (
    <>
      <section className="container-x pt-8 sm:pt-10 md:pt-16 pb-10 sm:pb-12">
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-[#4E427F] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Open Resources
          </Link>
        </nav>

        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.4fr_0.8fr] items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                style={{ backgroundColor: `${r.tint}22`, color: accentText }}
              >
                {r.category}
              </span>
              <span className="rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-[#1E1B2E]">
                {r.fileType}
              </span>
            </div>

            <h1 className="mt-4 sm:mt-5 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.15] text-[#1E1B2E] tracking-tight break-words">
              {r.title}
            </h1>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed font-medium">
              {r.description}
            </p>

            <div
              className="mt-6 sm:mt-8 soft-card p-5 sm:p-6 md:p-8 prose prose-slate max-w-none text-sm sm:text-base text-[#1E1B2E] leading-relaxed space-y-4 overflow-x-auto break-words [&_h3]:font-display [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-6 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2"
              dangerouslySetInnerHTML={{ __html: r.contentHtml }}
            />
          </div>

          <aside className="soft-card p-5 sm:p-6 md:p-8 lg:sticky lg:top-28">
            {r.thumbnailUrl && (
              <div className="mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-slate-100 shadow-xs">
                <img src={r.thumbnailUrl} alt={r.title} className="h-full w-full object-cover" />
              </div>
            )}
            <p className="eyebrow">Resource details</p>
            <dl className="mt-5 space-y-4 text-xs border-b border-border pb-6">
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-muted-foreground">
                  <FileText className="h-4 w-4 text-[#4E427F]" /> Format
                </dt>
                <dd className="font-bold text-[#1E1B2E]">{r.fileType}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="h-4 w-4 text-[#1B658A]" /> Language
                </dt>
                <dd className="font-bold text-[#1E1B2E]">{r.language}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4 text-[#246B5E]" /> Published
                </dt>
                <dd className="font-bold text-[#1E1B2E]">{r.publishedDateLabel}</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3">
              <a
                href={r.fileUrl || "#"}
                download={
                  r.fileType !== "Web" && r.fileUrl && !r.fileUrl.startsWith("http")
                    ? ""
                    : undefined
                }
                target={r.fileUrl?.startsWith("http") ? "_blank" : undefined}
                rel={r.fileUrl?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4E427F] text-white px-5 py-3 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs text-center"
              >
                <Download className="h-4 w-4" /> Download Resource ({r.fileType})
              </a>
              <p className="text-[11px] text-center text-muted-foreground">
                Openly licensed under Creative Commons BY-SA 4.0.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-12 sm:py-16 border-t border-border">
          <p className="eyebrow mb-4">Related resources</p>
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.id}
                to="/resources/$slug"
                params={{ slug: rel.slug }}
                className="soft-card soft-card-hover p-6 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#246B5E]">
                    {rel.category} · {rel.fileType}
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#1E1B2E] group-hover:text-[#4E427F] transition-colors">
                    {rel.title}
                  </h2>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2">
                    {rel.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#4E427F]">
                  View resource <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
