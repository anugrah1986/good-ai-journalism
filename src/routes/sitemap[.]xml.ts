// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { fetchPublicSiteData } from "@/functions/cms.server";

interface SitemapEntry {
  path: string;
  changefreq?: string;
  priority?: string;
  lastmod?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const siteData = await fetchPublicSiteData();
        const baseUrl = (siteData.settings.siteUrl || "https://goodai.id").replace(/\/$/, "");
        const defaultLastMod = new Date().toISOString().split("T")[0];

        const staticEntries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0", lastmod: defaultLastMod },
          { path: "/program", changefreq: "monthly", priority: "0.8", lastmod: defaultLastMod },
          { path: "/journey", changefreq: "monthly", priority: "0.8", lastmod: defaultLastMod },
          { path: "/resources", changefreq: "weekly", priority: "0.9", lastmod: defaultLastMod },
          { path: "/about", changefreq: "monthly", priority: "0.7", lastmod: defaultLastMod },
          { path: "/contact", changefreq: "yearly", priority: "0.6", lastmod: defaultLastMod },
        ];

        const resourceEntries: SitemapEntry[] = siteData.resources.map((r) => ({
          path: `/resources/${r.slug}`,
          changefreq: "monthly",
          priority: r.isFeatured ? "0.85" : "0.75",
          lastmod: r.updatedAt ? r.updatedAt.split("T")[0] : defaultLastMod,
        }));

        const allEntries = [...staticEntries, ...resourceEntries];
        const urls = allEntries
          .map(
            (e) =>
              `  <url>\n    <loc>${baseUrl}${e.path}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
          )
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
          },
        });
      },
    },
  },
});
