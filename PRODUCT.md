# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dual primary audience in equal measure:

- **Technical recruiters and engineering teams** arriving from LinkedIn, GitHub, or applications
  who need a fast, credible read on Norbert Gwiazda's engineering profile, projects, and contact
  links without wading through corporate filler.
- **Fellow engineers and technical peers** arriving from GitHub or personal links who appreciate an
  authentic, eclectic snapshot spanning software, mathematics, current studies, books, and film.

## Product Purpose

Personal portfolio and living engineering index for **Norbert Gwiazda** at
`https://gwiazdan.github.io`. The site distills cross-domain work and interests into a compact,
non-scrollable homepage essence (on desktop) inspired by the high-signal overview of a GitHub
profile README with `lowlighter/metrics`, paired with lightweight subpages that lightly expand each
area.

Success means a visitor grasps Norbert's engineering identity and active pursuits within a single
viewport and can click directly into LinkedIn, GitHub projects, Typst-compiled math solution PDFs
(`gwiazdan/math-workspace`), current learning ("Now"), and Goodreads/Letterboxd logs with zero
friction.

## Positioning

Unlike conventional developer portfolios that mimic marketing landing pages or isolate work from
personality, this site functions as an authentic, engineering-first personal preprint. It unifies
generalist software engineering work (including a WUT B.Sc. deep-learning thesis and systems/PDF
tools) with a Typst-compiled mathematics solutions monograph (`Book of Proof` in
`gwiazdan/math-workspace`), live build-synced Letterboxd and Goodreads logs, a living "Now"
status, and an explicit INTP-T reference linked to 16Personalities.

## Operating Context

- Published statically on GitHub Pages via Astro (`output: 'static'`) and Bun.
- English-only copy (`lang="en"`) to stay consistent with GitHub, LinkedIn, and international
  reviewers.
- Hybrid content maintenance: build-time syncing (scheduled GitHub Actions + Astro build fetch) for
  GitHub repositories, `gwiazdan/math-workspace` GitHub Releases, Letterboxd RSS
  (`https://letterboxd.com/gwiazdan/rss/`), and public Goodreads `currently-reading` profile data
  (since Goodreads retired RSS feeds in October 2026), paired with repo-managed Markdown
  (`src/content/now/`, `src/content/math/`) and `src/data/reading.json` (updatable via
  `bun run import:goodreads <export.csv>`).

## Capabilities and Constraints

- Static-first delivery with zero or minimal client-side JavaScript by default; reach for islands
  only when real interactivity requires it.
- Homepage must present the essential minimum across domains without requiring vertical scroll on
  desktop; dedicated subpages (`/projects`, `/math`, `/now`, `/logs`, `/about`) lightly expand each
  section.
- External feed integrations must degrade gracefully to committed fallback snapshots if an upstream
  RSS/API fetch fails during build.
- Must satisfy repository verification gates (`bun run verify`: Biome, `rumdl`, `astro check`, and
  `astro build`).

## Brand Commitments

- **Owner & Role:** Norbert Gwiazda — Software Engineer (broad generalist; intentionally not boxed
  into a single engineering niche). GitHub handle: `gwiazdan`.
- **Standing visual commitment:** Clean daylight developer bento grid (*The Usual* — airy white
  cards on a crisp light canvas, subtle hairline borders, deep slate ink, clean royal-blue primary
  accents, and a crisp Typst math proof preview inside the Math Solutions card).
- **Personal identity:** Explicit mention of **INTP-T** personality type linked to
  `https://www.16personalities.com/profiles/intp-t/m/3k2hbmhmr`.
- **Voice:** Direct, scholarly, non-corporate, understated, and intellectually honest.

## Evidence on Hand

- Existing Astro 7 scaffold (`src/pages/index.astro`, `src/layouts/BaseLayout.astro`,
  `public/favicon.svg` with `NG` monogram).
- Verified GitHub profile `https://github.com/gwiazdan` with public repositories including
  `respiratory-sound-analysis` (B.Sc. Thesis Project @ WUT), `math-workspace` (Typst),
  `pdf-asset-extractor`, `polish-election-calculator`, `odas-project`, and `3d-camera`.
- Verified GitHub Release in `gwiazdan/math-workspace`: `final-edition` — *Book of Proof by Richard
  Hammack Solutions* (`book-of-proof-solutions.pdf`, 3.06 MB).
- Verified live Letterboxd RSS feed at `https://letterboxd.com/gwiazdan/rss/`.
- Verified external profiles: LinkedIn (`https://www.linkedin.com/in/gwiazdan/`), Goodreads
  (`https://www.goodreads.com/user/show/204394375-norbert-gwiazda`), and 16Personalities
  (`https://www.16personalities.com/profiles/intp-t/m/3k2hbmhmr`).
- **Absences not to fabricate:** Unverified employment history, commercial claims, or unverified
  Goodreads ratings beyond what is exported to `src/data/reading.json` or publicly shown on the
  Goodreads profile (`src/content/now/current.md` and `src/data/reading.json` remain directly
  editable by the owner).

## Product Principles

- **Essence at the front door, expansion behind doors:** Keep the homepage tight and non-scrollable
  on desktop; move lists, logs, and details onto clean subpages.
- **Artifacts over slogans:** Real GitHub code, Typst-compiled math PDFs, current learning notes,
  and reading/film logs prove capability better than self-promotional copy.
- **Eclectic coherence:** Software engineering, mathematics, books, cinema, and INTP-T context
  belong in one unified scholarly system rather than isolated widgets.
- **Static resilience:** Build-time data ingestion with static fallbacks keeps the site fast,
  zero-runtime-dependency, and reliable on GitHub Pages.

## Accessibility & Inclusion

- Semantic HTML5 landmarks, full keyboard navigability, accessible color contrast, meaningful `alt`
  text, and `<title>` / `aria-label` on all SVGs (per `AGENTS.md`).
