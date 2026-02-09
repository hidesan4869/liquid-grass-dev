# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

`@creativoma/liquid-glass` is an npm package that provides a single React component (`LiquidGlass`) implementing a liquid frosted glass (glassmorphism) visual effect using SVG filters and CSS backdrop-filter. It is published to npm and also has a demo app for showcasing the component.

## Development Commands

```bash
pnpm install          # Install dependencies
pnpm dev              # Start Vite dev server (demo app)
pnpm preview          # Preview production build
pnpm build:lib        # Build the npm library (tsc + vite with vite.config.lib.ts)
pnpm build:demo       # Build the demo site (vite with vite.config.ts)
pnpm lint             # ESLint for .ts/.tsx files
pnpm format           # Prettier formatting
```

Publishing: `npm publish` (runs `prepublishOnly` which triggers `build:lib`).

## Architecture

This project has a **dual build system** — one for the distributable npm library, one for the demo site:

- **`vite.config.lib.ts`** — Library build. Entry point is `src/index.ts`. Outputs ESM + UMD to `dist/`, externalizes `react` and `react-dom`, generates `.d.ts` via `vite-plugin-dts`. Excludes `App.tsx`, `main.tsx`, and `public/` from the library.
- **`vite.config.ts`** — Demo build. Entry point is `index.html` → `src/main.tsx` → `src/App.tsx`. Deployed to Vercel.

### Source Structure

- **`src/index.ts`** — Library entry point. Re-exports `LiquidGlass` component and `LiquidGlassProps` type. Also imports `index.css`.
- **`src/components/LiquidGlass.tsx`** — The core component. All visual effect logic lives here.
- **`src/components/types.ts`** — `LiquidGlassProps` interface. Extends `HTMLAttributes<HTMLElement>` for polymorphic `as` prop support.
- **`src/App.tsx`** — Demo app only (excluded from library build). Showcases cards, buttons, panels, and shapes.
- **`src/main.tsx`** — Demo entry point only (excluded from library build).

### How the LiquidGlass Component Works

The component renders three layers inside the polymorphic container (`as` prop):

1. **Hidden SVG filter** — Defines an SVG `<filter>` element (hidden via `display: none`). Uses `useId()` for unique filter IDs to avoid collisions when multiple instances exist.
2. **Backdrop layer** (`z-0`) — Applies `backdrop-filter: blur()` + the SVG filter via CSS `filter: url(#id)`.
3. **Tint overlay** (`z-1`) — Solid color overlay using `tintColor` prop.
4. **Content layer** (`z-2`) — Renders `children`.

### Safari/iOS Dual Filter System

The component detects Safari/iOS browsers via user agent (in a `useEffect` for SSR safety) and switches between two SVG filter implementations:

- **Full filter** (Chrome, Firefox, etc.): Uses `feTurbulence` → `feComponentTransfer` → `feGaussianBlur` → `feSpecularLighting` → `feComposite` → `feDisplacementMap` for the liquid distortion effect.
- **Simplified filter** (Safari/iOS): Uses only `feTurbulence` → `feGaussianBlur` → `feColorMatrix` → `feBlend` because Safari has limited `feDisplacementMap` support. Also adds GPU acceleration hints (`translateZ(0)`, `willChange`).

## Code Style

- Prettier: no semicolons, single quotes, 2-space indent, trailing commas (es5), Tailwind class sorting plugin
- ESLint: typescript-eslint + react-hooks + react-refresh
- TypeScript strict mode enabled with `noUnusedLocals` and `noUnusedParameters`
- Tailwind CSS v4 (uses `@import 'tailwindcss'` syntax with `@tailwindcss/postcss` plugin)
