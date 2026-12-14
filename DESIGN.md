---
name: Norbert Gwiazda Portfolio
description: Clean daylight developer bento portfolio with zero client-side JavaScript.
colors:
  cobalt-action: "#1d4ed8"
  cobalt-deep: "#1e3a8a"
  cobalt-wash: "#eff6ff"
  cobalt-border: "#bfdbfe"
  canvas-light: "#f8f9fb"
  surface-white: "#ffffff"
  surface-subtle: "#f3f5f8"
  surface-hover: "#f9fafb"
  border-hairline: "#e5e7eb"
  border-subtle: "#eef0f3"
  border-strong: "#d1d5db"
  ink-slate: "#111827"
  ink-secondary: "#4b5563"
  ink-muted: "#57606f"
  emerald-live: "#10b981"
  amber-star: "#d97706"
  math-tray-start: "#f3f4f6"
  math-tray-end: "#e9edf3"
  math-paper-rule: "#eceef2"
  math-ink: "#1f2937"
  math-qed: "#374151"
  book-cover-default: "#1e3a5f"
typography:
  display:
    fontFamily: "Geist Variable, system-ui, -apple-system, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist Variable, system-ui, -apple-system, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist Variable, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist Variable, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  body-compact:
    fontFamily: "Geist Variable, system-ui, -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
  micro:
    fontFamily: "Geist Variable, system-ui, -apple-system, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.3
  math:
    fontFamily: "STIX Two Text, Georgia, serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.48
rounded:
  xs: "4px"
  sm: "6px"
  inner: "8px"
  card: "12px"
  pill: "999px"
spacing:
  grid: "16px"
  header: "58px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-action}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.inner}"
    padding: "9px 16px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
  button-secondary:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.inner}"
    padding: "8px 14px"
  bento-card:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.card}"
    padding: "16px 20px"
  mbti-pill:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

## Overview

**Creative North Star:** "The Daylight Engineering Index"

This design system delivers a calm, high-signal daylight developer bento (*The Usual*) built for
instant scanning by both technical recruiters and fellow software engineers. Rather than padding
pages with dark-mode clichés or scrolling marketing heroes, every engineering artifact—GitHub
repositories, a Typst-compiled mathematics solutions PDF, active `/now` pursuits, live Letterboxd
watches, Goodreads books, and the `INTP-T` identity link—lives inside crisp white plates bounded by
hairline borders on an airy off-white canvas.

The homepage compresses the essential minimum into one desktop viewport (`min-height: 100dvh` with
safe text-zoom scroll fallback), while dedicated subpages (`/projects`, `/math`, `/now`, `/logs`,
`/about`) open cleanly into breathable reading layouts sharing the same masthead, colophon,
typography, and token language.

**Key Characteristics:**

- High-contrast daylight clarity (`color-scheme: light`) with pure white bento plates over a
  cool-light canvas (`#f8f9fb`).
- Disciplined engineering cobalt accent (`#1d4ed8` / `#1e3a8a`, 6.70:1 contrast on white) reserved
  strictly for primary actions and interactive links.
- Three self-hosted font voices: `Geist Variable` for interface clarity, `JetBrains Mono Variable`
  for tabular metadata and filenames, and `STIX Two Text` (`latin` WOFF2 subset) scoped exclusively
  to the Typst mathematics proof preview.
- Zero client-side JavaScript and zero nested card chrome; dense multi-item areas use hairline
  ruled matrices (`1px` separators).

## Colors

Restrained daylight neutral surfaces paired with one authoritative engineering cobalt accent and
two quiet semantic signals.

### Primary

- **Cobalt Action** (`#1d4ed8`): Primary CTA buttons (`Download Solutions PDF`, `Contact`), active
  navigation underlines, and interactive links (6.70:1 on white).
- **Cobalt Deep** (`#1e3a8a`): Hover state for primary buttons and active link emphasis (10.37:1 on
  white).
- **Cobalt Wash** (`#eff6ff`) & **Cobalt Border** (`#bfdbfe`): Subtle interactive hover surfaces on
  repository matrix cells, pills, and contact rows.

### Neutral

- **Canvas Light** (`#f8f9fb`): Global page background providing gentle separation behind white
  plates.
- **Surface White** (`#ffffff`): Primary bento cards, top masthead, and miniature Typst paper sheet.
- **Surface Subtle** (`#f3f5f8`) & **Surface Hover** (`#f9fafb`): Pill chips, monogram badge, and
  subtle recessed UI surfaces.
- **Border Hairline** (`#e5e7eb`), **Border Subtle** (`#eef0f3`), & **Border Strong** (`#d1d5db`):
  Card outlines, table dividers, and hover border elevation.
- **Ink Slate** (`#111827`), **Ink Secondary** (`#4b5563`), **Ink Muted** (`#57606f`): Three-step
  WCAG AA+ text hierarchy (≥5.8:1 even on subtle surfaces).

### Semantic Signals

- **Emerald Live** (`#10b981`): Reserved exclusively for the active status indicator dot in the
  masthead and `/now` header.
- **Amber Star** (`#d97706`): Reserved for GitHub star icons and Goodreads/Letterboxd star ratings.

**The Single Accent Rule.** Reserve Cobalt Action (`#1d4ed8`) strictly for clickable links, primary
buttons, and active navigation states; never decorate static headings or passive dividers with blue.

## Typography

