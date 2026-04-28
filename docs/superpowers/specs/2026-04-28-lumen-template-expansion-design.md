# LUMEN Photo Blog — Template Expansion Design

## Scope

Expand the single-page photo blog into a complete $1M production template with 6 additional pages, lightbox, search, filtering, GSAP animations, Framer Motion transitions, and full state coverage (loading, empty, error) across all interactive components.

## Routes

```
/                           → Home (expand existing)
/photo/[id]                 → Server Page (SEO) + intercepting route
/@modal/(.)photo/[id]       → Parallel route: Lightbox modal
/about                      → Static Server Page
/journal                    → Server Page, article list
/journal/[slug]             → Server Page, article
/contact                    → Static Server Page + Client Form
/categories/[category]      → Server Page, filtered gallery
/api/photos                 → Route Handler (mock data)
/api/journal                → Route Handler (mock data)
```

## Data Layer

`src/lib/data/` — typed TypeScript arrays, no database.

- `photos.ts` — 24 photos: id, title, artist, category, src, width, height, exif, date, description, related[]
- `journal.ts` — 6 articles: slug, title, author, date, excerpt, content, coverImage, category
- `photographers.ts` — extracted from Featured component, shared across pages
- `categories.ts` — category list with display names and cover images

Data functions return Promises to simulate async fetching (ready for real API swap).

## Components

### New

| Component | Type | Purpose |
|---|---|---|
| `Lightbox` | Client | Full-screen modal, zoom, swipe navigation, EXIF display. Uses Framer Motion layoutId for shared-element transition from gallery card. |
| `PhotoDetail` | Mixed | Server metadata (title, photographer, date, EXIF) + Client related photos grid. |
| `CommandPalette` | Client | Cmd+K global search. Framer Motion dialog with grouped results (photos/articles). Debounced input. |
| `JournalCard` | Server | Article card: cover image, title, excerpt, date, author. |
| `JournalList` | Server | Grid of JournalCards. |
| `ArticleContent` | Server | Editorial article renderer with Playfair headings. |
| `ContactForm` | Client | Validated form. States: idle, submitting, success (animated checkmark), error (inline + toast). |
| `CategoryPill` | Client | Horizontal scrollable category filter pills. |
| `PhotoGrid` | Client | Filterable/sortable photo grid with staggered Framer Motion reveals. |
| `ScrollReveal` | Client | Generic IntersectionObserver wrapper — replaces duplicated observer logic across all lumen components. |
| `Skeleton` | Shared | Reusable skeleton primitives (card, text, image) matching exact layout dimensions. |

### Existing (modified)

- **Nav** — add CommandPalette trigger, links to new pages. Keep floating glass pill.
- **Hero** — add GSAP ScrollTrigger parallax (isolated in useEffect with cleanup).
- **Gallery** — add CategoryPill filtering, empty state, skeleton loader. Refactor IntersectionObserver to use ScrollReveal wrapper.
- **Featured** — refactor to use ScrollReveal, source data from shared photographers.ts.
- **Footer** — update links to new pages.

## Animation Strategy

**Framer Motion**: UI transitions (page enter/exit, lightbox zoom, hover physics, layout animations). Used in Client Components for interactive elements.

**GSAP ScrollTrigger**: Scroll storytelling (Hero parallax, Featured pinning, Journal text scrub, horizontal category scroll). Strictly isolated — each GSAP usage is wrapped in its own useEffect with cleanup (`ctx.revert()` + `ScrollTrigger.killAll()`). Never mixed with Framer Motion in the same component tree.

**GPU safety**: Animate only `transform` and `opacity`. No `top`/`left`/`width`/`height` animations. `will-change` used sparingly and only during active animation.

## States

Every interactive component must handle all 4 states:

| Component | Loading | Empty | Error | Success |
|---|---|---|---|---|
| Gallery | 12 skeleton cards | Illustration + message + clear filters CTA | Toast + retry | Animated bento grid |
| Lightbox | Blur placeholder → full image | N/A | Low-res fallback + download original button | Image, EXIF, navigation arrows |
| JournalList | 6 skeleton article cards | "The journal is being written. Subscribe." | Inline error + retry | Animated editorial grid |
| ContactForm | Spinner in button, fields disabled | N/A | Inline per-field + toast summary | Animated checkmark + message |
| CommandPalette | Skeleton while "typing" | "No results for [query]" | Silent (no interrupt) | Grouped results |
| PhotoGrid | Shimmer grid matching layout | "Nothing in this category yet" + photo | Toast + retry | Staggered reveal grid |

## Technical Constraints

- **shadcn/ui base style**: Use `render={<Element />}` not `asChild` for custom triggers
- **Tailwind v4**: No `tailwind.config.js`, use `@theme inline` in CSS
- **Next.js 16**: App Router, RSC by default, `"use client"` only where needed
- **Fonts**: Playfair Display (headings) + Geist (body) — no Inter
- **Colors**: Cream (`#FDFBF7`), Charcoal (`#1C1C1E`), Gold (`#D4A574`)
- **Icons**: `@phosphor-icons/react` weight="light"
- **No**: `h-screen`, `space-y-*`/`space-x-*`, `ease-in-out`, `linear`, emojis, purple/blue
- **Always**: `min-h-[100dvh]`, `flex gap-*`/`grid gap-*`, `cubic-bezier(0.32,0.72,0,1)`, double-bezel on cards

## Verification

- `npm run build` passes with 0 TypeScript errors
- All pages render without runtime errors
- Skeleton → content transition is smooth on every page
- Empty states render when data arrays are cleared
- Error states render when fetch throws
- Lightbox navigable by keyboard (arrows, Escape)
- Command palette opens with Cmd+K, closes with Escape
- Mobile: all touch targets ≥44px, no horizontal overflow
- `prefers-reduced-motion` respected in all animations
- All GSAP instances cleaned up on unmount
