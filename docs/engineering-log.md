# Engineering Log & Change Register

Every change made during development is logged here, classified by **Severity** (`MAJOR` | `MINOR`) and **Workspace Category** (`docs` | `brand` | `contracts` | `ui` | `site` | `seed` | `admin` | `api` | `db` | `infra`).

## Classification Rules

- **MAJOR:** Architectural decisions, schema/contract changes, new routes or blocks, build/CI pipeline changes, infrastructure changes, or breaking refactors.
- **MINOR:** Copy/seed updates, token tweaks, asset optimization, bug fixes, doc cleanups, or single-component styling adjustments.

---

## 2026-12-18

### `[MAJOR]` `[docs]` Consolidate architecture specs and align bilingual scope

- **Changed:** Merged `00-README1.md` → `docs/design/00-README.md`, `01.1-architecture-overview.md` → `docs/design/01-architecture-overview.md`, `06.1-engineering-standards.md` → `docs/design/06-engineering-standards.md`; deleted superseded duplicates.
- **Changed:** Updated `01-architecture-overview.md`, `02-frontend-design.md`, and `04-database-design.md` to include bilingual English + French (`/en/`, `/fr/` routes, `hreflang`, `locale` column) from P1 instead of deferring i18n.
- **Why:** Eliminate spec drift and avoid breaking URL/slug migrations later.

### `[MAJOR]` `[brand]` Reconcile design system palette/typography & replace 4s preloader

- **Changed:** Aligned `docs/design/07-branding-and-design-system.md` with `docs/design/color-palette.md` (Warm Obsidian `#151311`, Warm Paper `#FFF8F4`, Burnt Amber-Orange `#F26411` / `#9F3D00`, Mint Signal `#34D399`; Playfair / Poppins / Spline Sans Mono). Computed and recorded WCAG 2.x contrast ratios.
- **Changed:** Replaced the 4.0s full-screen preloader in `docs/brand/landing-loading-spec.txt` and `docs/brand/positioning-and-transitions.txt` with a `<= 400ms` first-visit-only reveal gated by `sessionStorage` so hero LCP (`<= 2.0s`) is never blocked.

### `[MINOR]` `[brand]` Optimize brand monogram & kit assets

- **Changed:** Generated `docs/brand/logo.webp` (`224x224`, 8.8 KB) and `224x224` WebP variants (`3.1–8.8 KB`) for all four logo variations in `docs/brand/brand-kit-v2/02_logo_variations/`; removed the raw `3.6 MB` `logo.png`; losslessly optimized brand kit PNGs.
- **Why:** Keep initial payload well under the `<= 500 KB` first-load budget while preserving `1024x1024` PNG masters and platform-required PNG/ICO favicons and OG cards.

### `[MINOR]` `[docs]` Organize workspace documentation layout

- **Changed:** Moved specs into `docs/design/`, brand kit/specs into `docs/brand/`, created `docs/adr/` and `docs/engineering-log.md`, and added root `README.md`.
- **Why:** Match the monorepo documentation structure defined in `01-architecture-overview.md` §7 before starting the P1 Astro frontend build.

### `[MAJOR]` `[config]` Scaffold pnpm + Turborepo monorepo & quality gates

- **Changed:** Created root `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `CLAUDE.md`, `eslint.config.mjs` (enforcing `contracts <- ui <- site` import boundaries + `jsx-a11y` + `eslint-plugin-astro`), `.prettierrc`, `packages/config`, and `scripts/check-contrast.mjs`.
- **Why:** Establish strict TypeScript (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) and automated WCAG/lint/build gates before writing application code.

### `[MAJOR]` `[contracts]` Implement single-source Zod schemas (`@folio/contracts`)

- **Changed:** Added `common.ts` (`Locale`, `LocalizedText`, `MediaRef` with reserved empty slot support `src: null`), `collections.ts`, `blocks.ts` (all 12 closed-vocabulary blocks + `Layer` + `Page`), `theme.ts`, `snapshot.ts`, and unit tests (`snapshot.test.ts`).
- **Why:** Single source of truth for P1 seed validation, UI block props, and future P2/P3 API + admin forms.

### `[MAJOR]` `[ui]` Build Editorial Engineering design tokens, primitives & 12 blocks (`@folio/ui`)

- **Changed:** Implemented `tokens.css` (Warm Obsidian `#151311`, Warm Paper `#FFF8F4`, `#F26411` / `#9F3D00`, `#34D399`, Playfair/Poppins/Spline Sans Mono), `editorial.css`, `MediaImage` (with reserved dashed grid slots for missing images), `MediaCard`, `LayerStack`, `SectionShell`, all 12 pure blocks, `BlockRenderer`, and Vitest component tests (`ui.test.tsx`).
- **Why:** Pure presentational React components shared cleanly across the static Astro site and future admin preview.

