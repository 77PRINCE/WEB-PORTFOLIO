# 07 · Branding and Design System

Everything here aligns with the canonical **Editorial Engineering System** palette and typography in `docs/design/color-palette.md`. Brand choices are taste; the contrast numbers are measured.

## 1. Foundations (to confirm)

| Item | Proposal / placeholder |
|---|---|
| Name | {{DISPLAY_NAME}} · channel: "Tech with Princewill" |
| Positioning | "I {{build/teach}} {{what}} for {{audience}} so that {{outcome}}." |
| Audiences (ranked) | {{recruiters, collaborators/clients, learners from YouTube}}: reorder to match your goal |
| Personality | Precise · curious · generous (you teach) · builder |
| Voice | First person, plain words, concrete numbers, short sentences; no buzzword stacks; the same term for the same thing everywhere |
| One brand everywhere | Same display name, handle pattern, avatar, one-line bio and palette on site, YouTube, TikTok, Instagram, GitHub, LinkedIn |
| Logo | Start with a **wordmark + monogram** set in the display font; a custom mark can come later and slots into one token (`logo`) |

## 2. Canonical palette (from `docs/design/color-palette.md`)

Dark mode (**Warm Obsidian**, `#151311`) is the default initial direction; a matching light mode (**Warm Paper**, `#FFF8F4`) is defined alongside it. Full Material-style container tokens live in `docs/design/color-palette.md`.

| Role | Dark (`Warm Obsidian`) | Light (`Warm Paper`) | Notes |
|---|---|---|---|
| `bg` / `surface` | `#151311` | `#FFF8F4` | Primary page canvas |
| `surface-container` | `#211F1D` | `#F3EDE9` | Cards and surface panels |
| `surface-container-high` (`raised`) | `#2C2927` | `#EDE7E3` | Elevated interactive containers |
| `border` (`outline-variant`) | `#594137` | `#E1BFB2` | Crisp 1px card outlines and dividers |
| `fg` (`on-surface`) | `#E8E1DD` | `#1D1B19` | Headings and primary body copy |
| `on-surface-variant` | `#E1BFB2` | `#594137` | Descriptions, excerpts, subtitles |
| `muted` (`outline`) | `#A98A7E` | `#8D7165` | Timestamps, reading time, metadata |
| `accent` / `primary-container` | `#F26411` | `#C74E00` | Burnt Amber-Orange signature accent, CTAs, focus rings |
| `primary` | `#FFB596` | `#9F3D00` | High-emphasis text/link primary |
| `on-primary` | `#581E00` | `#FFFFFF` | Text on `primary` |
| `on-primary-container` | `#1D1B19` | `#FFFFFF` | Text on `primary-container` |
| `signal` | `#34D399` | `#34D399` | Mint engineering cue (live availability, telemetry, verified badges; `on-signal: #002114`) |
| `error` | `#FFB4AB` | `#BA1A1A` | Error states (`on-error`: `#690005` dark / `#FFFFFF` light) |
| `warn` | `#B45309` | `#B45309` | Warning states (`on-warning: #FFFFFF`) |
| `success` | `#16A34A` | `#16A34A` | Success states (`on-success: #272727`) |

**Measured contrast ratios (WCAG 2.x; AA needs ≥ 4.5:1 for normal text, ≥ 3:1 for large text/UI)**

| Mode | fg / bg | variant / bg | outline / bg | primary / bg | accent / bg | on-accent / accent | signal / bg |
|---|---|---|---|---|---|---|---|
| Dark (`#151311`) | 14.34 | 10.85 | 5.85 | — | 5.83 | 5.40 (`#1D1B19`) | 9.64 |
| Light (`#FFF8F4`) | 16.34 | 8.94 | 4.27* | 6.36 | 4.42* (`#C74E00`) | 4.65 (`#FFFFFF`) | — |

*\*Note:* In light mode, `#8D7165` (`outline`, 4.27:1) and `#C74E00` (`primary-container`, 4.42:1) on `#FFF8F4` pass 3:1 large text/UI only — use `#594137` (`on-surface-variant`, 8.94:1) for small light-mode body/metadata text and `#9F3D00` (`primary`, 6.36:1) for small text links so AA (4.5:1) passes everywhere.

Usage rules: `accent` (`#F26411`) marks interactive/active elements, italic hero emphasis, and focus rings; `signal` (`#34D399`) is reserved for live availability indicators, active system states, and verified credentials; accent covers roughly 10% of any screen. Social-platform logos are always monochrome (`currentColor`) so third-party brand colors never fight your palette.

## 3. Token architecture (stored as data, compiled to CSS)

Three layers: **primitive** (raw values) → **semantic** (`--c-bg`, `--c-fg`, `--c-accent`…) → **component** (`--card-radius`). Components only read semantic and component tokens.

