# Portfolio Platform: Design Set (codename `folio`)

Status: **DESIGN ONLY, no code yet** · Version 0.1 · 2026-12-17
Owner: {{OWNER_NAME}} · Channel brand: "Tech with Princewill"

## What this is

A **content-driven personal-brand platform**, not a static portfolio.

- A fast, static **public site** (projects, videos, certificates, events, achievements, sponsors, posts, tech stack).
- A private **admin** where you change content by filling in templates and forms: add a project card, a YouTube video, a certificate, a LinkedIn post, an event, a sponsor, a tech-stack item, and even reposition decorative background layers. You never edit code to update content.
- A **publish pipeline** that turns your draft content into an immutable, versioned snapshot and rebuilds the public site from it. Rollback is one click.

## Reading order

| # | File | Covers |
|---|------|--------|
| 01 | `01-architecture-overview.md` | Goals, targets, system diagram, key flows, decision log (ADRs), risks, verified facts |
| 02 | `02-frontend-design.md` | Public site, block system, layers, admin SPA, performance and accessibility rules |
| 03 | `03-backend-design.md` | API, auth, publish pipeline, media pipeline, integrations (APIs), scheduled jobs |
| 04 | `04-database-design.md` | PostgreSQL schema, conventions, migrations, backups, snapshot format |
| 05 | `05-aws-infrastructure.md` | AWS services, CloudFront rules, IAM, CI/CD, cost guardrails, scaling triggers |
| 06 | `06-engineering-standards.md` | Discipline: conventions, testing, CI gates, ADRs, security baseline and roadmap |
| 07 | `07-branding-and-design-system.md` | Brand foundations, Editorial Engineering palette (contrast-checked), type, tokens, card patterns |
| 08 | `08-content-templates.md` | Fill-in templates for every content type (these double as seed data) |
| ★ | `color-palette.md` | Canonical Warm Obsidian / Warm Paper color & typography token reference |
| ★ | `../brand/` | Brand Kit v2 assets (`logo.webp`, favicons, OG/social banners, unveil & motion specs) |
| ✦ | `portfolio_best_practices.md` | Rulebook the AI builder follows on every task (read before building) |
| ★ | `info_from_you.md` | Short list of what I need from you to refine the design |

## Design principles (apply everywhere)

1. **Content is data, layout is code.** Editors change content and constrained design parameters; they never change code.
2. **The public site never depends on the admin or the database at request time.** It is static files on a CDN.
3. **One schema, everywhere.** A single Zod schema defines validation, TypeScript types, API contracts, admin forms and the snapshot format.
4. **Link, don't host.** No video storage. Videos are links plus a thumbnail image.
5. **Constrain the editor.** Closed vocabularies (sizes, blend modes, spacing steps) mean you cannot accidentally break the design or the performance budget.
6. **Budgets are tests.** Performance, accessibility and contrast thresholds fail the build.
7. **Boring by default, interesting where it shows skill.** Familiar tools; the novelty lives in the publish pipeline and the block and layer system.

## Stack at a glance (proposed, see ADRs in 01)

| Concern | Choice |
|---|---|
| Language | TypeScript (strict) end to end |
| Public site | Astro (static output) with React islands only where interaction is needed |
| Admin | Vite + React SPA (TanStack Router/Query, React Hook Form, Zod) |
| API | Hono on AWS Lambda (Node.js 24, arm64) behind API Gateway HTTP API |
| Database | PostgreSQL: Aurora Serverless v2 (scale to 0 ACU) via the RDS Data API, Drizzle ORM |
| Auth | Amazon Cognito (single admin, MFA + passkeys) |
| Media | S3 + CloudFront; images only, processed into AVIF/WebP variants |
| IaC / CI | AWS CDK (TypeScript) · GitHub Actions with OIDC (no long-lived keys) |

## Roadmap

| Phase | Outcome |
|---|---|
| P0 Foundations | Monorepo, CI, CDK skeleton, a "hello" site deployed to AWS staging through the real pipeline, tokens, ADRs |
| P1 Public site MVP | Blocks + pages rendered from seed content (08), deployed to S3/CloudFront |
| P2 Data, API, auth | Postgres, Cognito, CRUD for every collection, media upload |
| P3 Admin + publish | Forms, snapshots, build pipeline, rollback |
| P4 Page builder | Block editor, layers editor, theme editor with contrast gate |
| P5 Integrations | YouTube/GitHub/Stack Overflow autofill, scheduled refresh, contact form, analytics |
| P6 Hardening | Security roadmap items, restore drill, load and performance tests |

P1 comes before the backend on purpose: you see and judge the real design early, using seed content, before any server exists.

## How we iterate

1. You edit the templates in `08` and answer `info_from_you.md`.
2. I refine the design and the UI direction, then regenerate `info_from_you.md` with whatever is still missing.
3. When the design is signed off, we start P0.

Docs live in the repo under `docs/` and change through pull requests like code.