### `[MAJOR]` `[seed]` Create bilingual EN/FR starter dataset (`seed/portfolio.json`)

- **Changed:** Populated `seed/portfolio.json` from `info_from_you.md` (identity, `@techwithprincewill`, social links, PHP/TS/Python/C++/R/SQL/Django/FastAPI/React/React Native/Astro stack) with reserved `src: null` image slots and starter EN/FR entries.
- **Why:** Enables immediate end-to-end static build while leaving clean geometry-locked slots for photos and project screenshots later.

### `[MAJOR]` `[site]` Build bilingual Astro 5 public site (`@folio/site`)

- **Changed:** Added `apps/site` with self-hosted `@fontsource` fonts, `BaseLayout.astro` (theme toggle, EN/FR switcher, `<= 400ms` first-visit-only unveil overlay, JSON-LD `Person`, `hreflang`), `/`, `/404`, `/[locale]/` (`en` and `fr`), `/projects`, `/projects/[slug]`, `/videos`, `/certifications`, `/experience`, `/events`, `/stack`, `/about`, `/contact` (`ContactIsland.tsx`), and `/engineering`.
- **Why:** Ship the P1 static frontend first on zero-JS-by-default Astro before wiring AWS backend infrastructure.

### `[MINOR]` `[docs]` Add local browser testing instructions (`test_local.txt`)

- **Changed:** Created `test_local.txt` at repository root covering dev server startup, all EN/FR routes, static preview, and `verify` gates.
- **Why:** Provide quick step-by-step instructions to inspect the portfolio in a browser locally.

### `[MINOR]` `[site]` Set landing reveal to 2s reload loader

- **Changed:** Switched unveil overlay to a 2s thin-bar fill (no percentage) on every app load/reload with 220ms exit in `apps/site/src/layouts/BaseLayout.astro`; removed sessionStorage first-visit gate. Updated brand motion specs to match.
- **Why:** Personal request for a consistent branded 2s loading feel while keeping existing Editorial Engineering pattern (no numeric counter).

### `[MAJOR]` `[seed]` Add WhatsApp contact channel (admin-editable seed)

- **Changed:** Added WhatsApp social/contact entry (`https://wa.me/237670858875`, +237 670 858 875) in `seed/portfolio.json`; kept profile WhatsApp/resume fields as data-driven slots.
- **Why:** Support contact-form + WhatsApp requirement while keeping content dynamic for future admin edits.

### `[MAJOR]` `[docs]` Add ADR-001..ADR-014 baseline

- **Changed:** Created `docs/adr/ADR-001` through `ADR-014` covering stack, boundaries, snapshot publish, Astro static site, admin/API choices, Aurora/Cognito, media, CDK/OIDC, observability, and AWS-first delivery.
- **Why:** Establish P0 decision record required by design/engineering standards before further implementation.

### `[MAJOR]` `[config]` Add CI verify workflow

- **Changed:** Added `.github/workflows/ci.yml` to run `pnpm verify` on push/PR (Node 24, pnpm, frozen lockfile).
- **Why:** Enforce P0 quality gates in CI (format/lint/typecheck/test/contrast/build).

### `[MAJOR]` `[infra]` Add AWS CDK P0 skeleton (no deploy)

- **Changed:** Added `infra/` CDK TS skeleton (`FolioSite-<stage>` S3+CloudFront OAC, `FolioCiOidc` GitHub OIDC role) and infra README; no AWS resources created.
- **Why:** Start P0 walking-skeleton infrastructure with least-privilege/OIDC/no-public-bucket defaults; deploy requires explicit approval.

### `[MAJOR]` `[infra]` Add staging deploy workflow skeleton (OIDC)

- **Changed:** Added `.github/workflows/deploy-site-staging.yml` (manual dispatch, OIDC role assumption, `cdk diff`/deploy staging steps guarded).
- **Why:** Prepare real staging pipeline without long-lived AWS keys; production remains pipeline-gated.

### `[MAJOR]` `[docs]` Add P0-P3 runbooks

- **Changed:** Added runbooks for publish failure, rollback, DB resume issues, GitHub token rotation, restore, rebuild from scratch, and admin session/MFA revocation.
- **Why:** Meet operational readiness baseline from infrastructure design.
