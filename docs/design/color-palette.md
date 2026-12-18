---
name: "Tech with Princewill — Editorial Engineering System"
description: "A warm-obsidian, editorial-precision design system for Tech with Princewill, balancing Didone serif authority with geometric sans clarity and burnt-orange accents."
---

## Overview

**Tech with Princewill** is a personal technology publication, engineering portfolio, and digital identity platform built for a Computer Engineering student and software developer focused on software engineering, backend development, data science, and intelligent systems.

### Reference Analysis & Design Philosophy

Derived from the uploaded reference UI (`have-a-project-in-mind_-let-s-create-it-55c234.jpg`), the system preserves the reference's **warm obsidian ground**, **burnt-orange focal accent**, **high-contrast editorial serif + geometric sans pairing**, and **pill-framed navigation**, while refining them into a scalable, CMS-ready publication architecture:

1. **Engineering precision**: Every spacing value, radius, and type size snaps to an 8px grid and a 1.25 modular scale. No arbitrary pixel values or decorative clutter.
2. **Modular consistency**: Cards, badges, buttons, and section headers share unified border treatments, tonal elevation, and interactive states across desktop, tablet, and mobile.
3. **Content-first & CMS-ready**: Every dynamic section (projects, stack, engineering notes, certifications, events, social links) is structured as a resilient template that handles optional fields, missing thumbnails, and variable copy lengths without layout breakage.
4. **Performance-conscious restraint**: Zero heavy blurs, zero floating decorative blobs, zero fake proficiency bars or fabricated metrics.
5. **Dual-theme readiness**: Dark mode (`#151311` warm obsidian) is the default initial direction matching the reference; a complete light mode (`#FFF8F4` warm paper) is defined with matching contrast ratios.

## Colors

The palette pairs **Warm Obsidian** (`#151311`) and **Warm Paper** (`#FFF8F4`) grounds with a **Burnt Amber-Orange** (`#F26411` / `#9F3D00`) primary accent.

### Color Role Mapping & Intended Use

- **Primary** (`dark: #FFB596` / `light: #9F3D00`) & **Primary Container** (`dark: #F26411` / `light: #C74E00`): High-emphasis CTAs, active navigation indicators, and brand highlights.
- **Secondary** (`dark: #FFB596` / `light: #944A26`) & **Secondary Container** (`dark: #763310` / `light: #FE9E73`): Secondary interactive controls, category pills, and subtle warm accents.
- **Accent** (`#F26411`): Mode-agnostic brand signature used for italic hero emphasis, primary highlights, and active focus rings.
- **Signal** (`#34D399` / `on-signal: #002114` / `signal-container: #003825` / `on-signal-container: #BEFFDC`): Mint engineering accent added to the dark palette for live availability indicators, active telemetry/system states, and verified credentials.
- **Background & Surface** (`dark: #151311` / `light: #FFF8F4`): Primary page canvas.
- **Elevated Surface (`surface-container` / `surface-container-high`)**: Cards (`#211F1D` dark / `#F3EDE9` light) and elevated interactive containers (`#2C2927` dark / `#EDE7E3` light).
- **Primary Text (`on-surface`)**: `#E8E1DD` (dark) / `#1D1B19` (light) for headings and body copy.
- **Secondary Text (`on-surface-variant`)**: `#E1BFB2` (dark) / `#594137` (light) for descriptions, excerpts, and subtitles.
- **Muted Text (`outline`)**: `#A98A7E` (dark) / `#8D7165` (light) for timestamps, reading time, and metadata.
- **Borders (`outline-variant`)**: `#594137` (dark) / `#E1BFB2` (light) for crisp 1px card outlines and section dividers.
- **Semantic Status Colors**: `success` (`#16A34A`), `warning` (`#D97706`), `error` (`#BA1A1A` light / `#FFB4AB` dark), and `info` (`#0284C7`) are reserved strictly for system states, availability badges, and verification statuses.

