import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Handshake, Newspaper, Microscope, MessageCircle, Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Good AI!" },
      { name: "description", content: "Join the conversation — partnership, media, research and feedback pathways for The Good AI! initiative." },
      { property: "og:title", content: "Contact — The Good AI!" },
      { property: "og:description", content: "Four ways to collaborate with The Good AI!" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const pathways = [
  { icon: <Handshake className="h-5 w-5" />, t: "Partnership", d: "Funders, foundations and institutions supporting responsible AI and public-interest journalism.", tint: "var(--leaf)" },
  { icon: <Newspaper className="h-5 w-5" />, t: "Media Collaboration", d: "Newsrooms interested in co-reporting, tool testing or shared editorial experiments.", tint: "var(--sky)" },
  { icon: <Microscope className="h-5 w-5" />, t: "Research Collaboration", d: "Universities, labs and researchers exploring AI, media and environment.", tint: "var(--iris)" },
  { icon: <MessageCircle className="h-5 w-5" />, t: "Feedback & Ideas", d: "Anyone who wants to challenge, extend or contribute to what we do.", tint: "var(--sand)" },
];

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="container-x pt-14 md:pt-24 pb-12">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl max-w-4xl leading-[1.02]">
          Join the <em className="not-italic text-sky">conversation</em>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          The Good AI! is an open initiative. Choose the pathway that fits — or simply write to us.
        </p>
      </section>

      <section className="container-x pb-16">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pathways.map(p => (
            <article key={p.t} className="soft-card soft-card-hover p-6 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-40" style={{ background: `radial-gradient(closest-side, ${p.tint}, transparent)` }}/>
              <div className="relative">
                <span className="grid place-items-center h-11 w-11 rounded-2xl bg-background border border-border">{p.icon}</span>
                <h2 className="mt-5 font-display text-2xl">{p.t}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-start">
          <div className="soft-card p-8 md:p-10">
            <p className="eyebrow">Write to us</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">Tell us what you're thinking about.</h2>
            {sent ? (
              <div className="mt-8 rounded-2xl border border-leaf/40 bg-[color-mix(in_oklch,var(--leaf)_12%,white)] p-6">
                <p className="font-display text-2xl">Thank you.</p>
                <p className="mt-2 text-sm text-muted-foreground">We've received your note and will reply soon.</p>
              </div>
            ) : (
              <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <Field id="name" label="Name" />
                <Field id="org" label="Organization" />
                <Field id="email" label="Email" type="email" required />
                <Field id="topic" label="Topic" />
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm font-medium">Message</label>
                  <textarea id="message" required rows={5}
                    className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground resize-y"/>
                </div>
                <div className="sm:col-span-2 flex items-center justify-between gap-4 flex-wrap">
                  <p className="text-xs text-muted-foreground">By writing to us, you agree to be contacted about your inquiry.</p>
                  <button type="submit" className="rounded-full bg-foreground text-primary-foreground px-6 py-3 text-sm font-medium">Send message</button>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            <div className="soft-card p-6">
              <p className="eyebrow">Primary contact</p>
              <p className="mt-2 font-display text-2xl">Labtek Indie</p>
              <p className="mt-2 text-sm text-muted-foreground">The technology studio coordinating operations for The Good AI!</p>
              <div className="mt-5 space-y-3 text-sm">
                <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground"/> hello@thegoodai.example</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground"/> Bandung, Indonesia</p>
              </div>
            </div>
            <div className="soft-card p-6 bg-[var(--paper)]">
              <p className="eyebrow">Response time</p>
              <p className="mt-2 text-sm">We aim to reply within one working week. Complex partnerships may take longer.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({ id, label, type = "text", required }: { id: string; label: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">{label}{required && <span aria-hidden className="text-destructive"> *</span>}</label>
      <input id={id} type={type} required={required}
        className="mt-2 w-full rounded-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"/>
    </div>
  );
}
