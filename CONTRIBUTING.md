# Contributing to AI for Good Journalism

Thank you for your interest in contributing to **AI for Good Journalism**!

By participating in this project, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md).

## Getting Started

1. Fork the repository at <https://github.com/anugrah1986/good-ai-journalism>.
2. Clone your fork locally and create a descriptive branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. Install dependencies using **npm** (CI runs `npm ci`, so keep `package-lock.json` updated when dependencies change):
   ```bash
   npm ci
   ```
4. Follow the local database and `.env` setup instructions in [README.md](./README.md#local-development).

## Code Conventions

- **Formatting & Linting**: The project uses ESLint with Prettier (`printWidth: 100`, double quotes, semicolons, trailing commas). Run `npm run format` if needed.
- **Server-only code**: Place server-only logic in `*.server.ts` files instead of importing `server-only` (enforced by ESLint).
- **License header**: Add the standard SPDX header at the top of new `.ts` / `.tsx` source files you author under `src/`:
  ```ts
  // SPDX-License-Identifier: GPL-3.0-or-later
  // Copyright (C) 2025-2026 Konsorsium Good AI
  ```
  (Third-party primitives under `src/components/ui/` and the generated `src/routeTree.gen.ts` do not need this header.)
- **Generated files**: Avoid hand-editing `src/routeTree.gen.ts`.
- **No secrets or dumps**: Never commit `.env` files, database dumps, uploaded user media, local absolute file paths, or real credentials.

## Before Opening a Pull Request

Verify that both checks required by CI pass cleanly:

```bash
npm run lint
npm run build
```

Keep pull requests focused on a single bug fix, documentation improvement, or feature. Include screenshots for UI changes and note any schema updates to `src/db/schema.ts`.

## Commit Style

We follow short, descriptive [Conventional Commits](https://www.conventionalcommits.org/) messages where possible, for example:

- `feat: add resource tag filter`
- `fix: handle empty partner logo url`
- `docs: clarify local MySQL setup`

## Licensing of Contributions

By submitting a pull request or patch to this repository, you agree that your code contributions will be licensed under the project's license: **GNU General Public License v3.0 or later (`GPL-3.0-or-later`)** (and documentation/OER contributions under **CC BY-SA 4.0**), as described in [LICENSE](./LICENSE) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
