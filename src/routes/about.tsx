import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import workshop1080Webp from "@/assets/workshop-1080.webp";
import workshop640Webp from "@/assets/workshop-640.webp";
import { getPublicSiteDataServerFn } from "@/functions/cms-fns";
import { getAccessibleTextColor } from "@/lib/utils";

export const Route = createFileRoute("/about")({
  loader: async () => {
    return await getPublicSiteDataServerFn();
  },
  head: ({ loaderData }) => {
    const siteUrl = loaderData?.settings?.siteUrl ?? "https://www.aiforgoodjournalism.com";
    const siteName = loaderData?.settings?.siteName ?? "AI for Good Journalism";
    const title = `About — ${siteName}`;
    const description =
      "The mission, vision, values and partners behind AI for Good Journalism — Icebauhaus, Labtek Indie and BandungBergerak.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/about` },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/about` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
              { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
            ],
          }),
        },
      ],
    };
  },
  component: AboutPage,
});

function AboutPage() {
  const { settings, partners } = Route.useLoaderData();

  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-16">
        <p className="eyebrow">About {settings.siteName}</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold max-w-4xl leading-[1.08] text-[#1E1B2E]">
          {settings.aboutHeadline}
        </h1>
      </section>

      <section className="container-x pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="relative aspect-[7/5] overflow-hidden rounded-3xl border border-border shadow-md">
            <img
              src={workshop1080Webp}
              srcSet={`${workshop640Webp} 640w, ${workshop1080Webp} 1080w`}
              sizes="(max-width: 768px) 92vw, 620px"
              alt="A collaborative workshop in Bandung with sticky notes, sketches and daylight."
              width={1080}
              height={773}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-8">
            <div>
              <p className="eyebrow">Mission</p>
              <p className="mt-2 font-display text-2xl md:text-3xl font-bold text-[#1E1B2E] leading-snug">
                {settings.aboutMission}
              </p>
            </div>
            <div>
              <p className="eyebrow !text-[#1B658A]">Vision</p>
              <p className="mt-2 font-display text-2xl md:text-3xl font-bold text-[#1E1B2E] leading-snug">
                {settings.aboutVision}
              </p>
            </div>
            <div>
              <p className="eyebrow !text-[#4E427F]">Approach</p>
              <p className="mt-2 text-base text-muted-foreground leading-relaxed font-medium">
                {settings.aboutApproach}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFBFD] border-y border-border">
        <div className="container-x py-24">
          <p className="eyebrow">Values</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold max-w-3xl leading-[1.1] text-[#1E1B2E]">
            Four principles that guide every decision.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {settings.aboutValues.map((v) => (
              <div
                key={v.title}
                className="soft-card p-6 border-t-4"
                style={{ borderTopColor: v.color }}
              >
                <h3 className="font-display text-xl font-bold text-[#1E1B2E]">{v.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <p className="eyebrow">Partners</p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold max-w-3xl leading-[1.1] text-[#1E1B2E]">
          {partners.length === 3
            ? "Three organizations. One shared table."
            : "Partner organizations. One shared table."}
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {partners.map((p) => {
            const roleColor = getAccessibleTextColor(p.tint);
            return (
              <article
                key={p.id}
                className="soft-card soft-card-hover p-8 relative overflow-hidden flex flex-col"
              >
                <div
                  className="absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-20"
                  style={{ background: `radial-gradient(closest-side, ${p.tint}, transparent)` }}
                />
                <div className="relative flex-1 flex flex-col">
                  <div
                    className="h-14 w-14 rounded-2xl border border-border grid place-items-center bg-white shadow-xs"
                    style={{ color: roleColor }}
                  >
                    <span className="font-display text-2xl font-extrabold">{p.name[0]}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-[#1E1B2E]">{p.name}</h3>
                  <p
                    className="mt-1 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: roleColor }}
                  >
                    {p.role}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed flex-1">
                    {p.description}
                  </p>
                  {p.websiteUrl && (
                    <a
                      href={p.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#4E427F] hover:text-[#246B5E] transition-colors"
                    >
                      Visit website <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
