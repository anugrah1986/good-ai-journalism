// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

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

  // Close mobile menu on desktop resize or Esc key
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled || open
          ? "bg-white/95 backdrop-blur-md border-b border-border shadow-xs"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-18 sm:h-20 md:h-22 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 group focus-visible:outline-none py-1 shrink-0"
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
              className="px-3.5 py-1.5 text-xs font-semibold text-[#1E1B2E]/80 rounded-full hover:text-[#4E427F] hover:bg-white transition-all"
              activeProps={{ className: "!text-[#4E427F] !bg-white !shadow-xs" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            to="/journey"
            className="rounded-full border border-[#59B0A0]/50 text-[#1E1B2E] font-semibold px-4 py-2 text-xs hover:border-[#246B5E] hover:bg-[#59B0A0]/10 transition-colors"
          >
            Follow Journey
          </Link>
          <Link
            to="/resources"
            className="rounded-full bg-[#4E427F] text-white font-semibold px-4.5 py-2 text-xs hover:bg-[#3D3366] shadow-xs transition-colors"
          >
            Explore Resources
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-[#1E1B2E] hover:bg-muted active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-[#59B0A0]"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white/98 backdrop-blur-lg animate-fade-up shadow-lg">
          <nav className="container-x flex flex-col py-4 gap-1" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                className="px-4 py-3 rounded-xl text-base font-semibold text-[#1E1B2E] hover:bg-muted transition-colors flex items-center justify-between"
                activeProps={{ className: "!bg-[#59B0A0]/10 !text-[#246B5E]" }}
              >
                <span>{l.label}</span>
                <span className="text-xs text-muted-foreground">→</span>
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-border">
              <Link
                to="/journey"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-full border border-[#59B0A0]/60 px-4 py-3 text-xs font-bold text-center text-[#1E1B2E] hover:bg-[#59B0A0]/10 transition-colors"
              >
                Follow Journey
              </Link>
              <Link
                to="/resources"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-full bg-[#4E427F] text-white px-4 py-3 text-xs font-bold text-center shadow-xs hover:bg-[#3D3366] transition-colors"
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
