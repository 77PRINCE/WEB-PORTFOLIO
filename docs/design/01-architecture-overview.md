# 01 · Architecture Overview

## 1. Goals and non-goals

**Goals**
- Update any content (projects, videos, certificates, events, achievements, sponsors, posts, tech stack, theme, page layout) through templates, with no code edits.
- Bilingual public site (**English + French**, `/en/` and `/fr/`) built statically from day one so URLs, slugs, and SEO `hreflang` never need a breaking migration later.
- Public pages that are fast, always available, and cheap to run, even if the backend is down.
- A codebase whose structure shows deliberate engineering: clear boundaries, one source of truth for schemas, automated quality gates.
- Room to grow: new content types and new blocks are additive changes.

**Non-goals (deliberately not built)**
Video hosting, multi-user CMS or roles, comments, e-commerce, request-time server rendering, microservices, Kubernetes, realtime collaboration, a WYSIWYG rich-text editor (Markdown is enough), full-text search.

## 2. Targets (proposed; confirm in `info_from_you.md`)

| Area | Target | Enforced by |
|---|---|---|
| Performance | LCP p75 ≤ 2.0 s (mobile 4G), INP ≤ 200 ms, CLS ≤ 0.1 | Lighthouse CI + field RUM |
| Weight | First load ≤ 500 KB incl. hero image; JS ≤ 60 KB gzip (most pages 0 to 30 KB) | Bundle-size gate in CI |
| Availability | Public site SLO 99.9% monthly; admin 99% | CDN-served static files; uptime probe |
| Scalability | ≥ 95% of requests are CDN cache hits; origin load negligible; no per-visitor compute | CloudFront metrics |
| Publish latency | p95 ≤ 5 min from "Publish" to live | Pipeline timing metric |
| Recovery | Public site RTO ≤ 30 min (redeploy from snapshot + git); content RPO ≤ 24 h | Restore drill (P6) |
| Accessibility | WCAG 2.2 AA, axe clean, contrast-checked tokens | CI + editor-side contrast gate |
| Cost | Idle cost dominated by DB storage and DNS; budget alarm set | AWS Budgets |

## 3. System context

```
 VISITORS ─► CloudFront ─┬─► S3 site     (static HTML/CSS/JS, built from a snapshot)
                         ├─► S3 media    (image variants, immutable URLs)
                         └─► /api/public/* ─► API Gateway ─► Lambda api ─► SES (contact mail)

 YOU (admin) ─► admin.<domain>: CloudFront ─┬─► S3 admin    (React SPA)
                                            └─► /api/* ─► API Gateway (Cognito JWT)
                                                           └─► Lambda api (Hono)
                                                                ├─► Aurora PostgreSQL (Data API)  source of truth, drafts
                                                                ├─► S3 snapshots   immutable published read model
                                                                ├─► S3 media       presigned uploads ─► Lambda media-processor
                                                                └─► GitHub Actions dispatch ─► build site from snapshot
                                                                                                 ─► S3 site + CloudFront invalidation
```

The two halves share nothing at runtime. Admin and database can be down or paused while the public site is unaffected.

## 4. Key flows

**A. Visitor request.** DNS → CloudFront edge → cached static file (S3 only on a miss). No Lambda, no database. Contact form is the single dynamic call.

**B. Edit and publish.**
1. Edit in the admin. Every save is validated against the shared Zod schema and written to Postgres with an optimistic-lock `version`.
2. The admin shows "unpublished changes" (content hash differs from the live snapshot).
3. **Publish** → the API validates the entire content set, writes an immutable snapshot to S3 (`snapshots/<contentHash>/…`), records a `publish_runs` row and dispatches the site build.
4. The build (GitHub Actions) fetches that snapshot, validates it again, builds the site, syncs to S3, invalidates CloudFront, writes `builds/<snapshotId>.json` and `snapshots/live.json`.
5. The admin polls the status file. Failure leaves the previous site live.
6. **Rollback** = publish an older snapshot id. Builds are deterministic: same snapshot + same git SHA = same site.

**C. Media upload.** Admin asks API for a presigned S3 `PUT` (type and size constrained) → browser uploads straight to S3 → S3 event triggers `media-processor` (sharp): validate magic bytes, strip EXIF, resize to fixed widths, encode AVIF/WebP, compute dimensions and a tiny placeholder → writes variants, inserts a `media` row. Images and small PDFs only; **video is never uploaded**.

**D. Scheduled refresh.** EventBridge Scheduler (weekly by default) triggers a "refresh integrations" publish: pull the latest YouTube/GitHub/Stack Overflow data into `integration_cache`, then publish a new snapshot only if the content hash changed.

## 5. Core concepts

| Term | Meaning |
|---|---|
| **Collection** | A typed list of entities (projects, videos, certificates, events, achievements, sponsors, posts, tech items, experience, education) |
| **Page** | A route (`/`, `/projects`, `/about`, custom) made of an ordered list of **Blocks** |
| **Block** | A registry-defined section type with a Zod props schema (hero, collection-grid, timeline, …) |
| **Layer** | A decorative background element attached to a block or page, positioned with a closed set of parameters |
| **Theme** | Design tokens stored as data (colors, font pair, radius, motion level), compiled to CSS variables |
| **Snapshot** | Immutable, versioned JSON of all published content. The only input the public build reads |

## 6. Decision log

