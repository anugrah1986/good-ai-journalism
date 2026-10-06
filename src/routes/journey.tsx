import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Journey — AI for Good Journalism" },
      {
        name: "description",
        content:
          "A vertical timeline of AI for Good Journalism program: research, workshops, experimentation, documentation and open resources.",
      },
      { property: "og:title", content: "Journey — AI for Good Journalism" },
      {
        property: "og:description",
        content: "Follow the program from research and discovery through documentation.",
      },
      { property: "og:url", content: "/journey" },
    ],
    links: [{ rel: "canonical", href: "/journey" }],
  }),
  component: JourneyPage,
});

const stages = [
  {
    tag: "Phase 01",
    t: "Research & Discovery",
    d: "Scanning the global and local landscape of AI in environmental journalism — from tools already in use to gaps in the field.",
    outputs: ["Landscape review", "Field interviews", "Reading list"],
    tint: "#59B0A0",
  },
  {
    tag: "Phase 02",
    t: "Understanding Newsroom Needs",
    d: "Listening to environmental reporters, editors and community journalists in Indonesia to understand real challenges and hopes.",
    outputs: ["Needs assessment", "Editorial interviews", "Case snapshots"],
    tint: "#52B1E0",
  },
  {
    tag: "Phase 03",
    t: "Co-creation Workshops",
    d: "Bringing journalists, researchers and technologists together to shape tools and questions collaboratively.",
    outputs: ["Workshop kits", "Facilitator notes", "Design artifacts"],
    tint: "#4E427F",
  },
  {
    tag: "Phase 04",
    t: "AI Experimentation",
    d: "Prototyping and testing responsible AI applications for reporting, verification and public understanding of environmental issues.",
    outputs: ["Prototype briefs", "Model cards", "Evaluation notes"],
    tint: "#59B0A0",
  },
  {
    tag: "Phase 05",
    t: "Documentation & Reflection",
    d: "Writing openly about what we learned — including uncomfortable findings — and publishing open resources for other communities.",
    outputs: ["Public report", "Open education resources", "Public talks"],
    tint: "#52B1E0",
  },
];

function JourneyPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-16">
        <p className="eyebrow text-[#59B0A0]">The journey</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold max-w-4xl leading-[1.08] text-[#1E1B2E]">
          An <span className="text-[#52B1E0]">open path</span> through five program phases.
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
          {stages.map((s, i) => (
            <li key={s.t} className="relative">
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
                    style={{ color: s.tint }}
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
                  {s.t}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-3xl">
                  {s.d}
                </p>

                {open === i && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-3 animate-fade-up">
                    {s.outputs.map((o) => (
                      <div key={o} className="rounded-2xl border border-border bg-[#FAFBFD] p-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#59B0A0]">
                          Output
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-[#1E1B2E]">{o}</p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
