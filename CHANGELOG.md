# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-10

### Added

- Open-source release of **AI for Good Journalism** source code under the **GNU General Public License v3.0 or later** (`GPL-3.0-or-later`), Copyright (C) 2025–2026 Konsorsium Good AI.
- `LICENSE`, `THIRD_PARTY_NOTICES.md` (including SIL OFL 1.1 text for Montserrat, CC BY-SA 4.0 content license note, and trademark notice), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `CHANGELOG.md`.
- GitHub Issue and Pull Request templates under `.github/`.
- `SPDX-License-Identifier: GPL-3.0-or-later` headers across project source files in `src/`.
- Footer license notice and link to the public GitHub repository.
- Environment-based initial admin seeding (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, optional `ADMIN_NAME`) in `src/db/seed.ts`.
- Complete open-source documentation in `README.md`.

### Changed

- Updated `package.json` metadata (`name`, `version`, `description`, `license`, `author`, `homepage`, `repository`, `bugs`).
- Hardened `.github/workflows/deploy.yml` with `permissions: contents: read` and dynamic `${{ github.repository }}` remote URL.
- Generalized `deploy/nginx.conf` into a reusable reverse-proxy template and updated `deploy/README-DEPLOY.md` with relative links, HTTPS instructions, and credential-safe backup cron guidance.

### Removed

- Tracked MySQL/MariaDB dump `deploy/good_ai_journalism.sql`.
- Hardcoded default admin credentials from `src/db/seed.ts`.
- Hardcoded local Windows `.env` lookup path from `src/db/index.ts`.
- Unused `SESSION_SECRET` entry from `.env.example` and `deploy/README-DEPLOY.md`.
- Legacy staging domain references (`goodai.hahabid.com`).
