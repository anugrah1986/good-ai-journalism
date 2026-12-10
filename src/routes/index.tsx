// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import heroAvif from "@/assets/hero-1080.avif";
import hero1080Webp from "@/assets/hero-1080.webp";
import hero640Webp from "@/assets/hero-640.webp";
import why960Webp from "@/assets/why-960.webp";
import why640Webp from "@/assets/why-640.webp";
import { BackgroundShapes } from "@/components/site/Shapes";
import { DynamicIcon } from "@/components/site/DynamicIcon";
import { getPublicSiteDataServerFn } from "@/functions/cms-fns";
import { getAccessibleTextColor } from "@/lib/utils";

export const Route = createFileRoute("/")({
  loader: async () => {
    return await getPublicSiteDataServerFn();
  },
  head: ({ loaderData }) => {
    const settings = loaderData?.settings;
    const siteName = settings?.siteName ?? "AI for Good Journalism";
    const title = `${siteName} — ${settings?.siteTagline ?? "Responsible AI for Environmental Journalism"}`;
    const description =
      settings?.siteDescription ??
      "Exploring Responsible Artificial Intelligence for Environmental Journalism in Indonesia. An initiative by Icebauhaus, Labtek Indie and BandungBergerak.";
    const siteUrl = settings?.siteUrl ?? "https://goodai.id";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/` },
      ],
      links: [
        { rel: "canonical", href: `${siteUrl}/` },
        {
          rel: "preload",
          as: "image",
          href: settings?.heroImage || heroAvif,
          type: settings?.heroImage ? "image/webp" : "image/avif",
          fetchPriority: "high",
        },
      ],
    };
  },
  component: Home,
});

function renderHighlightedText(fullText: string, highlight: string, highlightClassName: string) {
  if (!highlight || !fullText.includes(highlight)) {
    return fullText;
  }
  const idx = fullText.indexOf(highlight);
  const before = fullText.slice(0, idx);
  const after = fullText.slice(idx + highlight.length);
  return (
    <>
      {before}
      <span className={highlightClassName}>{highlight}</span>
      {after}
    </>
  );
}

function Home() {
  const { settings, phases, partners } = Route.useLoaderData();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <BackgroundShapes />
        <div className="container-x relative pt-8 sm:pt-12 md:pt-16 pb-16 sm:pb-20 md:pb-28">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 items-center">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59B0A0]/40 bg-[#59B0A0]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1E1B2E]">
                <span className="h-2 w-2 rounded-full bg-[#246B5E]" />
                {settings.heroBadge}
              </div>
              <h1 className="mt-5 sm:mt-6 font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-[3.8rem] font-extrabold leading-[1.08] text-[#1E1B2E] tracking-tight break-words">
                {renderHighlightedText(
                  settings.heroTitle,
                  settings.heroHighlight,
                  "text-[#246B5E]",
                )}
              </h1>
              <p className="mt-5 sm:mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                <strong className="text-[#4E427F] font-semibold">{settings.siteName}</strong>{" "}
                {settings.heroSubtitle.replace(/^AI for Good Journalism\s*/i, "")}
              </p>
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/program"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4E427F] text-white px-6 py-3 text-sm font-semibold hover:bg-[#3D3366] shadow-xs transition-colors"
                >
                  Explore the Program <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/resources"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold hover:border-[#246B5E] hover:bg-[#59B0A0]/5 transition-colors"
                >
                  View Open Resources
                </Link>
              </div>

              <dl className="mt-10 sm:mt-12 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg border-t border-border pt-6">
                {[
                  { k: String(partners.length || 3), v: "Partner organizations" },
                  { k: String(phases.length || 5), v: "Program phases" },
                  { k: "∞", v: "Open resources" },
                ].map((s) => (
                  <div key={s.v} className="min-w-0">
                    <dt className="font-display text-2xl sm:text-3xl font-extrabold text-[#4E427F]">
                      {s.k}
                    </dt>
                    <dd className="text-[11px] sm:text-xs font-medium text-muted-foreground mt-1 leading-snug">
                      {s.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative animate-fade-up" style={{ animationDelay: "150ms" }}>
              <div className="relative aspect-[4/3] sm:aspect-[5/6] max-h-[540px] overflow-hidden rounded-3xl border border-border shadow-lg">
                {settings.heroImage ? (
                  <img
                    src={settings.heroImage}
                    alt="AI for Good Journalism Hero"
                    width={1080}
                    height={810}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <picture>
                    <source srcSet={heroAvif} type="image/avif" />
                    <source
                      srcSet={`${hero640Webp} 640w, ${hero1080Webp} 1080w`}
                      sizes="(max-width: 768px) 92vw, 560px"
                      type="image/webp"
                    />
                    <img
                      src={hero1080Webp}
                      alt="An Indonesian journalist with a notebook amid tropical landscapes and abstract shapes representing knowledge networks."
                      width={1080}
                      height={810}
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                )}
              </div>
              <div className="absolute bottom-3 left-3 sm:-bottom-5 sm:-left-5 hidden sm:block soft-card p-4 sm:p-4.5 max-w-[220px] md:max-w-[240px] bg-white/95 backdrop-blur-xs border border-[#59B0A0]/30 shadow-md">
                <p className="eyebrow">Field note</p>
                <p className="mt-1 text-xs font-medium text-[#1E1B2E] leading-snug">
                  {settings.heroFieldNote}
                </p>
              </div>
              <div className="absolute top-3 right-3 sm:-top-4 sm:-right-4 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-xs border border-[#52B1E0]/30 px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-[#4E427F] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#1B658A]" /> Human × AI × Environment
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE / partners strip */}
      <section aria-label="Collaborators" className="border-y border-border bg-[#FAFBFD]">
        <div className="container-x py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-[#246B5E] shrink-0">
            A collaboration by
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 sm:gap-x-10 gap-y-2 font-display text-base sm:text-lg font-bold text-[#1E1B2E]">
            {partners.map((p, idx) => (
              <span key={p.id} className="inline-flex items-center gap-6 sm:gap-10">
                {idx > 0 && <span className="text-border">·</span>}
                <span>{p.name}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="container-x py-14 sm:py-20 md:py-28 lg:py-32">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20 items-center">
          <div className="relative aspect-[4/3] sm:aspect-square max-h-[500px] overflow-hidden rounded-3xl border border-border shadow-xs">
            {settings.whyImage ? (
              <img
                src={settings.whyImage}
                alt="Why this matters illustration"
                loading="lazy"
                decoding="async"
                width={960}
                height={960}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={why960Webp}
                srcSet={`${why640Webp} 640w, ${why960Webp} 960w`}
                sizes="(max-width: 768px) 92vw, 560px"
                alt="Hands holding an open notebook with pressed leaves and sketches surrounded by tropical plants."
                loading="lazy"
                decoding="async"
                width={960}
                height={960}
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div>
            <p className="eyebrow">{settings.whyEyebrow}</p>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E1B2E] leading-[1.15] break-words">
              {renderHighlightedText(settings.whyTitle, settings.whyHighlight, "text-[#1B658A]")}
            </h2>
            <div className="mt-5 sm:mt-6 space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed font-medium">
              <p>{settings.whyParagraph1}</p>
              <p>{settings.whyParagraph2}</p>
              <p className="text-[#1E1B2E] font-semibold">{settings.whyParagraph3}</p>
            </div>
          </div>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section className="bg-[#FAFBFD] border-y border-border">
        <div className="container-x py-14 sm:py-20 md:py-28 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="eyebrow">Project at a glance</p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold max-w-2xl leading-[1.15] text-[#1E1B2E] break-words">
                A shared inquiry across research, journalism and technology.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4E427F] hover:text-[#246B5E] transition-colors shrink-0"
            >
              Read the full brief →
            </Link>
          </div>
          <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
            {settings.glanceCards.map((card) => (
              <GlanceCard
                key={card.title}
                color={card.color}
                icon={<DynamicIcon name={card.icon} className="h-5 w-5" />}
                title={card.title}
                items={card.items}
              />
            ))}
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS timeline preview */}
      <section className="container-x py-14 sm:py-20 md:py-28 lg:py-32">
        <div className="flex items-end justify-between flex-wrap gap-4 sm:gap-6 mb-10 sm:mb-12">
          <div>
            <p className="eyebrow">Featured highlights</p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold max-w-2xl leading-[1.15] text-[#1E1B2E] break-words">
              A journey shared openly, step by step.
            </h2>
          </div>
          <Link
            to="/journey"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4E427F] hover:text-[#246B5E] transition-colors shrink-0"
          >
            See full journey →
          </Link>
        </div>

        <ol className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {phases.map((s, i) => (
            <li
              key={s.id}
              className="soft-card soft-card-hover p-5 sm:p-6 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#246B5E]">
                    Phase {s.phaseNumber}
                  </span>
                  <span className="grid place-items-center h-8 w-8 rounded-full bg-muted group-hover:bg-[#EBF7F5] transition-colors text-[#4E427F]">
                    <DynamicIcon name={s.icon} className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-4 sm:mt-5 font-display text-lg sm:text-xl font-bold text-[#1E1B2E] leading-snug">
                  {s.shortTitle}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.shortDesc}</p>
              </div>
              <div className="mt-5">
                <Link
                  to="/journey"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#4E427F] group-hover:text-[#246B5E] transition-colors"
                >
                  Learn more <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <div className="mt-4 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#59B0A0] via-[#52B1E0] to-[#4E427F]"
                    style={{
                      width: `${Math.min(100, ((i + 1) / Math.max(phases.length, 1)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="container-x pb-16 sm:pb-24 md:pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#FAF8F5] via-white to-[#FAFBFD] p-6 sm:p-10 md:p-16 shadow-xs">
          <BackgroundShapes />
          <div className="relative max-w-2xl">
            <p className="eyebrow">Join the conversation</p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold leading-[1.15] text-[#1E1B2E] break-words">
              Curious? Skeptical? Building alongside us?
            </h2>
            <p className="mt-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
              We're inviting journalists, researchers, educators and technologists into a shared
              space of inquiry. Reach out — this is an open initiative.
            </p>
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#4E427F] text-white px-6 py-3 text-sm font-semibold hover:bg-[#3D3366] transition-colors shadow-xs"
              >
                Get in touch
              </Link>
              <Link
                to="/resources"
                className="inline-flex items-center justify-center rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold hover:border-[#246B5E] hover:bg-[#59B0A0]/5 transition-colors"
              >
                Browse resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function GlanceCard({
  color,
  icon,
  title,
  items,
}: {
  color: string;
  icon: React.ReactNode;
  title: string;
  items: string[];
}) {
  const textColor = getAccessibleTextColor(color);
  return (
    <div className="soft-card soft-card-hover p-6 relative overflow-hidden">
      <div
        className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-20"
        style={{ background: `radial-gradient(closest-side, ${color}, transparent)` }}
      />
      <div className="relative">
        <div
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
          style={{ color: textColor }}
        >
          <span
            className="grid place-items-center h-8 w-8 rounded-full"
            style={{ backgroundColor: `${color}22`, color: textColor }}
          >
            {icon}
          </span>
          {title}
        </div>
        <ul className="mt-6 space-y-2.5">
          {items.map((it) => (
            <li key={it} className="font-display text-base font-bold text-[#1E1B2E] leading-tight">
              {it}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
