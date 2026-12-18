# 02 · Front-End Design

Two applications, one shared UI package.

| Package | Role |
|---|---|
| `apps/site` | Public site. Astro, static output, React islands only where needed |
| `apps/admin` | Private editor. Vite + React single-page app |
| `packages/ui` | Tokens, primitives, **blocks**, layers, `BlockRenderer`. Presentational React only |
| `packages/contracts` | Zod schemas shared with the API |

## 1. Public site

### 1.1 Framework choice

| | Astro (recommended) | Next.js 16 static export | Next.js 16 on OpenNext/SST |
|---|---|---|---|
| Default JS shipped | None; islands opt in | React runtime on every page | React runtime |
| Fits "lightweight" | Best | Good | Heavier |
| Instant publish (ISR) | No (rebuild, minutes) | No | Yes |
| Runtime infrastructure | S3 + CloudFront only | Same | Lambda, S3, queues, cache table |
| Résumé keyword | Growing | Strong | Strong |

Recommendation: **Astro**, because every page is static and the budget is strict. The content model does not change if you later switch the renderer, since the site only reads the snapshot. Tell me if you prefer Next.js (see `info_from_you.md`).

### 1.2 Rendering model

1. Build starts with a snapshot id. The loader downloads the snapshot and **validates it with the shared Zod schema. An invalid snapshot fails the build** (the previous site stays live).
2. Each Page becomes a static route. Each `projects/[slug]`, `videos/[slug]`… detail route is generated from its collection.
3. `BlockRenderer` maps `block.type` → registry entry → component. Server-rendered at build; hydration only if the registry entry says so.
4. Output is plain HTML/CSS plus tiny islands, uploaded to S3.

### 1.3 Route map

Every **top-level route is a Page** (editable blocks); every **detail route is a fixed template**. Both support **English (`en`) and French (`fr`)** via Astro i18n routing (`/en/...`, `/fr/...`, with `/` serving or redirecting to default `en`, plus `<link rel="alternate" hreflang="...">` pairs).

| Route | Kind | Notes |
|---|---|---|
| `/`, `/en/`, `/fr/` | Page `home` | Default composition below (per locale) |
| `/{locale}/about`, `/{locale}/projects`, `/{locale}/videos`, `/{locale}/certifications`, `/{locale}/experience`, `/{locale}/events`, `/{locale}/achievements`, `/{locale}/community`, `/{locale}/stack`, `/{locale}/posts`, `/{locale}/contact`, `/{locale}/resume`, `/{locale}/engineering` | Pages | Index pages use a `collection-grid` block pointed at a collection |
| `/{locale}/projects/[slug]`, `/{locale}/videos/[slug]` | Detail templates | `videos` detail optional; may link straight out |
| `/{locale}/{slug}` | Custom page | Reserved-slug list prevents clashes |
| `/404` | Template | |

`/engineering` is a page that explains how this site is built (links to ADRs). It is brand content: it shows the discipline.

Default home composition: `hero` → `collection-grid`(featured projects) → `video-spotlight` + `collection-grid`(latest videos) → `tech-stack` → `collection-grid`(certificates, 3) → `timeline`(short) → `collection-grid`(events + achievements) → `logo-wall`(partners) → `collection-grid`(posts, 3) → `cta` / `contact-form`.

### 1.4 Block system

A block is **a pure function of validated props**. No data fetching inside a block; the page loader resolves collection data before rendering. This is what lets the admin preview use the exact same components.

```ts
// packages/ui/src/blocks/collection-grid/block.ts
import { z } from "zod";
import { defineBlock } from "../define-block";
import { CollectionGrid } from "./CollectionGrid";

export const collectionGrid = defineBlock({
  type: "collection-grid",
  version: 1,                       // bump + write a migration when the schema changes
  label: "Collection grid",
  schema: z.object({
    heading: z.string().min(1).max(80),
    collection: z.enum(["projects", "videos", "certificates", "events",
                        "achievements", "posts", "sponsors"]),
    source: z.enum(["featured", "latest", "all", "manual"]).default("featured"),
    ids: z.array(z.uuid()).max(24).optional(),
    limit: z.number().int().min(1).max(24).default(6),
    columns: z.enum(["2", "3", "4"]).default("3"),
    showViewAll: z.boolean().default(true),
  }),
  hydrate: "none",                  // "none" | "visible" | "idle"
  component: CollectionGrid,
});
```

