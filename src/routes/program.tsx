import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, FileText, Sparkles, Wrench, GraduationCap, Download } from "lucide-react";

export const Route = createFileRoute("/program")({
  head: () => ({
    meta: [
      { title: "Program — AI for Good Journalism" },
      {
        name: "description",
        content:
          "About AI for Good Journalism program: responsible AI for environmental journalism through research, experimentation, documentation and open resources.",
      },
      { property: "og:title", content: "Program — AI for Good Journalism" },
      {
        property: "og:description",
        content: "Objectives, values and structure of AI for Good Journalism program.",
      },
      { property: "og:url", content: "/program" },
    ],
    links: [{ rel: "canonical", href: "/program" }],
  }),
  component: ProgramPage,
});

function ProgramPage() {
  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-20">
        <p className="eyebrow text-[#59B0A0]">About AI for Good Journalism</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold max-w-4xl leading-[1.08] text-[#1E1B2E]">
          Exploring what <span className="text-[#59B0A0]">responsible AI</span> could mean for
          journalism.
        </h1>
        <p className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
          The rapid development of artificial intelligence creates both opportunities and challenges
          for journalism. Our program is a space to research, experiment and reflect — together with
          newsrooms and communities.
        </p>
      </section>

      <section className="bg-[#FAFBFD] border-y border-border">
        <div className="container-x py-24 grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
          <div>
            <p className="eyebrow text-[#59B0A0]">Questions we sit with</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold leading-[1.1] text-[#1E1B2E]">
              Between promise and responsibility.
            </h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Bias",
              "Transparency",
              "Accountability",
              "Editorial Independence",
              "Local Knowledge",
              "Human-centered AI",
            ].map((t) => (
              <li key={t} className="soft-card p-5 border-l-4 border-l-[#59B0A0]">
                <p className="font-display text-lg font-bold text-[#1E1B2E]">{t}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  A theme we explore openly with partners.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <p className="eyebrow text-[#59B0A0]">Objectives</p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold max-w-3xl leading-[1.1] text-[#1E1B2E]">
          Four commitments guiding our work.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            {
              icon: <Search className="h-6 w-6" />,
              tint: "#59B0A0",
              t: "Explore",
              d: "Map the landscape of AI in environmental journalism — what exists, what's missing, what's at stake.",
            },
            {
              icon: <Sparkles className="h-6 w-6" />,
              tint: "#52B1E0",
              t: "Experiment",
              d: "Prototype and test tools with journalists, grounded in real newsroom workflows and local realities.",
            },
            {
              icon: <FileText className="h-6 w-6" />,
              tint: "#4E427F",
              t: "Document",
              d: "Reflect openly on process, challenges and learnings — including what did not work.",
            },
            {
              icon: <GraduationCap className="h-6 w-6" />,
              tint: "#59B0A0",
              t: "Share",
              d: "Publish open education resources so knowledge can travel far beyond this program.",
            },
          ].map((o) => (
            <div key={o.t} className="soft-card soft-card-hover p-8 relative overflow-hidden">
              <div
                className="absolute -top-16 -right-16 h-52 w-52 rounded-full opacity-25"
                style={{ background: `radial-gradient(closest-side, ${o.tint}, transparent)` }}
              />
              <div className="relative">
                <span
                  className="grid place-items-center h-12 w-12 rounded-2xl bg-white border border-border shadow-xs"
                  style={{ color: o.tint }}
                >
                  {o.icon}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-[#1E1B2E]">{o.t}</h3>
                <p className="mt-3 text-xs text-muted-foreground leading-relaxed font-medium">
                  {o.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <div className="rounded-3xl border border-border p-10 md:p-14 bg-gradient-to-br from-[#FAF8F5] via-white to-[#FAFBFD] shadow-xs">
          <div className="flex flex-col md:flex-row md:items-end gap-8 justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-[#59B0A0]">What we make</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold text-[#1E1B2E]">
                Research, tools and open resources — all made public.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/resources"
                className="rounded-full bg-[#4E427F] text-white px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#3D3366] transition-colors shadow-xs"
              >
                <Download className="h-4 w-4" />
                Open Resources
              </Link>
              <Link
                to="/journey"
                className="rounded-full border border-border bg-white px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2 hover:border-[#59B0A0] hover:bg-[#59B0A0]/5 transition-colors"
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
