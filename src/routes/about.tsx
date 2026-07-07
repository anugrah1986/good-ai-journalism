import { createFileRoute } from "@tanstack/react-router";
import workshopImg from "@/assets/workshop.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Good AI!" },
      { name: "description", content: "The mission, vision, values and partners behind The Good AI! — Icebauhaus, Labtek Indie and BandungBergerak." },
      { property: "og:title", content: "About — The Good AI!" },
      { property: "og:description", content: "Mission, vision, values and partners." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const partners = [
  { name: "Icebauhaus", role: "International network",
    d: "An international network focusing on innovation, digital development, media and social transformation.",
    tint: "var(--leaf)" },
  { name: "Labtek Indie", role: "Human-centered technology studio",
    d: "A human-centered technology studio from Indonesia focused on research, design and digital innovation.",
    tint: "var(--sky)" },
  { name: "BandungBergerak", role: "Independent public-interest media",
    d: "An independent, public-interest media organization committed to environmental and constructive journalism.",
    tint: "var(--iris)" },
];

const values = [
  { t: "Transparency", d: "We publish our methods, findings and doubts — not only our successes." },
  { t: "Openness", d: "Knowledge is a public good. Our resources are open by design." },
  { t: "Collaboration", d: "We work with — not for — journalists, researchers and communities." },
  { t: "Responsible Innovation", d: "We ask hard questions before we build, and after we ship." },
];

function AboutPage() {
  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-16">
        <p className="eyebrow">About The Good AI!</p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl max-w-4xl leading-[1.02]">
          A shared inquiry, rooted in <em className="not-italic text-leaf">Indonesia</em>, connected to the world.
        </h1>
      </section>

      <section className="container-x pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="relative aspect-[7/5] overflow-hidden rounded-3xl border border-border">
            <img src={workshopImg} alt="A collaborative workshop in Bandung with sticky notes, sketches and daylight."
              width={1400} height={1000} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="space-y-10">
            <div>
              <p className="eyebrow">Mission</p>
              <p className="mt-3 font-display text-3xl md:text-4xl leading-tight">
                Support environmental journalism through responsible, human-centered AI grounded in local knowledge.
              </p>
            </div>
            <div>
              <p className="eyebrow">Vision</p>
              <p className="mt-3 font-display text-3xl md:text-4xl leading-tight">
                A future where AI strengthens public-interest journalism — and never replaces it.
              </p>
            </div>
            <div>
              <p className="eyebrow">Approach</p>
              <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
                Research, co-creation, experimentation and open documentation — practiced together with newsrooms and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--paper)]">
        <div className="container-x py-24">
          <p className="eyebrow">Values</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl max-w-3xl leading-[1.05]">Four principles that guide every decision.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {values.map((v) => (
              <div key={v.t} className="soft-card p-6">
                <h3 className="font-display text-2xl">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <p className="eyebrow">Partners</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl max-w-3xl leading-[1.05]">Three organizations. One shared table.</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {partners.map((p) => (
            <article key={p.name} className="soft-card soft-card-hover p-8 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-40" style={{ background: `radial-gradient(closest-side, ${p.tint}, transparent)` }} />
              <div className="relative">
                <div className="h-14 w-14 rounded-2xl border border-border grid place-items-center bg-background">
                  <span className="font-display text-xl">{p.name[0]}</span>
                </div>
                <p className="mt-6 eyebrow">{p.role}</p>
                <h3 className="mt-2 font-display text-3xl">{p.name}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
