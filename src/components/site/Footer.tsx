import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-[#FAFBFD]">
      <div className="container-x py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Logo size="lg" />
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
            An international initiative exploring responsible Artificial Intelligence for
            environmental journalism in Indonesia.
          </p>
          <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#59B0A0]">
            A collaboration by
          </p>
          <p className="mt-1.5 text-xs text-[#1E1B2E] font-medium">
            Icebauhaus · Labtek Indie · BandungBergerak
          </p>
        </div>

        <FooterCol
          title="Explore"
          items={[
            { to: "/program", label: "Program" },
            { to: "/journey", label: "Journey" },
            { to: "/resources", label: "Open Resources" },
          ]}
        />
        <FooterCol
          title="Initiative"
          items={[
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
          ]}
        />

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#59B0A0]">Newsletter</p>
          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
            Field notes, research updates and open resources — quarterly.
          </p>
          <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <label className="sr-only" htmlFor="nl">
              Email
            </label>
            <input
              id="nl"
              type="email"
              required
              placeholder="you@newsroom.org"
              className="flex-1 rounded-full border border-border bg-white px-4 py-2 text-xs placeholder:text-muted-foreground focus:outline-none focus:border-[#59B0A0]"
            />
            <button className="rounded-full bg-[#4E427F] text-white px-4 py-2 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} AI for Good Journalism — Open by design.</p>
          <p>www.aiforgoodjournalism.com</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-[#59B0A0]">{title}</p>
      <ul className="mt-3 space-y-2 text-xs font-medium">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="text-[#1E1B2E] hover:text-[#59B0A0] transition-colors">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
