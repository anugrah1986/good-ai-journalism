import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { getPublicSiteDataServerFn } from "@/functions/cms-fns";
import { getAccessibleTextColor } from "@/lib/utils";

export const Route = createFileRoute("/journey")({
  loader: async () => {
    return await getPublicSiteDataServerFn();
  },
  head: ({ loaderData }) => {
    const siteUrl = loaderData?.settings?.siteUrl ?? "https://www.aiforgoodjournalism.com";
    const siteName = loaderData?.settings?.siteName ?? "AI for Good Journalism";
    const title = `Journey — ${siteName}`;
    const description =
      "A vertical timeline of AI for Good Journalism program: research, workshops, experimentation, documentation and open resources.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/journey` },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/journey` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
              { "@type": "ListItem", position: 2, name: "Journey", item: `${siteUrl}/journey` },
            ],
          }),
        },
      ],
    };
  },
  component: JourneyPage,
});

function JourneyPage() {
  const { phases } = Route.useLoaderData();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-16">
        <p className="eyebrow">The journey</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold max-w-4xl leading-[1.08] text-[#1E1B2E]">
          An <span className="text-[#1B658A]">open path</span> through {phases.length || 5} program
          phases.
        </h1>
        <p className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
          Each phase builds on the last, documented publicly so that other newsrooms, researchers
          and communities can learn alongside us.
        </p>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <ol className="relative border-l border-border pl-6 md:pl-10 space-y-10">
          <div
            aria-hidden
            className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-[#59B0A0] via-[#52B1E0] to-[#4E427F] opacity-50"
          />
          {phases.map((s, i) => {
            const labelColor = getAccessibleTextColor(s.tint);
            return (
              <li key={s.id} className="relative">
                <span
                  className="absolute -left-[34px] md:-left-[46px] top-6 grid place-items-center h-8 w-8 rounded-full border border-border bg-white shadow-xs"
                  style={{ boxShadow: `0 0 0 4px ${s.tint}20` }}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.tint }} />
                </span>

                <article className="soft-card p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: labelColor }}
                    >
                      {s.tag}
                    </p>
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      aria-expanded={open === i}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-[#4E427F] transition-colors"
                    >
                      {open === i ? "Hide details" : "Show details"}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${open === i ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                  <h2 className="mt-3 font-display text-2xl md:text-3xl font-bold text-[#1E1B2E]">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-3xl">
                    {s.description}
                  </p>

                  {open === i && (
                    <div className="mt-6 grid gap-4 sm:grid-cols-3 animate-fade-up">
                      {s.outputs.map((o) => (
                        <div key={o} className="rounded-2xl border border-border bg-[#FAFBFD] p-4">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#246B5E]">
                            Output
                          </p>
                          <p className="mt-1 font-display text-sm font-bold text-[#1E1B2E]">{o}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