```json
{
  "color": { "bg": "#151311", "fg": "#E8E1DD", "accent": "#F26411", "accentFg": "#1D1B19", "signal": "#34D399" },
  "font":  { "display": "Playfair", "body": "Poppins", "mono": "Spline Sans Mono" },
  "radius": "md",
  "motion": "subtle"
}
```

Compiled output: `:root[data-theme="dark"] { --c-bg: #151311; … }`. Dark mode (`#151311`) is the default initial direction; light mode (`#FFF8F4`) is available via user toggle and `prefers-color-scheme`.

**Editable in the admin theme editor:** colors (each save runs the contrast check), font pair from an allowlist, radius step, motion level (`none | subtle | expressive`).
**Locked (changed only in code):** spacing scale, type-scale ratios, breakpoints, component structure. This is what keeps the design consistent.

## 4. Typography

| Role | Starting choice (free, OFL) | Notes |
|---|---|---|
| Display | Playfair (Didone Serif, 600) | Headings, hero, italic brand accent |
| Body | Poppins (Geometric Sans) | Long text, navigation, UI |
| Mono | Spline Sans Mono | Code, tags, labels, metadata |

Self-host variable WOFF2, subset to the characters you need, ≤ 100 KB in total. Body measure ≤ 65 characters.

Fluid scale (starting values, tune visually):

| Step | Size |
|---|---|
| −1 | `clamp(0.83rem, 0.81rem + 0.1vw, 0.9rem)` |
| 0 | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)` |
| 1 | `clamp(1.2rem, 1.1rem + 0.5vw, 1.45rem)` |
| 2 | `clamp(1.44rem, 1.25rem + 0.95vw, 1.95rem)` |
| 3 | `clamp(1.73rem, 1.4rem + 1.65vw, 2.6rem)` |
| 4 | `clamp(2.07rem, 1.5rem + 2.85vw, 3.5rem)` |
| 5 | `clamp(2.49rem, 1.5rem + 4.9vw, 4.75rem)` |

## 5. Spacing, shape, motion

- **Spacing:** 4 px base; steps 4·8·12·16·24·32·48·64·96·128.
- **Radius:** `sm 6` · `md 12` · `lg 20` · `pill`. One step is chosen globally.
- **Elevation:** three levels, mostly borders and tone changes (cheap to render).
- **Motion:** durations 120 / 200 / 320 ms; ease-out for enters, ease-in for exits; **everything off under `prefers-reduced-motion`**; transform and opacity only (no layout-shifting animation).

## 6. The card pattern

`MediaCard` anatomy (all content types share it): media → eyebrow → title → summary → meta row → link row.

| Card | Media ratio / fit | Eyebrow | Link row |
|---|---|---|---|
| Project | 16:9 cover | year · role | Live · Source · Video |
| Video | 16:9 thumbnail (play badge overlay) | date · duration | Watch on YouTube |
| **Certificate** | **4:3, `contain`, on a `raised` background so nothing is cropped; larger than other cards** | issuer · issue date | View credential · LinkedIn |
| Event | 16:9 | date · place/online | Event page |
| Post | 16:9 | platform · date | Read on LinkedIn |
| Achievement | 16:9 or none | year · category | Details |

## 7. Icons

- **UI icons:** Lucide (one stroke width, one size scale).
- **Brand logos:** Simple Icons for YouTube, TikTok, Instagram, GitHub, Stack Overflow, LeetCode, Kaggle, LinkedIn, rendered as inline SVG in `currentColor`. At P1, a build check confirms all eight exist and falls back to a text label if one is missing.

## 8. Imagery specification

| Asset | Ratio | Minimum size | Max upload | Notes |
|---|---|---|---|---|
| Project cover / video thumbnail / event cover | 16:9 | 1280 × 720 | 8 MB | Keep key content in the central 80% |
| Certificate | 4:3 (any ratio accepted, shown `contain`) | 1200 × 900 | 8 MB | Blur out any ID number you don't want public |
| Avatar | 1:1 | 800 × 800 | 5 MB | |
| Logo (sponsor, tech) | any | SVG preferred; PNG ≥ 400 px wide, transparent | 2 MB | |
| Open Graph image | 1.91:1 | 1200 × 630 | generated at build | |

Alt text is mandatory for every non-decorative image. Describe what matters, not "image of …".

## 9. External brand kit checklist

- YouTube channel banner 2560 × 1440 with the important content inside the central safe area (1546 × 423); consistent avatar across platforms.
- Same handle pattern where available (e.g., `@{{handle}}`) and one shared bio line that ends with your site URL.
- Link-in-bio points to the site's home, or to a custom page you create in the admin (e.g., `/links`); every platform links back.

## 10. Accessibility rules baked into the brand

Text and UI pairs meet AA (checked in CI and in the theme editor); color is never the only signal; focus rings use `accent` (`#F26411` in dark mode, `#9F3D00` in light mode so AA ≥ 4.5:1 holds in both modes); motion respects user preference; minimum tap target 44 px.
