# Frontend stack

[Home](../README.md) > [Architecture](./README.md) > Frontend stack

## Overview

The frontend is built with Next.js 16, React 19, TypeScript, Tailwind CSS, and shadcn/ui. The app uses the App Router. API routes and server-side logic (Route Handlers, server actions, TypeORM, file repository) live in this repo under `src/app/api/` and `src/lib/`.

## Next.js

**Version:** 16.1.6

**Purpose:** React framework with file-based routing, server/client components, and built-in tooling.

**Usage:**

- **App Router:** Routes live under `src/app/` (`layout.tsx`, `page.tsx`, and route segments).
- **Scripts:** `npm run dev` (development), `npm run build` (production build), `npm run start` (production server).

**Config:** `next.config.ts` at project root.

## React

**Version:** 19.2.3

**Purpose:** UI library for components and client-side interactivity.

**Usage:**

- Components in `src/app/` and `src/components/`.
- React 19 patterns; use client/server boundaries as needed (e.g. `"use client"` where required).

## TypeScript

**Version:** ^5 (devDependency)

**Purpose:** Type-safe development and better editor support.

**Config:** `tsconfig.json` at project root. Strict mode and path aliases as set by create-next-app.

**Types:** Define interfaces and types in component files or in shared `src/types/` when added.

## Tailwind CSS

**Version:** ^4

**Purpose:** Utility-first CSS for layout and styling.

**Config:** `postcss.config.mjs`, Tailwind v4 with `@tailwindcss/postcss`. Global styles in `src/app/globals.css`.

**Usage:** Use Tailwind classes in JSX/TSX; no separate CSS modules required unless you add them.

## shadcn/ui

**Purpose:** Pre-built accessible UI components (button, card, dialog, input, etc.) in `src/components/ui/`. Configured via `components.json`.

**Usage:** Import from `@/components/ui/*` (e.g. `Button`, `Card`, `Dialog`). Components are copied into the project and can be customized.

## Scripts (package.json)

| Script   | Command       | Purpose                |
| -------- | ------------- | ---------------------- |
| `dev`    | `next dev`    | Start dev server       |
| `build`  | `next build`  | Production build       |
| `start`  | `next start`  | Run production server  |

## Related Documentation

- [Architecture overview](../architecture/arch-overview.md)
- [Documentation structure](../README.md)

**Last Updated:** 2025-03-19
