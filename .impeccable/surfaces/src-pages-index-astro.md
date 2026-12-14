---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/projects.astro","src/pages/math.astro","src/pages/now.astro","src/pages/logs.astro","src/pages/about.astro"]
---

# Surface Brief — Homepage (`src/pages/index.astro`)

- **Scope:** Personal portfolio overview (`/`) and shared design system for subpages
  (`/projects`, `/math`, `/now`, `/logs`, `/about`).
- **Mode:** `Experience`
- **Audience:** Technical recruiters/engineering teams and fellow software engineers arriving
  from GitHub or LinkedIn.
- **Approved Comp:** `.impeccable/mocks/canon.png`

## Direction contract

- **THESIS:** Distill a generalist software engineer's real artifacts (GitHub repos,
  Typst-compiled math solutions PDF, active `/now` log, live Letterboxd/Goodreads logs, and
  INTP-T profile) into one calm, non-scrollable daylight bento sheet, refusing bloated scrolling
  marketing heroes and dark-terminal hacker clichés.
- **OWN-WORLD:** Crisp archival light canvas (`#F8F9FB`) framing pure white `1px`-bordered
  modular plates (`#FFFFFF`, `#E5E7EB`, `12px` radius), deep slate ink (`#111827`), royal cobalt
  primary actions (`#2563EB`), emerald live dot (`#10B981`), `Geist` geometric sans, `JetBrains
  Mono` tabular metadata, and `STIX Two Text` inside the Typst math proof preview.
- **STORY:** A visitor immediately reads Norbert Gwiazda's engineering profile, verifies real
  GitHub work, downloads the `Book of Proof` PDF release, checks current pursuits, and navigates
  cleanly to LinkedIn, 16Personalities (`INTP-T`), or lightweight subpages.
- **FIRST VIEWPORT:** Fixed `58px` top navigation bar (`Norbert Gwiazda`,
  `Projects/Math/Now/Logs/About`, GitHub/LinkedIn icons, primary `Contact` button) over a
  12-column, 2-row bento grid fitting `100dvh` on desktop: Row 1 holds Intro + INTP-T (4 cols)
  and GitHub Repositories 2x2 ruled matrix (8 cols); Row 2 holds Math Solutions with Typst
  preview + `Download Solutions PDF` (4 cols), stacked `Now` + `Latest Logs` (4 cols), and
  stacked `Goodreads` + live-poster `Letterboxd` (4 cols).
- **FORM:** Clean daylight developer bento (`canon` standing exit selected by user from
  `.impeccable/mocks/decision/canon.png`), `seed:5db830fab2c1ea30`.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review,
  the verdict, DESIGN.md, and every shipping raster carrying its provenance"
