# AGENT.md

Guidance for AI coding agents working in this repository (`gwiazdan.github.io`).

## Repository Purpose

Personal portfolio website for **Norbert Gwiazda**, published at `https://gwiazdan.github.io` via
GitHub Pages.

The site is designed to be:

- **Static-first & fast:** Astro static output (`output: 'static'`), minimal or zero client-side
  JavaScript by default; reach for islands only when real interactivity requires it.
- **Accessible & semantic:** Valid HTML5 landmarks, keyboard navigation, accessible contrast,
  meaningful `alt` text, and `<title>` / `aria-label` on SVGs.
- **SEO & web-hygiene ready:** Accurate metadata, canonical URLs, `robots.txt`, clean routing, and
  strong Core Web Vitals.
- **Lean & maintainable:** Prefer Astro built-ins and native web platform features over extra
  dependencies.

## Stack & Tooling

- **Package manager & runtime:** Bun (`>= 1.4`, pinned via `packageManager` in `package.json`). Use
  `bun` / `bunx` exclusively; never introduce `npm`, `yarn`, or `pnpm` lockfiles.
- **Framework:** Astro (`astro.config.ts`) + TypeScript (`astro/tsconfigs/strictest`, path alias
  `@/*` -> `./src/*`).
  - Keep `typescript` on `6.x` until `@astrojs/check` supports TypeScript 7 (or the project
    migrates to `@astrojs/ts-content-mapper`).
- **Code linting & formatting:** Biome (`biome.json`) handles `.ts`, `.js`, `.astro`, `.css`,
  `.json`, and `.svg` (`html.experimentalFullSupportEnabled: true`). Markdown files are explicitly
  excluded from Biome.
- **Markdown linting & formatting:** `rumdl` (`.rumdl.toml`) is the sole linter/formatter for
  Markdown (`line-length = 100`). Do not configure Biome to format Markdown.
- **Git hooks:** `.pre-commit-config.yaml` (run via `uvx prek` or `pre-commit`), installing both
  `pre-commit` and `commit-msg` hooks.

## Repository Structure

```text
.
├── .github/
│   ├── dependabot.yml        # Weekly grouped Bun & Actions updates
│   └── workflows/
│       ├── ci.yml            # PR checks (lint, typecheck, build)
│       └── deploy.yml        # Main branch verify, build & GitHub Pages deploy
├── public/                   # Unprocessed static assets (favicon.svg, robots.txt)
├── src/
│   ├── layouts/              # Shared page shells (BaseLayout.astro)
│   └── pages/                # File-based routes (index.astro)
├── astro.config.ts           # Astro config (site: https://gwiazdan.github.io)
├── biome.json                # Biome v2 config (excludes Markdown)
├── .rumdl.toml               # rumdl Markdown linter config
├── .pre-commit-config.yaml   # Pre-commit & Conventional Commits hooks
├── package.json              # Scripts and dependencies
└── tsconfig.json             # Strictest TypeScript config
```

Conventions for future directories under `src/`:

- `src/components/` — reusable UI components
- `src/content/` — Astro Content Collections (projects, notes, case studies)
- `src/styles/` — shared stylesheets and design tokens
- `src/lib/` — pure TypeScript utilities and data helpers

## Working Rules for Agents

### Verification Gate

Before finishing any change, run:

```bash
bun run verify
```

This executes `biome check .`, `rumdl check .`, `astro check`, and `astro build`. Use
`bun run format` to auto-fix formatting issues.

### Coding Standards

- Type every Astro component's props with an explicit `interface Props` or `type Props`.
- Use `import type` for type-only imports (`verbatimModuleSyntax` is enabled).
- Respect `strictest` TypeScript checks — avoid `any`, non-null assertions (`!`), and unsafe casts.
- Keep `public/` for static passthrough assets only; put imported/optimized assets under `src/`.
- Never commit generated directories or caches (`dist/`, `.astro/`, `.rumdl_cache/`,
  `node_modules/`) or secrets (`.env*`).

### Commits

Follow strict [Conventional Commits](https://www.conventionalcommits.org/) (enforced by the
`commit-msg` hook):

- `<type>(<optional-scope>): <lowercase-summary>`
- Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`,
  `revert`.

### CI/CD & Security

When editing `.github/workflows/*.yml`:

- Keep top-level `permissions: {}` and grant minimal job-level permissions (`build` stays
  `contents: read`; only `deploy` receives `pages: write` and `id-token: write`).
- Pin every GitHub Action to a full 40-character commit SHA with a trailing version comment
  (`# vX.Y.Z`).
- Keep `persist-credentials: false` on `actions/checkout`, lockfile-based Bun caching,
  `concurrency`, `timeout-minutes`, and `ASTRO_TELEMETRY_DISABLED: "1"`.
- Never add `**/*.md` to `deploy.yml` `paths-ignore` — future Markdown content under `src/` must
  trigger deployments.
