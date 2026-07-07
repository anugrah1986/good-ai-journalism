import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-[var(--paper)]">
      <div className="container-x py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid place-items-center h-8 w-8 rounded-full bg-gradient-to-br from-leaf via-sky to-iris">
              <span className="h-3 w-3 rounded-full bg-background" />
            </span>
            <span className="font-display text-lg">The Good AI<span className="text-leaf">!</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
            An international initiative exploring responsible Artificial Intelligence
            for environmental journalism in Indonesia.
          </p>
          <p className="mt-6 eyebrow">A collaboration by</p>
          <p className="mt-2 text-sm">Icebauhaus · Labtek Indie · BandungBergerak</p>
        </div>

        <FooterCol title="Explore" items={[
          { to: "/program", label: "Program" },
          { to: "/journey", label: "Journey" },
          { to: "/resources", label: "Open Resources" },
        ]}/>
        <FooterCol title="Initiative" items={[
          { to: "/about", label: "About" },
          { to: "/contact", label: "Contact" },
        ]}/>

        <div>
          <p className="eyebrow">Newsletter</p>
          <p className="mt-3 text-sm text-muted-foreground">Field notes, research updates and open resources — quarterly.</p>
          <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <label className="sr-only" htmlFor="nl">Email</label>
            <input id="nl" type="email" required placeholder="you@newsroom.org"
              className="flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground"/>
            <button className="rounded-full bg-foreground text-primary-foreground px-4 py-2 text-sm">Join</button>
          </form>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} The Good AI! — Open by design.</p>
          <p>Made with care in Bandung, Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow">{title}</p>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="text-foreground hover:text-leaf transition-colors">{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
