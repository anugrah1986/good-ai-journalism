import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles, Leaf, BookOpen, Users, Compass, FileText, Microscope } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import whyImg from "@/assets/why.jpg";
import { BackgroundShapes } from "@/components/site/Shapes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Good AI! — Responsible AI for Environmental Journalism" },
      { name: "description", content: "Building Responsible AI for Environmental Journalism in Indonesia. An initiative by Icebauhaus, Labtek Indie and BandungBergerak." },
      { property: "og:title", content: "The Good AI!" },
      { property: "og:description", content: "Responsible AI for environmental journalism in Indonesia." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <BackgroundShapes />
        <div className="container-x relative pt-10 md:pt-16 pb-20 md:pb-28">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 items-center">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1.5 text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                An international research initiative · 2025 →
              </div>
              <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] sm:text-6xl md:text-7xl">
                Building <em className="not-italic text-leaf">Responsible AI</em> for Environmental Journalism in Indonesia.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
                The Good AI! explores how artificial intelligence can support journalists,
                strengthen environmental reporting, and expand access to reliable information
                through locally grounded knowledge and open collaboration.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/program"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-foreground/90 transition-colors">
                  Explore the Program <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link to="/resources"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-6 py-3 text-sm hover:bg-muted transition-colors">
                  View Open Resources
                </Link>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
                {[
                  { k: "3", v: "Partner organizations" },
                  { k: "5", v: "Program phases" },
                  { k: "∞", v: "Open resources" },
                ].map((s) => (
                  <div key={s.v}>
                    <dt className="font-display text-3xl">{s.k}</dt>
                    <dd className="text-xs text-muted-foreground mt-1">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative animate-fade-up" style={{ animationDelay: "150ms" }}>
              <div className="relative aspect-[5/6] overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-lift)] grain">
                <img src={heroImg} alt="An Indonesian journalist with a notebook amid tropical landscapes and abstract shapes representing knowledge networks."
                  width={1600} height={1200}
                  className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden sm:block soft-card p-4 max-w-[220px] bg-background">
                <p className="eyebrow">Field note</p>
                <p className="mt-1 text-sm leading-snug">
                  “Technology should serve journalism — not replace it.”
                </p>
              </div>
              <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 rounded-full bg-[var(--sand)] px-3 py-1.5 text-xs">
                <Sparkles className="h-3.5 w-3.5 text-iris" /> Human × AI × Environment
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE / partners strip */}
      <section aria-label="Collaborators" className="border-y border-border bg-[var(--paper)]">
        <div className="container-x py-6 flex flex-wrap items-center justify-between gap-6">
          <p className="eyebrow">A collaboration by</p>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3 font-display text-xl">
            <span>Icebauhaus</span>
            <span className="text-border">·</span>
            <span>Labtek Indie</span>
            <span className="text-border">·</span>
            <span>BandungBergerak</span>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="container-x py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-border">
            <img src={whyImg} alt="Hands holding an open notebook with pressed leaves and sketches surrounded by tropical plants."
              loading="lazy" width={1200} height={1200}
              className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="eyebrow">Why this matters</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05]">
              The future of AI depends on <em className="not-italic text-sky">whose knowledge</em> is represented.
            </h2>
            <div className="mt-6 space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Artificial intelligence is transforming how information is produced, distributed and consumed —
                and with it, how the public understands the world around them.
              </p>
              <p>
                Yet the future of AI depends on whose stories are amplified, whose realities are included, and
                whose local knowledge shapes the systems being built.
              </p>
              <p className="text-foreground">
                The Good AI! explores how AI can become a meaningful tool for environmental journalism by
                connecting technology, local knowledge and newsroom practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section className="bg-[var(--paper)]">
        <div className="container-x py-24 md:py-32">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow">Project at a glance</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl max-w-2xl leading-[1.05]">
                A shared inquiry across research, journalism and technology.
              </h2>
            </div>
            <Link to="/about" className="text-sm underline underline-offset-4 decoration-leaf hover:decoration-foreground">
              Read the full brief →
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <GlanceCard color="var(--leaf)" icon={<Users className="h-5 w-5" />} title="Partners" items={["Icebauhaus", "Labtek Indie", "BandungBergerak"]}/>
            <GlanceCard color="var(--sky)" icon={<Leaf className="h-5 w-5" />} title="Focus" items={["Artificial Intelligence", "Environmental Journalism", "Open Knowledge"]}/>
            <GlanceCard color="var(--iris)" icon={<Compass className="h-5 w-5" />} title="Approach" items={["Research", "Experimentation", "Co-creation"]}/>
            <GlanceCard color="var(--sand)" icon={<BookOpen className="h-5 w-5" />} title="Outputs" items={["Research", "Workshops", "Open Resources", "Public Documentation"]}/>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS timeline preview */}
      <section className="container-x py-24 md:py-32">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <p className="eyebrow">Featured highlights</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl max-w-2xl leading-[1.05]">
              A journey shared openly, step by step.
            </h2>
          </div>
          <Link to="/journey" className="text-sm underline underline-offset-4 decoration-leaf">See full journey →</Link>
        </div>

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {[
            { n: "01", t: "Research", d: "Understanding newsroom needs and the AI landscape.", icon: <Microscope className="h-4 w-4" /> },
            { n: "02", t: "Workshop", d: "Bringing journalists and technologists into shared inquiry.", icon: <Users className="h-4 w-4" /> },
            { n: "03", t: "Experiment", d: "Prototyping responsible AI tools with local context.", icon: <Sparkles className="h-4 w-4" /> },
            { n: "04", t: "Publication", d: "Documenting reflections, insights and case studies.", icon: <FileText className="h-4 w-4" /> },
            { n: "05", t: "OER", d: "Open education resources for wider communities.", icon: <BookOpen className="h-4 w-4" /> },
          ].map((s, i) => (
            <li key={s.t} className="soft-card soft-card-hover p-6 group">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Phase {s.n}</span>
                <span className="grid place-items-center h-8 w-8 rounded-full bg-muted group-hover:bg-[var(--sand)] transition-colors">
                  {s.icon}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              <Link to="/journey" className="mt-6 inline-flex items-center gap-1 text-sm text-foreground">
                Learn more <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <div className="mt-6 h-1 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-gradient-to-r from-leaf via-sky to-iris" style={{ width: `${(i + 1) * 20}%` }} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="container-x pb-24 md:pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[var(--sand)] via-background to-[var(--paper)] p-10 md:p-16 grain">
          <BackgroundShapes />
          <div className="relative max-w-2xl">
            <p className="eyebrow">Join the conversation</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl leading-[1.05]">
              Curious? Skeptical? Building alongside us?
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              We're inviting journalists, researchers, educators and technologists into a shared space of
              inquiry. Reach out — this is an open initiative.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-full bg-foreground text-primary-foreground px-6 py-3 text-sm font-medium">Get in touch</Link>
              <Link to="/resources" className="rounded-full border border-border bg-background px-6 py-3 text-sm">Browse resources</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function GlanceCard({ color, icon, title, items }: { color: string; icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="soft-card soft-card-hover p-6 relative overflow-hidden">
      <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-40" style={{ background: `radial-gradient(closest-side, ${color}, transparent)` }} />
      <div className="relative">
        <div className="flex items-center gap-2 eyebrow">
          <span className="grid place-items-center h-8 w-8 rounded-full" style={{ background: `color-mix(in oklch, ${color} 25%, transparent)` }}>{icon}</span>
          {title}
        </div>
        <ul className="mt-6 space-y-2">
          {items.map((it) => (
            <li key={it} className="font-display text-xl leading-tight">{it}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
