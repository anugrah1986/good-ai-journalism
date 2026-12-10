// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import { DynamicIcon } from "@/components/site/DynamicIcon";
import { getPublicSiteDataServerFn, submitContactServerFn } from "@/functions/cms-fns";
import { getAccessibleTextColor } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  loader: async () => {
    return await getPublicSiteDataServerFn();
  },
  head: ({ loaderData }) => {
    const siteUrl = loaderData?.settings?.siteUrl ?? "https://goodai.id";
    const siteName = loaderData?.settings?.siteName ?? "AI for Good Journalism";
    const title = `Contact — ${siteName}`;
    const description =
      "Join the conversation — partnership, media, research and feedback pathways for AI for Good Journalism initiative.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/contact` },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/contact` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: title,
            description,
            url: `${siteUrl}/contact`,
          }),
        },
      ],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  const { settings } = Route.useLoaderData();
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await submitContactServerFn({
        data: { name, organization, email, topic, message },
      });
      if (res.ok) {
        setSent(true);
      } else {
        setError(res.error);
      }
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="container-x pt-10 sm:pt-14 md:pt-20 pb-10 sm:pb-12">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold max-w-4xl leading-[1.1] text-[#1E1B2E] tracking-tight break-words">
          Join the <span className="text-[#1B658A]">conversation</span>.
        </h1>
        <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          {settings.siteName} is an open initiative. Choose the pathway that fits — or simply write
          to us.
        </p>
      </section>

      <section className="container-x pb-12 sm:pb-16">
        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
          {settings.contactPathways.map((p) => {
            const iconColor = getAccessibleTextColor(p.tint);
            return (
              <article
                key={p.title}
                className="soft-card soft-card-hover p-5 sm:p-6 relative overflow-hidden"
              >
                <div
                  className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-20"
                  style={{ background: `radial-gradient(closest-side, ${p.tint}, transparent)` }}
                />
                <div className="relative">
                  <span
                    className="grid place-items-center h-11 w-11 rounded-2xl bg-white border border-border shadow-xs"
                    style={{ color: iconColor }}
                  >
                    <DynamicIcon name={p.icon} className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 sm:mt-5 font-display text-lg sm:text-xl font-bold text-[#1E1B2E]">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24 md:pb-32">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.2fr_1fr] items-start">
          <div className="soft-card p-4 sm:p-8 md:p-10">
            <p className="eyebrow">Write to us</p>
            <h2 className="mt-2 font-display text-xl sm:text-2xl md:text-3xl font-bold text-[#1E1B2E]">
              Tell us what you're thinking about.
            </h2>
            {sent ? (
              <div className="mt-6 sm:mt-8 rounded-2xl border border-[#59B0A0]/40 bg-[#59B0A0]/10 p-6">
                <p className="font-display text-2xl font-bold text-[#4E427F]">Thank you.</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  We've received your note and saved it to our team inbox. We will reply soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setOrganization("");
                    setEmail("");
                    setTopic("");
                    setMessage("");
                  }}
                  className="mt-4 text-xs font-semibold text-[#4E427F] underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="mt-6 sm:mt-8 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
                <Field id="name" label="Name" value={name} onChange={setName} required />
                <Field
                  id="org"
                  label="Organization"
                  value={organization}
                  onChange={setOrganization}
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  required
                />
                <Field id="topic" label="Topic" value={topic} onChange={setTopic} />
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-xs font-semibold text-[#1E1B2E]">
                    Message <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#59B0A0] resize-y shadow-xs"
                  />
                </div>
                {error && (
                  <p className="sm:col-span-2 text-xs font-semibold text-destructive" role="alert">
                    {error}
                  </p>
                )}
                <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <p className="text-xs text-muted-foreground">
                    By writing to us, you agree to be contacted about your inquiry.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#4E427F] text-white px-6 py-3 text-xs font-semibold hover:bg-[#3D3366] transition-colors shadow-xs disabled:opacity-60 shrink-0"
                  >
                    {submitting ? "Sending..." : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            <div className="soft-card p-6">
              <p className="eyebrow">Primary contact</p>
              <p className="mt-2 font-display text-xl font-bold text-[#1E1B2E]">
                {settings.contactOrg}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{settings.contactOrgDesc}</p>
              <div className="mt-5 space-y-3 text-xs font-medium">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#1B658A]" /> {settings.contactEmail}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#246B5E]" /> {settings.contactLocation}
                </p>
              </div>
            </div>
            <div className="soft-card p-6 bg-[#FAFBFD]">
              <p className="eyebrow">Response time</p>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {settings.responseTimeNote}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  id,
  label,
  type = "text",
  required,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-[#1E1B2E]">
        {label}
        {required && (
          <span aria-hidden className="text-destructive">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-full border border-border bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-[#59B0A0] shadow-xs"
      />
    </div>
  );
}
