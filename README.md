# Miika Kauppinen: portfolio

Single-page personal portfolio site (React 19, TypeScript, Vite) with English and Finnish translations.

## Run

```sh
npm ci
npm run dev
```

Production build: `npm run build` (preview with `npm run preview`).

## Test

```sh
npm run lint
npm run typecheck
npm run test:unit   # Vitest + React Testing Library
npm run test:e2e    # Playwright + axe (desktop and mobile); first run: npx playwright install chromium
npm run screenshots # writes full-page PNGs to screenshots/
```

## Contributing

See [AGENTS.md](AGENTS.md) for layout, conventions and PR rules.
