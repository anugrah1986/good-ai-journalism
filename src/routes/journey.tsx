import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Journey — The Good AI!" },
      { name: "description", content: "A vertical timeline of The Good AI! program: research, workshops, experimentation, documentation and open resources." },
      { property: "og:title", content: "Journey — The Good AI!" },
      { property: "og:description", content: "Follow the program from research and discovery through documentation." },
      { property: "og:url", content: "/journey" },
    ],
    links: [{ rel: "canonical", href: "/journey" }],
  }),
  component: JourneyPage,
});

const stages = [
  {
    tag: "Phase 01", t: "Research & Discovery",
    d: "Scanning the global and local landscape of AI in environmental journalism — from tools already in use to gaps in the field.",
    outputs: ["Landscape review", "Field interviews", "Reading list"],
    tint: "var(--leaf)",
  },
  {
    tag: "Phase 02", t: "Understanding Newsroom Needs",
    d: "Listening to environmental reporters, editors and community journalists in Indonesia to understand real challenges and hopes.",
    outputs: ["Needs assessment", "Editorial interviews", "Case snapshots"],
    tint: "var(--sky)",
  },
  {
    tag: "Phase 03", t: "Co-creation Workshops",
    d: "Bringing journalists, researchers and technologists together to shape tools and questions collaboratively.",
    outputs: ["Workshop kits", "Facilitator notes", "Design artifacts"],
    tint: "var(--iris)",
  },
  {
    tag: "Phase 04", t: "AI Experimentation",
    d: "Prototyping and testing responsible AI applications for reporting, verification and public understanding of environmental issues.",
    outputs: ["Prototype briefs", "Model cards", "Evaluation notes"],
    tint: "var(--leaf)",
  },
  {
    tag: "Phase 05", t: "Documentation & Reflection",
    d: "Writing openly about what we learned — including uncomfortable findings — and publishing open resources for other communities.",
    outputs: ["Public report", "Open education resources", "Public talks"],
    tint: "var(--sand)",
  },
];

function JourneyPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-16">
        <p className="eyebrow">The journey</p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl max-w-4xl leading-[1.02]">
          An <em className="not-italic text-sky">open path</em> through five program phases.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Each phase builds on the last, documented publicly so that other newsrooms, researchers and communities
          can learn alongside us.
        </p>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <ol className="relative border-l border-border pl-6 md:pl-10 space-y-10">
          <div aria-hidden className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-leaf via-sky to-iris opacity-40" />
          {stages.map((s, i) => (
            <li key={s.t} className="relative">
              <span className="absolute -left-[34px] md:-left-[46px] top-6 grid place-items-center h-8 w-8 rounded-full border border-border bg-background"
                style={{ boxShadow: `0 0 0 4px color-mix(in oklch, ${s.tint} 25%, transparent)` }}>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.tint }} />
              </span>

              <article className="soft-card p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow">{s.tag}</p>
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                  >
                    {open === i ? "Hide details" : "Show details"}
                    <ChevronDown className={`h-4 w-4 transition-transform ${open === i ? "rotate-180" : ""}`} />
                  </button>
                </div>
                <h2 className="mt-3 font-display text-3xl md:text-4xl">{s.t}</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">{s.d}</p>

                {open === i && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-3 animate-fade-up">
                    {s.outputs.map((o) => (
                      <div key={o} className="rounded-2xl border border-border bg-[var(--paper)] p-4">
                        <p className="eyebrow">Output</p>
                        <p className="mt-1 font-display text-lg">{o}</p>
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
