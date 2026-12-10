# AI for Good Journalism

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](./LICENSE)
[![Content: CC BY-SA 4.0](https://img.shields.io/badge/Content-CC%20BY--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-sa/4.0/)

Web platform and built-in CMS for **AI for Good Journalism**, an international research and collaboration initiative exploring responsible Artificial Intelligence for environmental journalism in Indonesia — initiated by **Icebauhaus**, **Labtek Indie**, and **BandungBergerak** (**Konsorsium Good AI**).

- **Live site**: <https://goodai.id>
- **Repository**: <https://github.com/anugrah1986/good-ai-journalism>

---

## Features

- **Public Program Site (SSR)**: Home, Program, Journey timeline, Open Education Resources (OER) library with category filtering and detail pages, About, and Contact pages.
- **Built-in CMS (`/admin`)**: Session-authenticated admin dashboard with user/role management, site settings, homepage banner uploads, journey phase editor, partner profiles, OER catalog with cover/file uploads, contact submissions inbox, and newsletter subscriber management.
- **SEO & Performance**: Server-side rendering via TanStack Start & Nitro, dynamic `/sitemap.xml`, `robots.txt`, responsive WebP/AVIF assets, and self-hosted Montserrat variable font.
- **Security Controls**: Salted `scrypt` password hashing, SHA-256 hashed session tokens in MySQL, in-memory rate limiting, upload extension/size validation, and HTML/URL sanitization for rich CMS content.

---

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) + [TanStack Query](https://tanstack.com/query)
- **Server Runtime**: [Nitro](https://nitro.build/) (Node.js preset)
- **UI**: React 19, TypeScript, Tailwind CSS v4, Radix UI / shadcn/ui, Lucide icons
- **Forms & Validation**: React Hook Form, Zod
- **Database & ORM**: MySQL / MariaDB (`mysql2`), [Drizzle ORM](https://orm.drizzle.team/), `drizzle-kit`
- **Media Processing**: `sharp`
- **Tooling**: Vite 8, ESLint 9, Prettier 3, `tsx`

---

## Prerequisites

- **Node.js** `22.x` LTS and **npm**
- **MySQL 8+** or **MariaDB 10.6+**

---

## Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/anugrah1986/good-ai-journalism.git
   cd good-ai-journalism
   ```

2. **Install dependencies**

   ```bash
   npm ci
   ```

3. **Create your database**

   ```sql
   CREATE DATABASE good_ai_journalism CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

4. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env`:

   ```env
   DATABASE_URL="mysql://root:password@127.0.0.1:3306/good_ai_journalism"
   SITE_URL="http://localhost:3000"
   PORT="3005"

   # Optional: set when running `npm run db:seed` to create the initial CMS admin account
   ADMIN_EMAIL="admin@example.com"
   ADMIN_PASSWORD="change-to-a-strong-password"
   ```

   > If `ADMIN_EMAIL` or `ADMIN_PASSWORD` is left empty, `npm run db:seed` seeds the default site content and skips creating an admin user.

5. **Push the schema and seed initial data**

   ```bash
   npm run db:push
   npm run db:seed
   ```

6. **Start the dev server**

   ```bash
   npm run dev
   ```

   > Note: The files tracked under `public/resources/` are lightweight placeholder stubs for local development. Replace them with real publications or upload files via `/admin`.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite + TanStack Start development server |
| `npm run build` | Build production SSR bundle (`.output/`) |
| `npm run build:dev` | Build bundle in development mode |
| `npm run preview` | Preview built output locally |
| `npm run lint` | Run ESLint and Prettier checks across the repo |
| `npm run format` | Format codebase with Prettier |
| `npm run db:push` | Sync Drizzle schema (`src/db/schema.ts`) to MySQL |
| `npm run db:seed` | Seed default settings, phases, partners, resources, and optional initial admin |

---

## Project Structure

```text
.
├── .github/            # CI/CD workflow and Issue/PR templates
├── deploy/             # Generic Nginx reverse proxy template and deployment guide
├── public/             # Static files (favicons, self-hosted font, placeholder OER files)
├── scripts/            # VPS deployment and MySQL daily backup scripts
└── src/
    ├── assets/         # Optimized site imagery
    ├── components/
    │   ├── site/       # Navigation, footer, logo, decorative shapes
    │   └── ui/         # Reusable Radix/shadcn UI primitives
    ├── db/             # Drizzle schema, connection resolver, defaults, and seed script
    ├── functions/      # Server functions, CMS logic, password hashing, security helpers
    ├── hooks/          # React hooks
    ├── lib/            # Caching, error handling, and shared utilities
    └── routes/         # TanStack Router file-based pages, admin routes, and sitemap
```

---

## Deployment

See [deploy/README-DEPLOY.md](./deploy/README-DEPLOY.md) for VPS deployment instructions using Node.js 22, PM2, MySQL, Nginx, automated backups, and GitHub Actions.

---

## Contributing & Security

- Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and our [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before opening a pull request.
- To report a security vulnerability privately, see [SECURITY.md](./SECURITY.md).
- Release history is tracked in [CHANGELOG.md](./CHANGELOG.md).

---

## License

Different parts of this repository are released under separate licenses (see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for full details):

- **Source code**: Copyright (C) 2025–2026 **Konsorsium Good AI**. Licensed under the **GNU General Public License v3.0 or later** (`GPL-3.0-or-later`). See [LICENSE](./LICENSE).
- **Editorial content & Open Education Resources (`public/resources/*`)**: Unless noted otherwise, licensed under **Creative Commons Attribution-ShareAlike 4.0 International** (`CC BY-SA 4.0`).
- **Fonts (`public/fonts/montserrat-latin-wght-normal.woff2`)**: Licensed under the **SIL Open Font License 1.1** (`OFL-1.1`).
- **Brand assets & trademarks**: Logos and the names *AI for Good Journalism*, *The Good AI!*, *Konsorsium Good AI*, *Icebauhaus*, *Labtek Indie*, and *BandungBergerak* are **not** licensed for reuse implying official endorsement. Please replace brand assets if you fork and deploy your own instance.
