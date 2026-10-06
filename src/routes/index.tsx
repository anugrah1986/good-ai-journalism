import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Sparkles,
  Leaf,
  BookOpen,
  Users,
  Compass,
  FileText,
  Microscope,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import whyImg from "@/assets/why.jpg";
import { BackgroundShapes } from "@/components/site/Shapes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI for Good Journalism — Responsible AI for Environmental Journalism" },
      {
        name: "description",
        content:
          "Exploring Responsible Artificial Intelligence for Environmental Journalism in Indonesia. An initiative by Icebauhaus, Labtek Indie and BandungBergerak.",
      },
      { property: "og:title", content: "AI for Good Journalism" },
      {
        property: "og:description",
        content: "Responsible AI for environmental journalism in Indonesia.",
      },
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
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59B0A0]/30 bg-[#59B0A0]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1E1B2E]">
                <span className="h-2 w-2 rounded-full bg-[#59B0A0]" />
                An International Research Initiative · 2025 →
              </div>
              <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl md:text-6xl text-[#1E1B2E]">
                Building <span className="text-[#59B0A0]">Responsible AI</span> for Environmental
                Journalism in Indonesia.
              </h1>
              <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
                <strong className="text-[#4E427F] font-semibold">AI for Good Journalism</strong>{" "}
                explores how artificial intelligence can support journalists, strengthen
                environmental reporting, and expand access to reliable information through locally
                grounded knowledge and open collaboration.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/program"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4E427F] text-white px-6 py-3 text-sm font-semibold hover:bg-[#3D3366] shadow-xs transition-colors"
                >
                  Explore the Program <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold hover:border-[#59B0A0] hover:bg-[#59B0A0]/5 transition-colors"
                >
                  View Open Resources
                </Link>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-6 max-w-lg border-t border-border pt-6">
                {[
                  { k: "3", v: "Partner organizations" },
                  { k: "5", v: "Program phases" },
                  { k: "∞", v: "Open resources" },
                ].map((s) => (
                  <div key={s.v}>
                    <dt className="font-display text-3xl font-extrabold text-[#4E427F]">{s.k}</dt>
                    <dd className="text-xs font-medium text-muted-foreground mt-1">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative animate-fade-up" style={{ animationDelay: "150ms" }}>
              <div className="relative aspect-[5/6] overflow-hidden rounded-3xl border border-border shadow-lg">
                <img
                  src={heroImg}
                  alt="An Indonesian journalist with a notebook amid tropical landscapes and abstract shapes representing knowledge networks."
                  width={1600}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden sm:block soft-card p-4.5 max-w-[240px] bg-white border border-[#59B0A0]/30 shadow-md">
                <p className="eyebrow text-[#59B0A0]">Field note</p>
                <p className="mt-1 text-xs font-medium text-[#1E1B2E] leading-snug">
                  “Technology should serve journalism — not replace it.”
                </p>
              </div>
              <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 rounded-full bg-[#FAF8F5] border border-[#52B1E0]/30 px-3.5 py-1.5 text-xs font-semibold text-[#4E427F] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#52B1E0]" /> Human × AI × Environment
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE / partners strip */}
      <section aria-label="Collaborators" className="border-y border-border bg-[#FAFBFD]">
        <div className="container-x py-6 flex flex-wrap items-center justify-between gap-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#59B0A0]">
            A collaboration by
          </p>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3 font-display text-lg font-bold text-[#1E1B2E]">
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
            <img
              src={whyImg}
              alt="Hands holding an open notebook with pressed leaves and sketches surrounded by tropical plants."
              loading="lazy"
              width={1200}
              height={1200}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-[#59B0A0]">Why this matters</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-extrabold text-[#1E1B2E] leading-[1.1]">
              The future of AI depends on <span className="text-[#52B1E0]">whose knowledge</span> is
              represented.
            </h2>
            <div className="mt-6 space-y-4 text-base text-muted-foreground leading-relaxed font-medium">
              <p>
                Artificial intelligence is transforming how information is produced, distributed and
                consumed — and with it, how the public understands the world around them.
              </p>
              <p>
                Yet the future of AI depends on whose stories are amplified, whose realities are
                included, and whose local knowledge shapes the systems being built.
              </p>
              <p className="text-[#1E1B2E] font-semibold">
                AI for Good Journalism explores how AI can become a meaningful tool for
                environmental journalism by connecting technology, local knowledge and newsroom
                practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section className="bg-[#FAFBFD] border-y border-border">
        <div className="container-x py-24 md:py-32">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow text-[#59B0A0]">Project at a glance</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold max-w-2xl leading-[1.1] text-[#1E1B2E]">
                A shared inquiry across research, journalism and technology.
              </h2>
            </div>
            <Link
              to="/about"
              className="text-xs font-bold uppercase tracking-wider text-[#4E427F] hover:text-[#59B0A0] transition-colors"
            >
              Read the full brief →
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <GlanceCard
              color="#59B0A0"
              icon={<Users className="h-5 w-5" />}
              title="Partners"
              items={["Icebauhaus", "Labtek Indie", "BandungBergerak"]}
            />
            <GlanceCard
              color="#52B1E0"
              icon={<Leaf className="h-5 w-5" />}
              title="Focus"
              items={["Artificial Intelligence", "Environmental Journalism", "Open Knowledge"]}
            />
            <GlanceCard
              color="#4E427F"
              icon={<Compass className="h-5 w-5" />}
              title="Approach"
              items={["Research", "Experimentation", "Co-creation"]}
            />
            <GlanceCard
              color="#59B0A0"
              icon={<BookOpen className="h-5 w-5" />}
              title="Outputs"
              items={["Research", "Workshops", "Open Resources", "Public Documentation"]}
            />
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS timeline preview */}
      <section className="container-x py-24 md:py-32">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <p className="eyebrow text-[#59B0A0]">Featured highlights</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold max-w-2xl leading-[1.1] text-[#1E1B2E]">
              A journey shared openly, step by step.
            </h2>
          </div>
          <Link
            to="/journey"
            className="text-xs font-bold uppercase tracking-wider text-[#4E427F] hover:text-[#59B0A0] transition-colors"
          >
            See full journey →
          </Link>
        </div>

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {[
            {
              n: "01",
              t: "Research",
              d: "Understanding newsroom needs and the AI landscape.",
              icon: <Microscope className="h-4 w-4" />,
            },
            {
              n: "02",
              t: "Workshop",
              d: "Bringing journalists and technologists into shared inquiry.",
              icon: <Users className="h-4 w-4" />,
            },
            {
              n: "03",
              t: "Experiment",
              d: "Prototyping responsible AI tools with local context.",
              icon: <Sparkles className="h-4 w-4" />,
            },
            {
              n: "04",
              t: "Publication",
              d: "Documenting reflections, insights and case studies.",
              icon: <FileText className="h-4 w-4" />,
            },
            {
              n: "05",
              t: "OER",
              d: "Open education resources for wider communities.",
              icon: <BookOpen className="h-4 w-4" />,
            },
          ].map((s, i) => (
            <li key={s.t} className="soft-card soft-card-hover p-6 group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#59B0A0]">
                  Phase {s.n}
                </span>
                <span className="grid place-items-center h-8 w-8 rounded-full bg-muted group-hover:bg-[#EBF7F5] transition-colors text-[#4E427F]">
                  {s.icon}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#1E1B2E]">{s.t}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.d}</p>
              <Link
                to="/journey"
                className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#4E427F] group-hover:text-[#59B0A0] transition-colors"
              >
                Learn more <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <div className="mt-5 h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#59B0A0] via-[#52B1E0] to-[#4E427F]"
                  style={{ width: `${(i + 1) * 20}%` }}
                />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="container-x pb-24 md:pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#FAF8F5] via-white to-[#FAFBFD] p-10 md:p-16 shadow-xs">
          <BackgroundShapes />
          <div className="relative max-w-2xl">
            <p className="eyebrow text-[#59B0A0]">Join the conversation</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold leading-[1.1] text-[#1E1B2E]">
              Curious? Skeptical? Building alongside us?
            </h2>
            <p className="mt-4 text-muted-foreground text-base leading-relaxed">
              We're inviting journalists, researchers, educators and technologists into a shared
              space of inquiry. Reach out — this is an open initiative.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-full bg-[#4E427F] text-white px-6 py-3 text-sm font-semibold hover:bg-[#3D3366] transition-colors shadow-xs"
              >
                Get in touch
              </Link>
              <Link
                to="/resources"
                className="rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold hover:border-[#59B0A0] hover:bg-[#59B0A0]/5 transition-colors"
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
  return (
    <div className="soft-card soft-card-hover p-6 relative overflow-hidden">
      <div
        className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-20"
        style={{ background: `radial-gradient(closest-side, ${color}, transparent)` }}
      />
      <div className="relative">
        <div
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
          style={{ color }}
        >
          <span
            className="grid place-items-center h-8 w-8 rounded-full"
            style={{ backgroundColor: `${color}1A`, color }}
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
