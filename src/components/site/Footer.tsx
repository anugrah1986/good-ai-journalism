// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "./Logo";
import { subscribeNewsletterServerFn } from "@/functions/cms-fns";

export function Footer({
  siteName = "AI for Good Journalism",
  siteDescription = "An international initiative exploring responsible Artificial Intelligence for environmental journalism in Indonesia.",
  partnerNames = ["Icebauhaus", "Labtek Indie", "BandungBergerak"],
}: {
  siteName?: string;
  siteDescription?: string;
  partnerNames?: string[];
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await subscribeNewsletterServerFn({ data: { email } });
      if (res.ok) {
        setStatus("success");
        setMessage("Thank you for subscribing to our quarterly notes.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(res.error);
      }
    } catch {
      setStatus("error");
      setMessage("Unable to subscribe right now. Please try again.");
    }
  }

  return (
    <footer className="mt-20 sm:mt-24 border-t border-border bg-[#FAFBFD]">
      <div className="container-x py-12 md:py-16 grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-12">
        {/* Brand & Collaboration info */}
        <div className="col-span-1 sm:col-span-2 md:col-span-4 lg:col-span-5">
          <div className="flex items-center gap-2 mb-2">
            <Logo size="lg" />
          </div>
          <p className="mt-4 max-w-sm text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {siteDescription}
          </p>
          <div className="mt-5 sm:mt-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#246B5E]">
              A collaboration by
            </p>
            <p className="mt-1 text-xs text-[#1E1B2E] font-medium leading-relaxed">
              {partnerNames.join(" · ")}
            </p>
          </div>
        </div>

        {/* Explore & Initiative Links side-by-side on all screens */}
        <div className="col-span-1 sm:col-span-1 md:col-span-4 lg:col-span-3 grid grid-cols-2 gap-4 sm:gap-6">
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
        </div>

        {/* Newsletter Subscription */}
        <div className="col-span-1 sm:col-span-1 md:col-span-4 lg:col-span-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#246B5E]">
            Newsletter
          </p>
          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
            Field notes, research updates and open resources — quarterly.
          </p>
          <form
            className="mt-4 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-2 w-full max-w-md"
            onSubmit={handleSubscribe}
          >
            <label className="sr-only" htmlFor="nl">
              Email
            </label>
            <input
              id="nl"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@newsroom.org"
              disabled={status === "loading"}
              className="min-w-0 flex-1 rounded-full border border-border bg-white px-4 py-2.5 text-xs placeholder:text-muted-foreground focus:outline-none focus:border-[#59B0A0] shadow-xs"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center rounded-full bg-[#4E427F] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs disabled:opacity-60 shrink-0"
            >
              {status === "loading" ? "..." : "Join"}
            </button>
          </form>
          {status === "success" && (
            <p className="mt-2 text-xs font-medium text-[#246B5E]" role="status">
              {message}
            </p>
          )}
          {status === "error" && (
            <p className="mt-2 text-xs font-medium text-destructive" role="alert">
              {message}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground text-center sm:text-left">
          <p>
            © 2025–{new Date().getFullYear()} Konsorsium Good AI ({siteName}) — Licensed under{" "}
            <a
              href="https://www.gnu.org/licenses/gpl-3.0.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#4E427F] underline-offset-4 hover:underline"
            >
              GNU GPL v3.0 or later
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/anugrah1986/good-ai-journalism"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-[#4E427F] underline-offset-4 hover:underline font-medium"
            >
              GitHub
            </a>
            <span>goodai.id</span>
            <Link
              to="/admin"
              className="text-muted-foreground hover:text-[#4E427F] underline-offset-4 hover:underline font-medium"
            >
              CMS Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-[#246B5E]">{title}</p>
      <ul className="mt-3 space-y-2 text-xs font-medium">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="text-[#1E1B2E] hover:text-[#246B5E] transition-colors">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