**Initial block catalogue (12; add one only when three uses justify it)**

| Block | Purpose | Hydration |
|---|---|---|
| `hero` | Name, headline, sub-line, up to 2 CTAs, social icons | none |
| `rich-text` | Markdown body (sanitised) | none |
| `collection-grid` | Cards for any collection (the workhorse) | none (`visible` if filters on) |
| `video-spotlight` | One featured video, large thumbnail, link out | none |
| `timeline` | Experience and education | none |
| `tech-stack` | Grouped icons by category | none |
| `logo-wall` | Sponsors, partners, clients | none |
| `social-links` | Icon row (YouTube, TikTok, Instagram, GitHub, Stack Overflow, LeetCode, Kaggle, LinkedIn) | none |
| `stats` | Up to 4 numbers (fed manually or by integrations) | none |
| `cta` | Heading, text, button | none |
| `contact-form` | Name, email, message + anti-spam token | visible |
| `divider` | Spacing or rule | none |

**Every block is wrapped in `SectionShell`:** `anchor`, `width` (narrow · normal · wide · full), `spacing` (none · sm · md · lg), `tone` (default · raised · inverted · brand), `visible`, and `layers`.

### 1.5 Layers (the "add to a layer, position it, no code" idea)

A layer is decoration attached to a section (or page). The editor chooses from a **closed vocabulary**, so no combination can break layout or the performance budget.

| Field | Allowed values |
|---|---|
| `kind` | gradient · glow · grid · dots · noise · shape · image |
| `x`, `y` | 0 to 100 (%), step 1 |
| `size` | xs · sm · md · lg · xl · cover |
| `color` | token reference (never a raw hex) |
| `opacity` | 0 to 100, step 5 |
| `blend` | normal · screen · multiply · overlay |
| `blur` | none · sm · md · lg |
| `depth` | behind · above (above is non-interactive) |
| `motion` | none · float · parallax (off under `prefers-reduced-motion`) |
| `hideOnMobile` | boolean |

Rules: max 6 layers per section; layers are `aria-hidden`, `pointer-events: none`, and rendered as CSS (no JS) except `parallax`; `image` layers must use a processed media variant ≤ a width cap.

### 1.6 Card pattern (your "thumbnail + title + explanation + link" idea)

One `MediaCard` anatomy with variants, so every content type feels consistent:

`[media 16:9] · eyebrow (kind/date) · title · summary (≤ 200 chars) · meta row (tags/year) · link row`

Variants: `project`, `video`, `certificate` (larger 4:3 thumbnail, `contain` fit, caption, credential link), `event`, `post`, `achievement`. A link in the link row carries `kind` (live, repo, video, store, credential, linkedin, other) which selects an icon and `rel` attributes.

### 1.7 Performance and delivery rules

- Zero JS by default; every hydrated island is justified in the block registry.
- Fonts: self-hosted variable WOFF2, subsetted, max 2 families + mono, `font-display: swap` with metric-matched fallback. Budget ≤ 100 KB fonts total.
- Images: pre-generated AVIF/WebP variants with `srcset`/`sizes`, explicit `width`/`height`, lazy loading below the fold, **LCP image `fetchpriority="high"`**, blur placeholder. Never hotlink third-party images.
- CSS: tokens as CSS variables; critical CSS inlined; no CSS-in-JS runtime.
- No third-party scripts before first interaction. Analytics (if any) is privacy-first and deferred.
- Videos are thumbnail + link. No iframes on first paint.
- Prefetch on hover/viewport for internal links; View Transitions as progressive enhancement.

### 1.8 SEO, sharing and accessibility

