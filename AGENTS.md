# AGENTS.md

Guide for bots and humans working on this repo. Personal portfolio site: React 19 + TypeScript + Vite, i18next (en/fi), Framer Motion.

## Commands

Node 24, npm. Run from the repo root.

| Task | Command |
| --- | --- |
| Install | `npm ci` |
| Dev server | `npm run dev` |
| Lint | `npm run lint` |
| Typecheck | `npm run typecheck` |
| Unit/component tests (Vitest) | `npm run test:unit` |
| E2E + accessibility (Playwright, desktop and mobile) | `npm run test:e2e` |
| All tests | `npm test` |
| Build | `npm run build` |
| Screenshots (desktop + mobile, full page) | `npm run screenshots` -> `screenshots/` (gitignored) |
| i18n key check (script) | `npm run check:i18n` |

First e2e run needs browsers: `npx playwright install chromium`.
Before opening a PR, lint, typecheck, test:unit, build and test:e2e must all pass.

## Layout

- `src/App.tsx`: page composition, theme and menu state.
- `src/sections/`: one file per page section (Hero, About, Experience, Skills, Projects, Contact).
- `src/components/`: shared components (NavBar).
- `src/i18n.ts`: all user-visible text, `en` and `fi` trees.
- `src/App.css`, `src/index.css`: styles.
- `public/`: static assets.
- `tests/`: Vitest unit tests (`tests/unit`) and Playwright specs (`tests/e2e`).
- `scripts/`: helper scripts.

## Conventions

- Components are named exports (`export const About = ...`). `App` is the only default export.
- Every user-visible string lives in `src/i18n.ts` and is read with `t("section.key")`. No hardcoded copy in JSX.
- Every key must exist in both `en` and `fi`. The unit test `i18n parity` fails otherwise.
- New sections need an `id` matching their nav link (`#about`, ...).
- Keep accessibility intact: labelled buttons, landmarks, no critical/serious axe violations.
- Visual changes belong in their own PR, never mixed with refactors or tooling.

## Pull request rules

- Small, focused PRs. Branch from latest `origin/main`.
- Bots commit and open PRs as the coder GitHub app (`coinmotion-agent[bot]`). Never write tokens into git config or remote URLs.
- Never merge. The maintainer merges.
- UI change: include desktop (1440x900) and mobile (390x844) screenshots, before and after.
- Fill in `.github/pull_request_template.md`, quote real command output, and list what was not verified.
