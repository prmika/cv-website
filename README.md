# Personal portfolio / CV website

Single-page portfolio built with React 19, TypeScript and Vite. Content is available in English and Finnish (i18next, language detected from the browser, toggle in the nav bar). Animations use Framer Motion; icons come from lucide-react. Analytics via Vercel Analytics and Speed Insights.

## Requirements

- Node.js 20.19+ (required by Vite 7) and npm

## Scripts

| Command | What it does |
| --- | --- |
| `npm ci` | Install exact dependencies from `package-lock.json` |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `npm run preview` | Serve the production build locally |

## Structure

- `src/App.tsx` - page layout, theme and menu state
- `src/components/NavBar.tsx` - navigation, language and theme toggles
- `src/sections/` - Hero, About, Experience, Skills, Projects, Contact
- `src/i18n.ts` - all `en` and `fi` texts; keep both trees in sync
- `src/App.css`, `src/index.css` - styles; dark mode is the `.dark` class on the root `.app` element

## Translations

Every key added to the `en` tree in `src/i18n.ts` must also be added to `fi` (and vice versa).
