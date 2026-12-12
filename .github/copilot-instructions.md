# Copilot instructions

Personal portfolio: React + TypeScript + Vite, i18next (en/fi), Framer Motion.

Read [AGENTS.md](../AGENTS.md) first. It covers commands, repo layout, conventions and PR rules.

Essentials:

- Components are named exports; sections live in `src/sections/`, shared components in `src/components/`.
- All visible text goes in `src/i18n.ts` under both `en` and `fi`; use `t("section.key")`, never hardcode copy.
- Section `id`s must match the nav links in `src/components/NavBar.tsx`.
- Run `npm run lint` and `npm run build` before committing.
