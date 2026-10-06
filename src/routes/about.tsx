import { createFileRoute } from "@tanstack/react-router";
import workshopImg from "@/assets/workshop.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AI for Good Journalism" },
      {
        name: "description",
        content:
          "The mission, vision, values and partners behind AI for Good Journalism — Icebauhaus, Labtek Indie and BandungBergerak.",
      },
      { property: "og:title", content: "About — AI for Good Journalism" },
      { property: "og:description", content: "Mission, vision, values and partners." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const partners = [
  {
    name: "Icebauhaus",
    role: "International network",
    d: "An international network focusing on innovation, digital development, media and social transformation.",
    tint: "#59B0A0",
  },
  {
    name: "Labtek Indie",
    role: "Human-centered technology studio",
    d: "A human-centered technology studio from Indonesia focused on research, design and digital innovation.",
    tint: "#52B1E0",
  },
  {
    name: "BandungBergerak",
    role: "Independent public-interest media",
    d: "An independent, public-interest media organization committed to environmental and constructive journalism.",
    tint: "#4E427F",
  },
];

const values = [
  {
    t: "Transparency",
    d: "We publish our methods, findings and doubts — not only our successes.",
    color: "#59B0A0",
  },
  {
    t: "Openness",
    d: "Knowledge is a public good. Our resources are open by design.",
    color: "#52B1E0",
  },
  {
    t: "Collaboration",
    d: "We work with — not for — journalists, researchers and communities.",
    color: "#4E427F",
  },
  {
    t: "Responsible Innovation",
    d: "We ask hard questions before we build, and after we ship.",
    color: "#59B0A0",
  },
];

function AboutPage() {
  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-16">
        <p className="eyebrow text-[#59B0A0]">About AI for Good Journalism</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold max-w-4xl leading-[1.08] text-[#1E1B2E]">
          A shared inquiry, rooted in <span className="text-[#59B0A0]">Indonesia</span>, connected
          to the world.
        </h1>
      </section>

      <section className="container-x pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="relative aspect-[7/5] overflow-hidden rounded-3xl border border-border shadow-md">
            <img
              src={workshopImg}
              alt="A collaborative workshop in Bandung with sticky notes, sketches and daylight."
              width={1400}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-8">
            <div>
              <p className="eyebrow text-[#59B0A0]">Mission</p>
              <p className="mt-2 font-display text-2xl md:text-3xl font-bold text-[#1E1B2E] leading-snug">
                Support environmental journalism through responsible, human-centered AI grounded in
                local knowledge.
              </p>
            </div>
            <div>
              <p className="eyebrow text-[#52B1E0]">Vision</p>
              <p className="mt-2 font-display text-2xl md:text-3xl font-bold text-[#1E1B2E] leading-snug">
                A future where AI strengthens public-interest journalism — and never replaces it.
              </p>
            </div>
            <div>
              <p className="eyebrow text-[#4E427F]">Approach</p>
              <p className="mt-2 text-base text-muted-foreground leading-relaxed font-medium">
                Research, co-creation, experimentation and open documentation — practiced together
                with newsrooms and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFBFD] border-y border-border">
        <div className="container-x py-24">
          <p className="eyebrow text-[#59B0A0]">Values</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold max-w-3xl leading-[1.1] text-[#1E1B2E]">
            Four principles that guide every decision.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.t}
                className="soft-card p-6 border-t-4"
                style={{ borderTopColor: v.color }}
              >
                <h3 className="font-display text-xl font-bold text-[#1E1B2E]">{v.t}</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <p className="eyebrow text-[#59B0A0]">Partners</p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold max-w-3xl leading-[1.1] text-[#1E1B2E]">
          Three organizations. One shared table.
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {partners.map((p) => (
            <article
              key={p.name}
              className="soft-card soft-card-hover p-8 relative overflow-hidden"
            >
              <div
                className="absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-20"
                style={{ background: `radial-gradient(closest-side, ${p.tint}, transparent)` }}
              />
              <div className="relative">
                <div
                  className="h-14 w-14 rounded-2xl border border-border grid place-items-center bg-white shadow-xs"
                  style={{ color: p.tint }}
                >
                  <span className="font-display text-2xl font-extrabold">{p.name[0]}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-[#1E1B2E]">{p.name}</h3>
                <p
                  className="mt-1 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: p.tint }}
                >
                  {p.role}
                </p>
                <p className="mt-3 text-xs text-muted-foreground leading-relaxed">{p.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
