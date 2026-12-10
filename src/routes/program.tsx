// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createFileRoute, Link } from "@tanstack/react-router";
import { Wrench, Download } from "lucide-react";
import { DynamicIcon } from "@/components/site/DynamicIcon";
import { getPublicSiteDataServerFn } from "@/functions/cms-fns";
import { getAccessibleTextColor } from "@/lib/utils";

export const Route = createFileRoute("/program")({
  loader: async () => {
    return await getPublicSiteDataServerFn();
  },
  head: ({ loaderData }) => {
    const siteUrl = loaderData?.settings?.siteUrl ?? "https://goodai.id";
    const siteName = loaderData?.settings?.siteName ?? "AI for Good Journalism";
    const title = `Program — ${siteName}`;
    const description =
      loaderData?.settings?.programDescription ??
      "About AI for Good Journalism program: responsible AI for environmental journalism through research, experimentation, documentation and open resources.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/program` },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/program` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
              { "@type": "ListItem", position: 2, name: "Program", item: `${siteUrl}/program` },
            ],
          }),
        },
      ],
    };
  },
  component: ProgramPage,
});

function ProgramPage() {
  const { settings } = Route.useLoaderData();

  return (
    <>
      <section className="container-x pt-10 sm:pt-14 md:pt-20 pb-12 sm:pb-16">
        <p className="eyebrow">About {settings.siteName}</p>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold max-w-4xl leading-[1.1] text-[#1E1B2E] tracking-tight break-words">
          {settings.programHeadline}
        </h1>
        <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          {settings.programDescription}
        </p>
      </section>

      <section className="bg-[#FAFBFD] border-y border-border">
        <div className="container-x py-14 sm:py-20 md:py-24 grid gap-8 lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <p className="eyebrow">Questions we sit with</p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold leading-[1.15] text-[#1E1B2E] break-words">
              Between promise and responsibility.
            </h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {settings.programThemes.map((t) => (
              <li key={t} className="soft-card p-4 sm:p-5 border-l-4 border-l-[#59B0A0]">
                <p className="font-display text-base sm:text-lg font-bold text-[#1E1B2E]">{t}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  A theme we explore openly with partners.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-14 sm:py-20 md:py-28 lg:py-32">
        <p className="eyebrow">Objectives</p>
        <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold max-w-3xl leading-[1.15] text-[#1E1B2E] break-words">
          Four commitments guiding our work.
        </h2>

        <div className="mt-10 sm:mt-12 grid gap-5 sm:gap-6 md:grid-cols-2">
          {settings.programObjectives.map((o) => {
            const iconColor = getAccessibleTextColor(o.tint);
            return (
              <div
                key={o.title}
                className="soft-card soft-card-hover p-6 sm:p-8 relative overflow-hidden"
              >
                <div
                  className="absolute -top-16 -right-16 h-52 w-52 rounded-full opacity-25"
                  style={{ background: `radial-gradient(closest-side, ${o.tint}, transparent)` }}
                />
                <div className="relative">
                  <span
                    className="grid place-items-center h-12 w-12 rounded-2xl bg-white border border-border shadow-xs"
                    style={{ color: iconColor }}
                  >
                    <DynamicIcon name={o.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 sm:mt-6 font-display text-xl sm:text-2xl font-bold text-[#1E1B2E]">
                    {o.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">
                    {o.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24 md:pb-32">
        <div className="rounded-3xl border border-border p-6 sm:p-10 md:p-14 bg-gradient-to-br from-[#FAF8F5] via-white to-[#FAFBFD] shadow-xs">
          <div className="flex flex-col md:flex-row md:items-end gap-6 sm:gap-8 justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">What we make</p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E1B2E] break-words">
                Research, tools and open resources — all made public.
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/resources"
                className="rounded-full bg-[#4E427F] text-white px-5 py-3 text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#3D3366] transition-colors shadow-xs"
              >
                <Download className="h-4 w-4" />
                Open Resources
              </Link>
              <Link
                to="/journey"
                className="rounded-full border border-border bg-white px-5 py-3 text-xs font-semibold inline-flex items-center justify-center gap-2 hover:border-[#246B5E] hover:bg-[#59B0A0]/5 transition-colors"
              >
                <Wrench className="h-4 w-4" />
                Follow the Journey
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