- Per-page `title`, `description`, canonical, `sitemap.xml`, `robots.txt`, JSON-LD `Person` (+ `VideoObject` for videos if detail pages exist).
- Open Graph images generated at build from a template (title + brand), 1200×630.
- WCAG 2.2 AA: landmarks, skip link, visible focus, reduced-motion support, keyboard-operable islands.
- Alt text is **required by schema** unless an image is marked `decorative`.
- Strict CSP via CloudFront response-headers policy (hash-based for any inline script).

### 1.9 Gates in CI

Lighthouse CI (mobile): performance ≥ 90 gate, ≥ 95 target; accessibility ≥ 95; axe has zero violations on the block gallery; bundle-size budget; broken-link check on the built site; token contrast check (see 07).

## 2. Admin SPA

### 2.1 Stack

Vite + React + TypeScript · TanStack Router (typed routes) · TanStack Query (server state) · React Hook Form + Zod resolver · Radix UI primitives (accessible) · `dnd-kit` for reorder and layer positioning. No global client store: server state in Query, form state in RHF, nothing else.

### 2.2 Screens

| Screen | What it does |
|---|---|
| Dashboard | Unpublished-changes badge, last publish, build status, DB awake/asleep |
| Collections (one per type) | List with search/filter, create/edit forms, drag reorder, status toggle, duplicate |
| Pages | Ordered block list: add, duplicate, hide, reorder; props form per block; layers editor |
| Layers editor | Canvas preview with draggable handles; numeric inputs for precision; closed-vocabulary dropdowns |
| Theme | Token pickers, font pair from an allowlist, radius, motion level; **live contrast checker blocks saving a failing theme** |
| Media | Grid, upload (presigned), alt text editing, usage references, safe delete |
| Publish | Change summary since live, validation report, Publish, history, **Rollback** |
| Audit | Who changed what, when |
| Settings | Profile, social links, site metadata |

### 2.3 Schema-driven forms

Forms are **generated from the Zod schema plus field hints**. A field widget map covers the vocabulary:

| Schema | Widget |
|---|---|
| `string` | text / textarea / markdown (with preview) |
| `enum` | select / segmented control |
| `boolean` | switch |
| `number` + range | slider or stepper |
| `url` | URL input with **Autofill** button (calls `/v1/unfurl`) |
| media reference | media picker with alt-text prompt |
| entity reference(s) | searchable multi-select with reorder |
| array of objects | repeatable group (e.g., project links) |
| layer | layers editor |

Adding a new block or collection field means editing its schema; the admin form follows automatically. This is the "templates, not code" promise made concrete.

### 2.4 Behaviours that need care

- **Optimistic locking:** every update sends `If-Match: <version>`; on conflict show a diff and let you choose.
- **Autosave drafts** locally (per form) so a closed tab loses nothing.
- **Database waking state:** if the API returns "resuming", show progress and retry with backoff.
- **Preview:** the admin renders the draft with the same `BlockRenderer` and theme CSS inside an isolated frame, so what you see matches the build.
- **Keyboard and screen-reader support** for every control, including reorder (move up/down buttons beside drag).
- **Auth:** Cognito managed login (authorization code + PKCE); access token in memory only; on reload, a silent redirect reuses the managed-login session. No tokens in `localStorage`. (Validate in a P2 spike.)

## 3. Testing the front end

| Level | Tool | Scope |
|---|---|---|
| Unit | Vitest | Pure helpers, schema migrations, token compiler |
| Component | Testing Library | Every block with valid and edge props |
| Visual | Playwright screenshots | `/__gallery`: every block × every variant × light/dark |
| Accessibility | axe-core in Playwright | Gallery + key pages |
| E2E | Playwright | Admin: create project → publish → site contains it (against staging) |
| Performance | Lighthouse CI | Built site |

## 4. Folder sketch

```
packages/ui/src/
  tokens/        # token schema + compiler (data → CSS variables)
  primitives/    # Button, Link, Icon, Tag, MediaImage …
  blocks/        # one folder per block: block.ts, Component.tsx, Component.test.tsx
  layers/        # layer renderer
  shell/         # SectionShell, BlockRenderer, registry
apps/site/src/   # pages, loaders (snapshot → props), layouts
apps/admin/src/  # routes, features/<collection>, form-generator/, publish/
```
