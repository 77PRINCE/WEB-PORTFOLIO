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