| ADR | Decision | Why | Main alternative | Revisit if |
|---|---|---|---|---|
| 001 | TypeScript end to end | One language; shared schemas give types, validation and forms for free | Python API (FastAPI) | You are far stronger in Python and accept duplicated schemas |
| 002 | Monorepo; pure `core` domain; adapters at the edge (hexagonal) | Testable without cloud; swap storage or host later | Framework-coupled routes | Never expected |
| 003 | Content is data, layout is code (block registry + tokens) | Meets the "edit via templates" goal safely | Free-form page builder | A need for arbitrary layouts appears |
| 004 | Draft in DB, publish immutable snapshot (read model) | Public site independent of DB; rollback; deterministic builds | Public site reads DB live | Content becomes user-generated or high-frequency |
| 005 | Public site is static (Astro), rebuilt on publish | Lowest runtime complexity, best performance, no adapter lock-in | Next.js 16 with on-demand revalidation (ISR) | Publish latency of minutes becomes unacceptable; build time grows past ~10 min |
| 006 | Admin is a separate Vite + React SPA | No SEO need; separate CSP, auth and deploy; keeps public bundle clean | `/admin` inside the site | Maintaining two apps costs more than it gives |
| 007 | Hono on Lambda (Node.js 24, arm64) + API Gateway HTTP API; REST + OpenAPI | Small, fast cold starts, Zod-native, route-level throttling and JWT auth | Function URL + CloudFront | You need features HTTP API lacks |
| 008 | PostgreSQL on Aurora Serverless v2 at 0 ACU via Data API, Drizzle | Relational integrity, JSONB for block props, no VPC or connection pool; idle cost is mostly storage | DynamoDB (always-on, zero cold start, rigid modelling); Neon/Supabase (great DX, not AWS-native) | Resume latency hurts admin use, or a pure free-tier path matters more than SQL |
| 009 | Cognito (Essentials), one admin, MFA + passkey | Managed, free tier, native JWT authorizer | Auth.js with GitHub allowlist | You want zero AWS auth coupling |
| 010 | Images only, presigned upload, processed variants; videos are links | Lightweight, cheap, safe | Store video | Never |
| 011 | IaC with AWS CDK (TypeScript); no VPC | Same language; avoids NAT/VPC cost and complexity | SST, Terraform | You adopt Next.js + OpenNext (SST becomes attractive) |
| 012 | GitHub Actions with OIDC to AWS | No stored AWS keys | CodeBuild | You want the pipeline fully inside AWS |
| 013 | Powertools for AWS Lambda + CloudWatch + external uptime probe | Standard structured logs, metrics, traces | Third-party APM | Debugging needs outgrow it |
| 014 | Develop locally, deploy a walking skeleton to AWS in P0, build on AWS from then on; no interim Supabase/Firebase stage | A second backend means a second set of adapters (auth, storage, data access) that is then thrown away; Firebase's document model would also force a data-model rewrite | Prototype on Supabase/Firebase, migrate later | Setting up AWS blocks progress for weeks (then use a managed Postgres for the DB only, behind the same ports) |

Full ADR text goes to `docs/adr/` at P0 using the template in 06.

## 7. Repo layout and dependency rules

```
folio/
  apps/    site/ (Astro) · admin/ (Vite+React) · api/ (Hono Lambda handlers)
  packages/
    contracts/     Zod schemas, API types, OpenAPI, snapshot schema   (leaf: depends on nothing)
    core/          domain + use cases + ports                         (pure TS)
    db/            Drizzle schema, migrations, repository adapters
    integrations/  YouTube / GitHub / Stack Exchange / unfurl adapters
    ui/            tokens, primitives, blocks, layers, BlockRenderer  (presentational React)
    config/        tsconfig, eslint, prettier presets
  infra/   AWS CDK app
  docs/    this set, adr/, runbooks/
  seed/    YAML content (from 08)
```

Allowed direction: `contracts ← core ← (db, integrations) ← api` and `contracts ← ui ← (site, admin)`. `site` and `admin` never import `core` or `db`. Enforced by lint rules, not goodwill (see 06).

## 8. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Aurora resume delay after auto-pause makes the admin feel slow | "Waking database…" UI state; retry with backoff; keep-alive window configurable; public site unaffected |
| Build time grows with content | Budget alarm at 5 min; incremental image handling; move to ISR (ADR-005 trigger) |
| Page builder scope creep | Closed block set; add a block only when 3 uses justify it |
| Single maintainer | ADRs, runbooks, IaC, seed export, README per package |
| AWS Free Tier ends | Plan for the Paid plan; budget alarm; see 05 |
| Editor picks inaccessible colors | Contrast gate blocks saving a failing theme |
| GitHub token used for dispatch leaks | Fine-grained token, one repo, `actions:write` only, in Secrets Manager; consider a GitHub App later |

## 9. Facts checked on 2026-12-17 (sources)

- Aurora Serverless v2 can scale to 0 ACU with auto-pause, and a paused writer resumes on a connection or an RDS Data API request: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html · https://aws.amazon.com/blogs/database/introducing-scaling-to-0-capacity-with-amazon-aurora-serverless-v2
- Lambda supports `nodejs24.x` (deprecation date 30 Apr 2028; Node.js 22 on 30 Apr 2027): https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html
- Cognito Essentials includes passkeys; free tier is 10,000 MAU with no end date: https://aws.amazon.com/cognito/pricing
- New AWS accounts since 15 Jul 2025 get up to $200 in credits; the Free plan ends after 6 months or when credits run out; joining an AWS Organization expires credits immediately: https://aws.amazon.com/free/faqs/ · https://aws.amazon.com/free/terms
- Next.js is on the 16.x line; `revalidateTag` takes a second argument (`'max'`); Cache Components via `cacheComponents: true`: https://nextjs.org/docs/app/getting-started/revalidating
- OpenNext (deployed via SST) is the usual route for full Next.js features on AWS; OpenNext's own FAQ says Amplify lacks on-demand revalidation (vendor-adjacent claim, re-check if relevant): https://opennext.js.org/aws/faq

**Not verified (check before committing):** exact AWS prices, Data API response-size cap and resume error names, YouTube Data API quotas, third-party free-tier limits.
