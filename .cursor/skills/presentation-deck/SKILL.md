# Presentation Deck — Slide Authoring Skill

> **Auto-activate** when creating a new presentation route, slide deck, or any component that will be rendered inside `PresentationClient`.

---

## Overview

`PresentationClient` (`app/presentation/PresentationClient.tsx`) is a **generic, reusable** slide-deck shell. It provides:

- Keyboard navigation (Arrow keys, Home/End, F for fullscreen)
- Animated slide transitions (Motion / Framer Motion spring)
- Auto-hiding top + bottom chrome (nav dots, prev/next, fullscreen toggle)
- PDF export (raster via `html-to-image` + `jsPDF`)
- Print stylesheet (one slide per page)
- `prefers-reduced-motion` support
- Accessibility (live region, `aria-current`, `aria-label`)

It is **content-agnostic** — slides are passed in via props, not hardcoded.

---

## Architecture

```
lib/presentation/types.ts    ← SlideEntry<TContext>, PresentationDeckConfig, PresentationDeckProps
lib/presentation/index.ts    ← barrel re-export
app/presentation/
  PresentationClient.tsx      ← the generic deck (client component)
  page.tsx                    ← wires proposal-specific slides + context
  layout.tsx                  ← metadata
```

### Core Types

```typescript
// lib/presentation/types.ts

type SlideEntry<TContext = Record<string, never>> = {
  id: string;       // unique, stable key (used as React key)
  title: string;    // shown in chrome + screen reader live region
  render: (ctx: TContext) => ReactNode;
};

type PresentationDeckConfig = {
  pdfFileName?: string;             // default: 'presentation'
  defaultPdfOrientation?: 'portrait' | 'landscape';  // default: 'landscape'
  homeHref?: string;                // default: '/'
  homeLabel?: string;               // default: 'Home'
  showPdfDownload?: boolean;        // default: true
  showPrint?: boolean;              // default: true
  showFullscreen?: boolean;         // default: true
  showOrientationPicker?: boolean;  // default: true
};

type PresentationDeckProps<TContext = Record<string, never>> = {
  slides: SlideEntry<TContext>[];
  context: TContext;
  config?: PresentationDeckConfig;
};
```

### How It Works

`PresentationClient` renders slides in **three** parallel subtrees:

| Subtree | Purpose | CSS class |
|---------|---------|-----------|
| **Live deck** | Visible animated slide (one at a time via `AnimatePresence`) | `.presentation-slide-shell` |
| **Print strip** | All slides, hidden on screen, shown in `@media print` | `.presentation-print-only` |
| **PDF capture** | All slides off-screen, rasterized one-by-one during export | `.presentation-pdf-capture-root` |

Each slide's `render(ctx)` is called in all three subtrees, so the component **must be deterministic** given the same context.

---

## Creating a New Presentation

### Step 1 — Define your context type

If your slides need shared data (API URLs, user info, theme tokens, etc.), define a context type. If slides are fully self-contained, use `Record<string, never>` (the default).

```typescript
// Example: components/MarketingSlides.ts
export type MarketingContext = {
  companyName: string;
  logoUrl: string;
};
```

### Step 2 — Define your slides array

```typescript
import type { SlideEntry } from '@/lib/presentation/types';
import type { MarketingContext } from './types';

export const MARKETING_SLIDES: SlideEntry<MarketingContext>[] = [
  {
    id: 'intro',
    title: 'Introduction',
    render: ({ companyName }) => <IntroSlide company={companyName} />,
  },
  {
    id: 'features',
    title: 'Features',
    render: () => <FeaturesSlide />,
  },
  {
    id: 'pricing',
    title: 'Pricing',
    render: () => <PricingSlide />,
  },
];
```

### Step 3 — Create the route page

```typescript
// app/marketing-deck/page.tsx
import PresentationClient from '@/app/presentation/PresentationClient';
import { MARKETING_SLIDES, type MarketingContext } from '@/components/MarketingSlides';

export default function MarketingDeckPage() {
  const context: MarketingContext = {
    companyName: 'Acme Corp',
    logoUrl: '/logo.svg',
  };

  return (
    <PresentationClient
      slides={MARKETING_SLIDES}
      context={context}
      config={{
        pdfFileName: 'acme-marketing-deck',
        homeLabel: 'Marketing',
        homeHref: '/marketing',
      }}
    />
  );
}
```

### Step 4 — Add a layout (optional but recommended)

```typescript
// app/marketing-deck/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marketing Deck | Acme',
  description: 'Product marketing presentation.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
```

---

## Slide Component Contract

Every component rendered by `render()` **must** follow these rules:

### 1. Root element must be `<section>` (or `<footer>` for closing slides)

The CSS in `globals.css` targets `.presentation-slide-shell > section` and `.presentation-slide-shell > footer` to force full-viewport centering. Any other root element will **not** be vertically centered.

```tsx
// CORRECT
export function MySlide() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-24">
      {/* content */}
    </section>
  );
}

// WRONG — div root won't get slide centering
export function MySlide() {
  return (
    <div className="py-16 px-6 md:px-12 lg:px-24">
      {/* content */}
    </div>
  );
}
```

### 2. Use design tokens, not hardcoded colors

Use the CSS custom properties / Tailwind theme tokens:

