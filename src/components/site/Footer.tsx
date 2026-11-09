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
    <footer className="mt-24 border-t border-border bg-[#FAFBFD]">
      <div className="container-x py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Logo size="lg" />
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
            {siteDescription}
          </p>
          <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#246B5E]">
            A collaboration by
          </p>
          <p className="mt-1.5 text-xs text-[#1E1B2E] font-medium">{partnerNames.join(" · ")}</p>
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
          <p className="text-xs font-bold uppercase tracking-wider text-[#246B5E]">Newsletter</p>
          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
            Field notes, research updates and open resources — quarterly.
          </p>
          <form className="mt-4 flex gap-2" onSubmit={handleSubscribe}>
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
              className="flex-1 rounded-full border border-border bg-white px-4 py-2 text-xs placeholder:text-muted-foreground focus:outline-none focus:border-[#59B0A0]"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-[#4E427F] text-white px-4 py-2 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs disabled:opacity-60"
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
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {siteName} — Open by design.
          </p>
          <div className="flex items-center gap-4">
            <span>www.aiforgoodjournalism.com</span>
            <Link
              to="/admin"
              className="text-muted-foreground hover:text-[#4E427F] underline-offset-4 hover:underline"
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
