# gwiazdan.github.io

Personal portfolio website built with [Astro](https://astro.build/), managed with
[Bun](https://bun.sh/), and deployed automatically to GitHub Pages.

## Tech Stack

- **Framework:** Astro (static output) + TypeScript (`strictest`)
- **Runtime & Package Manager:** Bun
- **Code Linting & Formatting:** Biome (`.ts`, `.js`, `.astro`, `.css`, `.json`)
- **Markdown Linting & Formatting:** rumdl
- **Git Hooks:** `pre-commit` / `prek` + Conventional Commits
- **CI/CD:** GitHub Actions (SHA-pinned, least-privilege) + Dependabot

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (`>= 1.4`)
- [prek](https://github.com/j178/prek) (e.g. via `uvx prek`) or
  [pre-commit](https://pre-commit.com/)

### Installation

```bash
bun install
uvx prek install
```

> If you use `pre-commit` instead of `prek`, run `pre-commit install` (both `pre-commit` and
> `commit-msg` hooks are installed automatically via `default_install_hook_types`).

### Development

```bash
bun run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Astro development server |
| `bun run build` | Build the static production site into `dist/` |
| `bun run preview` | Preview the production build locally |
| `bun run typecheck` | Run `astro check` for TypeScript and Astro diagnostics |
| `bun run lint` | Run Biome and rumdl checks |
| `bun run format` | Auto-format code (Biome) and Markdown (rumdl) |
| `bun run check` | Run all linters and type checks |
| `bun run verify` | Run all checks and produce a production build |

## Commits & Hooks

Commits follow [Conventional Commits](https://www.conventionalcommits.org/) (enforced by the
`commit-msg` hook), e.g.:

- `feat(hero): add introduction section`
- `fix(nav): correct mobile menu focus trap`
- `chore(deps): update astro`

To run all pre-commit hooks manually across the repository:

```bash
uvx prek run --all-files
```

## Deployment

Pushes to `main` automatically run all checks, build the static site, and deploy it to GitHub Pages
via `.github/workflows/deploy.yml`.

On GitHub, ensure **Settings -> Pages -> Build and deployment -> Source** is set to **GitHub
Actions**.

## License

[MIT](./LICENSE)