| Token | Tailwind class | Purpose |
|-------|---------------|---------|
| `--color-background` | `bg-background` | Page background |
| `--color-surface` | `bg-surface` | Card / elevated surface |
| `--color-surface-hover` | `hover:bg-surface-hover` | Hover state |
| `--color-ink` | `text-ink` | Primary text |
| `--color-ink-muted` | `text-ink-muted` | Secondary text |
| `--color-success` | `bg-success`, `text-success` | Accent / CTA |
| `--color-border` | `border-border` | Borders |
| `--color-danger` | `text-danger` | Error / destructive |
| `--color-warning` | `text-warning` | Warning |

### 3. Be PDF-safe

The PDF capture subtree rasterizes slides via `html-to-image`. Constraints:

- **No `position: fixed`** inside slides — the capture container is `position: fixed` off-screen.
- **Avoid `overflow: hidden` on tall content** — content gets clipped in the raster. Use `overflow: visible` or let it flow naturally.
- **`<video>` elements** render as blank/poster in the raster. Provide a fallback image or thumbnail.
- **`whileInView` Motion animations** won't fire in the off-screen capture. The deck's `forceRevealForCapture` utility forces `opacity: 1` and `transform: none` during capture, so entrance animations are safe to use — they'll appear fully revealed in the PDF.
- **Hover-dependent content** (e.g., `opacity-0 group-hover:opacity-100`) is suppressed in PDF via CSS rules in `globals.css`. Don't rely on hover state for essential content.

### 4. Be deterministic

`render(ctx)` is called in three subtrees simultaneously. It must produce the same output for the same `ctx`. No `Math.random()`, no `Date.now()` in render — derive everything from `ctx` or constants.

### 5. Responsive but presentation-aware

Slides render at full viewport width. Use standard responsive breakpoints (`sm:`, `md:`, `lg:`). The PDF capture container is `min(100vw, 1920px)` wide, so `lg:` breakpoints will activate during PDF export.

### 6. Keep `id` values unique and stable

The `id` field on `SlideEntry` is used as the React `key` for the print and PDF subtrees. It must be unique within the slides array and should not change between renders (don't use array indices).

---

## Slide Variants

If a component needs to render differently in presentation mode vs. the main page, use a `variant` prop:

```tsx
type Props = {
  variant?: 'default' | 'presentation';
};

export default function TimelineSection({ variant = 'default' }: Props) {
  const isPresentation = variant === 'presentation';
  // Adjust layout, hide/show elements, etc.
}
```

Then in the slides array:

```typescript
{ id: 'timeline', title: 'Timeline', render: () => <TimelineSection variant="presentation" /> },
```

---

## Config Reference

Pass `config` to `PresentationClient` to customize chrome behavior:

```typescript
<PresentationClient
  slides={slides}
  context={ctx}
  config={{
    pdfFileName: 'my-deck',           // PDF download filename (no extension)
    defaultPdfOrientation: 'portrait', // 'portrait' | 'landscape'
    homeHref: '/dashboard',            // Where the home button links
    homeLabel: 'Dashboard',            // Label next to the home icon
    showPdfDownload: true,             // Show/hide PDF download button
    showPrint: true,                   // Show/hide print button
    showFullscreen: true,              // Show/hide fullscreen toggle
    showOrientationPicker: true,       // Show/hide portrait/landscape picker
  }}
/>
```

All config fields are optional and have sensible defaults (see `DEFAULT_DECK_CONFIG` in `lib/presentation/types.ts`).

---

## CSS Classes You Should Know

These classes are defined in `globals.css` and are critical to how the deck works:

| Class | Where | What it does |
|-------|-------|-------------|
| `.presentation-active` | `<html>` | Added while any deck is mounted. Gates print CSS. |
| `.presentation-slide-shell` | Wraps each slide | Forces `> section` / `> footer` to full-height centered flex. |
| `.presentation-slide-viewport` | Live deck viewport | `min-height: 100dvh` |
| `.presentation-deck-atmosphere` | Background layer | Gradient + grid overlay behind slides |
| `.presentation-deck-chrome` | Top/bottom bars | Chrome containers (auto-hide) |
| `.presentation-print-only` | Print subtree | `display: none` on screen, `display: block` in print |
| `.presentation-pdf-capture-root` | PDF subtree | `position: fixed; left: -10000px` off-screen |
| `.presentation-pdf-capture-slide` | Individual PDF slide | Sizing for raster capture |

---

## Existing Reference: Proposal Deck

The original proposal deck (`components/ProposalSections.tsx`) is the canonical example:

- **Context type**: `ProposalVideoUrls` (just two video URL strings)
- **Slides**: `PROPOSAL_SLIDE_ENTRIES` — 13 slides, each rendering a `<section>` or `<footer>`
- **Page**: `app/presentation/page.tsx` — reads env vars, constructs context, passes to `PresentationClient`
- **Variant usage**: `TimelineSection` uses `variant="presentation"` in the deck

---

## Checklist for New Presentations

- [ ] Context type defined (or use `Record<string, never>`)
- [ ] Slides array typed as `SlideEntry<YourContext>[]`
- [ ] Each slide has a unique, stable `id`
- [ ] Each slide's root element is `<section>` (or `<footer>`)
- [ ] No hardcoded colors — use design tokens
- [ ] No `position: fixed` inside slide content
- [ ] `<video>` elements have poster/fallback for PDF
- [ ] Route page passes `slides`, `context`, and optional `config`
- [ ] Layout has appropriate `<Metadata>`
- [ ] Tested: keyboard nav, PDF download, print preview
