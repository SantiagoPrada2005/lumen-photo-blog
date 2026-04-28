# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev       # Start dev server (Turbopack)
npm run build     # Production build (type-checks + generates static pages)
npm run lint      # Run ESLint
```

Add shadcn/ui components:
```bash
npx shadcn@latest add <component>   # e.g. button, card, dialog, sheet
npx shadcn@latest info --json       # Project config and installed components
npx shadcn@latest docs <component>  # Get docs URLs for a component
```

## Architecture

- **Framework**: Next.js 16 (App Router, RSC, Turbopack) with TypeScript strict mode
- **Styling**: Tailwind CSS v4 + `tw-animate-css` + shadcn/ui CSS variables in `src/app/globals.css`
- **shadcn/ui config**: `base-nova` style, `base` primitive library (`@base-ui/react`, not radix), `lucide` icon library
- **Import alias**: `@/*` → `./src/*`

### shadcn/ui: base vs radix

This project uses the **base** primitive library. Key implication:
- Use `render={<Element />}` prop instead of `asChild` for custom triggers on Button, SheetTrigger, etc.

### Component structure

```
src/
├── app/
│   ├── globals.css     # Tailwind v4, CSS variables (background, gold, cream, charcoal), @theme, noise overlay, keyframes
│   ├── layout.tsx      # Root layout: Playfair Display + Geist fonts, metadata
│   └── page.tsx        # Server Component composing Nav + Hero + Gallery + Featured + Footer
├── components/
│   ├── ui/             # shadcn/ui primitives (button, card, dialog, sheet, avatar, badge, separator)
│   └── lumen/          # Photo blog feature components (all "use client")
│       ├── nav.tsx      # Floating glass pill, scroll-aware, mobile Sheet
│       ├── hero.tsx     # IntersectionObserver staggered reveals, editorial split layout
│       ├── gallery.tsx  # Bento grid (grid-flow-dense) with double-bezel cards
│       ├── featured.tsx # Zig-zag photographer profiles, stats row
│       └── footer.tsx   # Newsletter form, footer grid, back-to-top
└── lib/
    └── utils.ts        # cn() utility (clsx + tailwind-merge)
```

All `lumen/` components are Client Components because they use IntersectionObserver, React hooks, and event handlers. `page.tsx` is a Server Component that composes them.

## Design system

Luxury fine-art photography blog ("LUMEN") with editorial aesthetic.

- **Fonts**: Playfair Display (`font-heading`/`font-serif`) + Geist Sans (`font-sans`) + Geist Mono (`font-mono`)
- **Colors**: Cream bg (`#FDFBF7`), charcoal fg (`#1C1C1E`), gold accent (`#D4A574`). Custom tokens: `--gold`, `--gold-muted`, `--cream`, `--charcoal`
- **Dark mode**: Full support via `.dark` class
- **Radius**: `0.75rem` base; `rounded-[2.5rem]` and `rounded-[2rem]` on feature cards
- **Icons**: `@phosphor-icons/react` with `weight="light"` for UI chrome; `lucide-react` is installed but only used by shadcn internals
- **Animation**: `cubic-bezier(0.32,0.72,0,1)` for all transitions; CSS `@keyframes fade-up` (opacity + translateY + blur → resolved), `animate-breathe`, `animate-shimmer`, `animate-marquee`
- **Noise texture**: Fixed overlay via `.noise-overlay` class (SVG fractal noise, `pointer-events-none`, opacity 0.03)

## Key patterns

- **Double-bezel cards**: Outer shell (`p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border`) + inner core (`overflow-hidden rounded-[calc(1.5rem-0.375rem)] shadow-[inset_...]`). Used on all featured images and gallery items.
- **Staggered reveals**: IntersectionObserver adds `animate-fade-up` with incremental `animationDelay` (80-100ms per item)
- **No `h-screen`**: Use `min-h-[100dvh]` for full-height sections (iOS Safari viewport fix)
- **No `space-y-*`/`space-x-*`**: Use `flex flex-col gap-*` or `grid gap-*`
- **`backdrop-blur`**: Only on the fixed nav, never on scrolling containers
