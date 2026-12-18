# Tech with Princewill — Portfolio Platform (`folio`)

Personal brand & engineering portfolio for **Mukete Princewill Yome** (`@techwithprincewill`), built as a bilingual (**EN / FR**) static **Astro** site with an Editorial Engineering design system and a future snapshot-driven admin + AWS publish pipeline.

## Execution Strategy

1. **Phase 1 (Current focus — Frontend MVP):** Build the monorepo workspace (`packages/contracts`, `packages/ui`, `apps/site` in Astro) backed by `seed/` data with reserved empty media slots so the live portfolio can ship early for internships/jobs.
2. **Phase 0 / 2+ (Next — AWS & Admin):** Wire AWS CDK, Aurora Serverless v2, Cognito, Hono API, S3 media pipeline, and Vite+React admin once the AWS account is ready.

## Repository Structure

```text
WEB-PORTFOLIO/
├── docs/
│   ├── design/            # Architecture, frontend, backend, DB, AWS, standards, design system, templates
│   ├── brand/             # Brand Kit v2, optimized WebP monograms, reveal & motion specs
│   ├── adr/               # Architecture Decision Records (ADR-001 to ADR-014 at P0)
│   └── engineering-log.md # Categorized Major/Minor change register
├── packages/              # (P1) contracts (Zod), ui (tokens, blocks, primitives), config
├── apps/                  # (P1) site (Astro EN/FR) · (P2+) admin, api
└── seed/                  # (P1) Typed seed content + media placeholders
```

Start with [docs/design/00-README.md](docs/design/00-README.md) and [docs/engineering-log.md](docs/engineering-log.md).
