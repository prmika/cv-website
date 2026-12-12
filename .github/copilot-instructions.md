# Personal Portfolio Website

## Architecture

React + TypeScript + Vite single-page portfolio site with Framer Motion animations.

### Component Structure

- **Single-page layout**: `App.tsx` renders `NavBar` and all sections from `src/sections/` with smooth scroll navigation
- **Sections**: Modular sections in `src/sections/` (e.g., `Projects.tsx`)
- **i18n**: i18next + react-i18next; all texts in `src/i18n.ts` (`en` and `fi` trees must have the same keys, use `t("section.key")`, never hard-code visible text)
- **Icons**: `lucide-react` for consistent iconography
- **Animations**: Framer Motion (`motion` components) for entrance effects

### Key Patterns

- **Theme toggle**: Dark mode via CSS class on root element (`dark` class on the `.app` div in `App.tsx`)
- **Smooth scroll**: `element.scrollIntoView({ behavior: "smooth" })` for navigation
- **Responsive menu**: Mobile hamburger menu with state-driven open/close

## Development Workflows

### Running Locally

**Development server** (Vite with HMR):
```sh
npm run dev
```

Lint with `npm run lint` before committing; `npm run build` also type-checks.

**Build for production**:
```sh
npm run build
```

**Preview production build**:
```sh
npm run preview
```

## Project-Specific Conventions

### Animation Pattern

Use Framer Motion for section entrance effects:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  {/* Content */}
</motion.div>
```

### Icon Usage

Import from `lucide-react`:
```tsx
import { Mail, Phone, Github, Linkedin } from "lucide-react";
```

Consistent sizing: `size={24}` for navigation icons

### Section Navigation

Sections identified by `id` attribute:
```tsx
<section id="about">...</section>
```

Navigation triggers scroll via `scrollToSection("about")`

### Styling Convention

- Global styles in `App.css` and `index.css`
- CSS classes follow BEM-like naming: `nav-container`, `menu-toggle`, `nav-links`
- Dark mode styles nested under `.dark` class selector

## Key Files

- [src/App.tsx](src/App.tsx): Main application with all sections
- [src/sections/Projects.tsx](src/sections/Projects.tsx): Projects showcase section
- [src/App.css](src/App.css): Component-specific styles
- [index.html](index.html): HTML template with meta tags