```yaml
colors:
  accent: "#F26411"
  signal: "#34D399"
  on-signal: "#002114"
  signal-container: "#003825"
  on-signal-container: "#BEFFDC"
  success: "#16A34A"
  on-success: "#272727"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  info: "#0369A1"
  on-info: "#FFFFFF"
  light:
    primary: "#9F3D00"
    on-primary: "#FFFFFF"
    primary-container: "#C74E00"
    on-primary-container: "#FFFFFF"
    secondary: "#944A26"
    on-secondary: "#FFFFFF"
    secondary-container: "#FE9E73"
    on-secondary-container: "#401400"
    tertiary: "#005CAD"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#0075D8"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F4"
    on-background: "#1D1B19"
    surface: "#FFF8F4"
    surface-dim: "#DFD9D5"
    surface-bright: "#FFF8F4"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F9F2EE"
    surface-container: "#F3EDE9"
    surface-container-high: "#EDE7E3"
    surface-container-highest: "#E8E1DD"
    on-surface: "#1D1B19"
    surface-variant: "#FFDBCD"
    on-surface-variant: "#594137"
    outline: "#8D7165"
    outline-variant: "#E1BFB2"
    inverse-surface: "#33302D"
    inverse-on-surface: "#F6EFEB"
    inverse-primary: "#FFB596"
  dark:
    primary: "#FFB596"
    on-primary: "#581E00"
    primary-container: "#F26411"
    on-primary-container: "#1D1B19"
    secondary: "#FFB596"
    on-secondary: "#581E00"
    secondary-container: "#763310"
    on-secondary-container: "#FFDBCD"
    tertiary: "#A6C8FF"
    on-tertiary: "#003060"
    tertiary-container: "#2D91FF"
    on-tertiary-container: "#001C3B"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#151311"
    on-background: "#E8E1DD"
    surface: "#151311"
    surface-dim: "#151311"
    surface-bright: "#3C3936"
    surface-container-lowest: "#100E0C"
    surface-container-low: "#1D1B19"
    surface-container: "#211F1D"
    surface-container-high: "#2C2927"
    surface-container-highest: "#373432"
    on-surface: "#E8E1DD"
    surface-variant: "#594137"
    on-surface-variant: "#E1BFB2"
    outline: "#A98A7E"
    outline-variant: "#594137"
    inverse-surface: "#E8E1DD"
    inverse-on-surface: "#33302D"
    inverse-primary: "#A33E00"
```

## Typography

A three-family editorial-engineering system:
- **Playfair** (Didone Serif): Display and major section headlines, carrying editorial authority and italic emphasis (`Engineering *intelligence.*`).
- **Poppins** (Geometric Sans): Navigation, UI labels, body copy, and card descriptions for crisp legibility at all sizes.
- **Spline Sans Mono** (Monospace): Technical stack tags, dates, reading times, status indicators, and metadata.

All levels larger than `32px` include `-mobile` counterparts for responsive scaling.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The layout uses a **12-column Fluid-to-Fixed Grid** on desktop (`max-width: 1280px`, `32px` outer padding, `24px` column gutters) and a **4-column Fluid Grid** on mobile (`390px`, `16px` outer padding, `16px` gutters). Breakpoints follow Tailwind's responsive system (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`).

- **Aspect Ratios**: `16:9` for project & article thumbnails, `4:3` for certificate previews, `1:1` or `3:4` for profile portrait.
- **Icon Sizing**: `16px` (`text-[16px]`) inside compact badges/buttons, `20px` (`text-[20px]`) in navigation and cards, `24px` (`text-[24px]`) in feature headers.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-sm: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`background` `#151311` -> `surface-container-low` `#1D1B19` -> `surface-container` `#211F1D` -> `surface-container-high` `#2C2927`) paired with **1px low-contrast borders** (`outline-variant`). Drop shadows and glassmorphism blurs are intentionally avoided to preserve crisp engineering legibility and fast rendering.

## Shapes

A disciplined radius scale balances pill-shaped interactive controls (buttons, navigation pills, badges) with structured architectural cards:
- `full` (`9999px`): Primary/secondary/ghost buttons, navigation bar pill, status and technology badges.
- `lg` (`16px`): Project, article, certification, and event cards.
- `md` (`12px`): Embedded media thumbnails inside padded cards (`outer 16px - padding`).
- `sm` (`4px`): Inline code/tag accents.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained, purposeful, and honours `prefers-reduced-motion`. Only `transform`, `opacity`, and `color`/`border-color` are animated. Interactive hover/focus transitions land in `100ms`; drawer and panel reveals take `250ms`.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Clear, technically grounded, curious, and direct. Never boastful or buzzword-heavy.
- **Capitalisation**: Sentence case for headings, buttons, and navigation; uppercase tracked monospace (`mono-sm`) only for micro-eyebrows and status metadata.
- **Button labels**: Action-oriented verb phrases (`Explore Projects`, `Read Note`, `Verify Credential`, `View Source`).
- **Empty, loading, and error states**: Concise, actionable copy explaining what is missing and offering a direct next step (e.g., `"No projects match this filter. Reset filters"`).
- **Formatting**: ISO-style or `MMM YYYY` dates (`Dec 2026`), `tabular-nums` on all numeric metadata and reading times (`6 min read`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
