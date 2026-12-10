// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Mail, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { getAdminSessionServerFn, loginServerFn } from "@/functions/auth";

export const Route = createFileRoute("/admin/login")({
  beforeLoad: async () => {
    const admin = await getAdminSessionServerFn();
    if (admin) {
      throw redirect({ to: "/admin" });
    }
  },
  head: () => ({
    meta: [
      { title: "CMS Login — AI for Good Journalism" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await loginServerFn({ data: { email, password } });
      if (res.ok) {
        await navigate({ to: "/admin" });
      } else {
        setError(res.error);
      }
    } catch {
      setError("Gagal menghubungi server. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh bg-[#FAFBFD] flex flex-col justify-center items-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-[#4E427F] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Website
          </Link>
          <span className="rounded-full bg-[#4E427F]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#4E427F]">
            CMS Portal
          </span>
        </div>

        <div className="soft-card p-4 sm:p-8 md:p-10 bg-white">
          <div className="flex flex-col items-start">
            <Logo size="md" />
            <h1 className="mt-5 sm:mt-6 font-display text-xl sm:text-2xl font-extrabold text-[#1E1B2E]">
              Sign in to CMS Admin
            </h1>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              Kelola konten halaman, katalog Open Resources (OER), tahapan Journey, dan pesan masuk
              dari database MySQL.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 sm:mt-7 space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-[#1E1B2E]">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-border bg-white pl-10 pr-4 py-2.5 sm:py-3 text-sm focus:outline-none focus:border-[#4E427F]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-[#1E1B2E]">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-border bg-white pl-10 pr-4 py-2.5 sm:py-3 text-sm focus:outline-none focus:border-[#4E427F]"
                />
              </div>
            </div>

            {error && (
              <div
                className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-xs font-medium text-destructive"
                role="alert"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#4E427F] text-white py-3 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in to Dashboard"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
