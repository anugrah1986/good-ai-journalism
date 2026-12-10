# Security Policy

## Supported Versions

Security updates are applied to the latest state of the `main` branch (`1.x`).

| Version | Supported |
| :--- | :--- |
| `1.x` (`main`) | Yes |
| `< 1.0.0` | No |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues or pull requests.**

Instead, report them privately via either:

1. **Email**: <it.anpciptainovasi@gmail.com> with the subject prefix `[SECURITY] good-ai-journalism`
2. **GitHub Private Vulnerability Reporting**: use the **Security → Advisories → Report a vulnerability** button on this repository (when enabled).

Please include as much of the following as possible:

- A clear description of the vulnerability and its potential impact.
- Affected route, server function, or file path (for example, CMS authentication, role authorization, file upload handling, HTML/URL sanitization, or public form endpoints).
- Step-by-step reproduction instructions or a minimal proof of concept.
- Any suggested remediation or mitigation, if you have one.

## Response Expectations

- We aim to acknowledge receipt of your report within **3–5 business days**.
- We will investigate, confirm severity, and work on a fix while keeping you informed of progress.
- Please allow reasonable time to release a fix and update production deployments before disclosing the vulnerability publicly.

## Deployment Security Notes

If you self-host this project, make sure to:

- Use strong, unique credentials for MySQL and the CMS admin account (remove temporary `ADMIN_PASSWORD` from `.env` after initial seeding if desired).
- Restrict `.env` and any backup credential files with `chmod 600`.
- Serve the application strictly behind HTTPS (`NODE_ENV=production` ensures session cookies are marked `Secure`).
- Keep Node.js, MySQL/MariaDB, Nginx, and npm dependencies up to date.