**Display & Body Font:** `Geist Variable` (self-hosted via `@fontsource-variable/geist`) with clean
system sans fallback for crisp geometric legibility across a strict 7-step `--text-*` ramp.
**Monospace Font:** `JetBrains Mono Variable` for domains, release tags, dates, and PDF filenames
with `font-variant-numeric: tabular-nums`.
**Math Specimen Font:** `STIX Two Text` (`latin` WOFF2 only) scoped strictly to `MathPreview.astro`
for the miniature Typst mathematical proof preview.

### Hierarchy

- **Display (`--text-xl`)** (`700`, `2rem`, `1.15`, `-0.025em`): Primary route titles on subpages.
- **Headline (`--text-lg`)** (`700`, `1.375rem`, `1.2`, `-0.025em`): Identity card primary role
  heading on the homepage and release monograph title.
- **Title (`--text-md`)** (`600`, `1rem`, `1.3`, `-0.015em`): Bento plate titles and subpage section
  headings.
- **Body (`--text-base`)** (`400`, `0.875rem`, `1.5`–`1.7`, `72ch` max prose measure): Bios,
  buttons, tables, and Markdown notes.
- **Compact (`--text-sm`)** (`400`, `0.8125rem`, `1.4`): Dense bento repository summaries, `/now`
  bullets, and compact links.
- **Meta/Mono (`--text-xs` / `--text-2xs`)** (`400`, `0.75rem` / `0.6875rem`, `1.3`–`1.4`):
  Filenames, timestamps, stack strips, and specimen running head.

## Layout

- **Homepage (`/`):** 12-column, 2-row CSS Grid inside a `1320px` max-width container (`16px` grid
  gap). At `min-width: 1080px` and `min-height: 740px`, the layout fits cleanly in `100dvh` with a
  slim single-line `<footer>` colophon while keeping `overflow-y: auto` for safe text-zoom access.
  Below those thresholds, the grid releases cleanly into 6-column and single-column stacks.
- **Subpages:** Centered `960px` container with `40px 24px 72px` padding, full-width header divider,
  and `72ch` prose column constraint.
- **Masthead:** Sticky `58px` top bar anchored across every route with `1px` bottom hairline rule
  and `≥40px` (`44px` mobile) interactive touch targets.

## Elevation & Depth

Subtle structural hairline framing takes priority over heavy shadows.

**Shadow Vocabulary:**

- **Card Rest** (`0 1px 2px rgba(17, 24, 39, 0.04)`): Applied to `.bento-card` containers for quiet
  lift off the `#f8f9fb` canvas.
- **Paper Specimen** (`0 2px 6px rgba(17, 24, 39, 0.05)`): Applied to the miniature Typst proof
  sheet inside `MathPreview.astro`.
- **Card Hover** (`0 4px 12px rgba(17, 24, 39, 0.06)`): Applied on interactive subpage book and film
  cards alongside stronger border contrast.

## Shapes

- **Cards (`--radius-card: 12px`):** Consistent outer geometry across all bento plates and subpage
  panels.
- **Inner Controls & Insets (`--radius-inner: 8px`):** Buttons, repository matrix wrapper, and
  Typst proof tray.
- **Small Insets (`--radius-sm: 6px` / `--radius-xs: 4px`):** Miniature Typst sheet corners, media
  hover frames, book/film covers, focus outlines, and inline code badges.
- **Pills & Avatars (`--radius-pill: 999px`):** `INTP-T` badge, release version tag, status dots,
  and `NG` monogram.

## Components

- **Masthead:** Persistent top navigation bar pairing brand identity + live dot, centered active-bar
  route links, and `40px` (`44px` mobile) external GitHub/LinkedIn icon buttons beside `Contact`.
- **Colophon:** Consistent `<footer>` landmark across every route (compact single-line mode on `/`,
  standard padding on subpages, `44px` mobile tap links).
- **Bento Card:** Pure white `12px`-radius plate with `1px solid #e5e7eb` border; never contains
  nested rounded cards.
- **Repository Matrix:** Hairline-divided 2x2 CSS Grid (`1px` gap over `#e5e7eb` frame) inside the
  GitHub plate, shifting cell background to `#eff6ff` on hover.
- **Typst Math Preview (`MathPreview`):** Miniature white proof sheet recessed in a token-driven
  gray tray, typeset in scoped `STIX Two Text` directly above the cobalt `Download Solutions PDF`
  CTA.
- **Primary & Secondary Buttons:** Clean `8px`-radius rectangular buttons (`min-height: 38px`
  desktop, `44px` mobile) with crisp `2px` `#1d4ed8` `:focus-visible` outlines.
- **Star Rating (`StarRating`):** Authored inline SVG full, half, and empty stars in `#d97706` and
  `#d1d5db` with `role="img"` and full `aria-label` readout.

## Do's and Don'ts

### Do

- **Do** use only the documented `--text-*`, `--radius-*`, and color tokens from `tokens.css`.
- **Do** keep the desktop homepage (`/`) fitting one viewport at 100% zoom while allowing safe
  `overflow-y: auto` fallback under browser text zoom.
- **Do** use hairline ruled matrices (`1px` dividers) instead of nested rounded cards inside bento
  plates.
- **Do** render all icons as consistent authored SVGs (`Icon.astro`) rather than raw Unicode emoji.
- **Do** preserve graceful fallback JSON snapshots so `bun run build` never breaks offline.

### Don't

- **Don't** add eyebrow/kicker labels above card or page headings.
- **Don't** hardcode hex colors or ad-hoc font sizes inside component `<style>` blocks.
- **Don't** introduce client-side JavaScript for static data that can sync at build time.
- **Don't** kill color feedback globally in `prefers-reduced-motion`; target movement only.
