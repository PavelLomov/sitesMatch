# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Type-check with tsc, then Vite build to dist/
npm run lint      # Run ESLint
npm run preview   # Preview production build
```

There are no test commands in this project.

## Stack

- **React 19** + **TypeScript 6** (ES2023 target, strict mode)
- **Vite 8** with `@vitejs/plugin-react` using the Oxc transpiler
- **ESLint 10** with flat config (`eslint.config.js`), targeting `**/*.{ts,tsx}`

## Architecture

This is a single-page app with no routing, state management library, backend, or environment variables. The entire UI lives in two files:

- **[src/main.tsx](src/main.tsx)** — entry point, mounts `<App>` into `#root`
- **[src/App.tsx](src/App.tsx)** — single root component with one `useState(0)` counter, three sections: hero, counter button, and links

### Styling

- **[src/index.css](src/index.css)** — global CSS variables for light/dark theming, typography, layout
- **[src/App.css](src/App.css)** — component styles, hero 3D transforms

Dark mode is handled via `@media (prefers-color-scheme: dark)` CSS variable overrides. No CSS-in-JS. CSS nesting is used throughout.

### 3D Hero Animation

The hero section uses pure CSS `perspective()` and `rotate()` transforms — no animation libraries. The React and Vite logos are positioned with `perspective(2000px) rotateZ/X/Y` and `scale` values defined in [src/App.css](src/App.css).

## TypeScript Build Pipeline

`npm run build` runs `tsc -b` first (type-check only, `"noEmit": true`) then Vite transpiles via Oxc. Key tsconfig flags: `"noUnusedLocals": true`, `"noUnusedParameters": true`, `"moduleResolution": "bundler"`. No need to import React in `.tsx` files (`"jsx": "react-jsx"`).
