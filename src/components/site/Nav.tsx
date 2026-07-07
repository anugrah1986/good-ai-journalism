import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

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
          ? "bg-background/85 backdrop-blur-md border-b border-border/70"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group" aria-label="The Good AI home">
          <span className="grid place-items-center h-8 w-8 rounded-full bg-gradient-to-br from-leaf via-sky to-iris">
            <span className="h-3 w-3 rounded-full bg-background" />
          </span>
          <span className="font-display text-lg tracking-tight">
            The Good AI<span className="text-leaf">!</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="px-3 py-2 text-sm text-muted-foreground rounded-full hover:text-foreground hover:bg-muted transition-colors"
              activeProps={{ className: "!text-foreground !bg-muted" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Link
            to="/resources"
            className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted transition-colors"
          >
            Follow the Journey
          </Link>
          <Link
            to="/resources"
            className="rounded-full bg-foreground text-primary-foreground px-4 py-2 text-sm hover:bg-foreground/90 transition-colors"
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
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                to="/resources"
                onClick={() => setOpen(false)}
                className="rounded-full border border-border px-4 py-2 text-sm text-center"
              >
                Follow Journey
              </Link>
              <Link
                to="/resources"
                onClick={() => setOpen(false)}
                className="rounded-full bg-foreground text-primary-foreground px-4 py-2 text-sm text-center"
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
