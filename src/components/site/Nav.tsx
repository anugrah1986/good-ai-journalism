import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/program", label: "Program" },
  { to: "/journey", label: "Journey" },
  { to: "/resources", label: "Open Resources" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border shadow-xs"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 md:h-22 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 group focus-visible:outline-none py-1"
          aria-label="AI for Good Journalism home"
        >
          <Logo size="md" />
        </Link>

        <nav
          className="hidden lg:flex items-center gap-1 bg-muted/60 px-3 py-1.5 rounded-full border border-border/60"
          aria-label="Primary"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="px-3.5 py-1.5 text-xs font-semibold text-muted-foreground rounded-full hover:text-[#4E427F] hover:bg-white transition-all"
              activeProps={{ className: "!text-[#4E427F] !bg-white !shadow-xs" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            to="/journey"
            className="rounded-full border border-[#59B0A0]/40 text-[#1E1B2E] font-medium px-4 py-2 text-xs hover:border-[#59B0A0] hover:bg-[#59B0A0]/10 transition-colors"
          >
            Follow Journey
          </Link>
          <Link
            to="/resources"
            className="rounded-full bg-[#4E427F] text-white font-medium px-4.5 py-2 text-xs hover:bg-[#3D3366] shadow-xs transition-colors"
          >
            Explore Resources
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-x flex flex-col py-4 gap-1" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                className="px-3 py-3 rounded-xl text-base text-foreground hover:bg-muted"
                activeProps={{ className: "!bg-muted font-medium" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 pt-2 border-t border-border">
              <Link
                to="/journey"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#59B0A0]/40 px-4 py-2.5 text-xs font-semibold text-center text-[#1E1B2E]"
              >
                Follow Journey
              </Link>
              <Link
                to="/resources"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#4E427F] text-white px-4 py-2.5 text-xs font-semibold text-center shadow-xs"
              >
                Explore Resources
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
