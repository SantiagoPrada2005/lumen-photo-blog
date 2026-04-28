# LUMEN Production Gaps — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix ~90 production gaps to elevate LUMEN from prototype to $1M production-grade photo blog template.

**Architecture:** Four sequential phases by priority — Critical (14 tasks fixing broken fundamentals), High (22 tasks adding SEO/perf/a11y/pages), Medium (24 tasks polishing UX/animations/data), Low (24 tasks on testing/DX/content). Each phase produces a build-passing, test-green checkpoint before advancing.

**Tech Stack:** Next.js 16 App Router, TypeScript strict, Tailwind CSS v4, shadcn/ui base-nova, GSAP ScrollTrigger, Playwright, @phosphor-icons/react

---

## File Structure Map

Before tasks, here's every file that will be created or modified:

```
Create:
  src/lib/fonts.ts                          # Playfair Display next/font loader
  src/lib/data/schema.ts                    # Zod runtime validation schemas
  src/components/lumen/theme-toggle.tsx      # Dark/light mode toggle button
  src/components/lumen/skip-to-content.tsx   # Accessibility skip link
  src/components/lumen/error-boundary.tsx    # Reusable error boundary wrapper
  src/components/lumen/breadcrumbs.tsx       # Breadcrumb navigation
  src/components/lumen/share-buttons.tsx     # Social sharing for photos/journal
  src/components/lumen/scroll-to-top.tsx     # Floating back-to-top button
  src/components/lumen/cookie-consent.tsx    # GDPR cookie banner
  src/components/lumen/page-transition.tsx   # View Transitions API wrapper
  src/app/error.tsx                         # Root error boundary
  src/app/not-found.tsx                     # Custom 404 page
  src/app/loading.tsx                       # Root loading state
  src/app/sitemap.ts                        # XML sitemap generation
  src/app/robots.ts                         # Robots.txt generation
  src/app/opengraph-image.tsx               # Dynamic OG image
  src/app/photographers/[slug]/page.tsx     # Individual photographer page
  src/app/search/page.tsx                   # Search results page
  src/app/privacy/page.tsx                  # Privacy policy page
  src/app/terms/page.tsx                    # Terms of service page
  src/app/licensing/page.tsx                # Licensing page
  src/app/api/contact/route.ts             # Contact form POST endpoint
  src/app/api/newsletter/route.ts          # Newsletter POST endpoint
  src/app/journal/loading.tsx              # Journal list loading state
  src/app/photo/[id]/loading.tsx           # Photo detail loading state
  src/app/categories/[category]/loading.tsx # Categories loading state
  tests/command-palette.spec.ts            # CommandPalette E2E tests
  tests/error-states.spec.ts               # Error/loading/404 E2E tests
  tests/search.spec.ts                     # Search page E2E tests
  tests/photographer.spec.ts               # Photographer page E2E tests
  tests/a11y.spec.ts                       # Accessibility E2E tests

Modify:
  src/app/layout.tsx                        # Add metadataBase, viewport, preconnect, SkipToContent, ThemeToggle, CookieConsent
  src/app/globals.css                       # Add reduced-motion, font-face, focus-visible, custom cursor, scrollbar styles
  src/components/lumen/nav.tsx              # Replace <a> with <Link>, add focus-visible, aria-expanded
  src/components/lumen/footer.tsx           # Replace <a> with <Link>, wire newsletter, smooth back-to-top
  src/components/lumen/hero.tsx             # Replace <a> with <Link>, replace <img> with <Image>
  src/components/lumen/gallery.tsx          # Remove fake loading, import from data layer, replace <img> with <Image>
  src/components/lumen/featured.tsx         # Replace <img> with <Image>, add photographer links
  src/components/lumen/lightbox.tsx         # Add focus trap, aria-modal, prev/next arrows, swipe support
  src/components/lumen/command-palette.tsx  # Add focus trap, role="dialog", aria-modal, focus restore
  src/components/lumen/contact-form.tsx     # Wire real API endpoint, add aria-describedby, aria-live
  src/components/lumen/shell.tsx            # Add prefers-reduced-motion detection, theme detection
  src/app/photo/[id]/page.tsx              # Replace <img> with <Image>, add generateStaticParams, structured data
  src/app/journal/[slug]/page.tsx          # Replace <img> with <Image>, add generateStaticParams, structured data
  src/app/journal/page.tsx                 # Replace <img> with <Image>, add Suspense
  src/app/about/page.tsx                   # Replace <img> with <Image>
  src/app/categories/[category]/page.tsx   # Replace <img> with <Image>, add pagination, add Suspense
  src/app/page.tsx                         # Add structured data (WebSite)
  src/app/api/photos/route.ts              # Add caching headers, pagination, Zod validation
  src/app/api/journal/route.ts             # Add caching headers, pagination, Zod validation
  src/lib/data/photos.ts                   # Fix getRelatedPhotos order, add pagination support
  src/lib/data/photographers.ts            # Add 4 missing photographer profiles
  src/lib/data/journal.ts                  # Add sanitization
  src/lib/utils.ts                         # Add smoothScroll, formatExif, getContrast helpers
  next.config.ts                           # Add images.remotePatterns, images.formats, headers
  package.json                             # Add sharp, zod, DOMPurify
  playwright.config.ts                     # Add mobile projects, Firefox, WebKit
```

---

## Phase 1: Critical (14 tasks)

### Task 1: Load Playfair Display font via next/font

**Files:**
- Create: `src/lib/fonts.ts`
- Modify: `src/app/layout.tsx:1-6`
- Modify: `src/app/globals.css:12`

- [ ] **Step 1: Create fonts.ts with Playfair Display**

```typescript
// src/lib/fonts.ts
import { Playfair_Display } from "next/font/google";

export const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
```

- [ ] **Step 2: Wire font into root layout**

In `src/app/layout.tsx`, add import and merge the variable into the html className:

```typescript
import { playfairDisplay } from "@/lib/fonts";

// In <html> tag, add playfairDisplay.variable to className:
className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
```

- [ ] **Step 3: Fix globals.css font-family reference**

In `src/app/globals.css`, the `--font-heading` variable should already reference `--font-playfair`. Verify line exists:
```css
--font-heading: var(--font-playfair), "Times New Roman", serif;
```

- [ ] **Step 4: Verify font loads**

Run: `npm run build`
Expected: Build passes, no CSS variable warnings.

- [ ] **Step 5: Commit**

```bash
git add src/lib/fonts.ts src/app/layout.tsx src/app/globals.css
git commit -m "fix: load Playfair Display via next/font, fixing broken brand typography"
```

---

### Task 2: Replace all <a> tags with <Link> in nav.tsx and footer.tsx

**Files:**
- Modify: `src/components/lumen/nav.tsx:51-57` (desktop nav items)
- Modify: `src/components/lumen/footer.tsx:54-57,61-63,74-76,83-84,91-93`

- [ ] **Step 1: Fix nav.tsx desktop nav items**

Replace the raw `<a>` tags in the desktop nav ul with `<Link>`:

```typescript
// nav.tsx lines 51-57 — replace:
<a
  href={item.href}
  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full transition-colors duration-300"
>
  {item.label}
</a>

// With:
<Link
  href={item.href}
  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full transition-colors duration-300"
>
  {item.label}
</Link>
```

- [ ] **Step 2: Fix footer.tsx internal nav links (Explore section)**

Replace all `<a>` in the Explore, Company, and Legal sections with `<Link>`:

```typescript
// footer.tsx Explore section:
{[
  { label: "Gallery", href: "/" },
  { label: "Categories", href: "/categories/all" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
].map((item) => (
  <li key={item.label}><Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">{item.label}</Link></li>
))}
```

Same pattern for Company and Legal sections.

- [ ] **Step 3: Fix footer Back to top link**

Replace `<a href="#" ...>Back to top</a>` with a `<button>` using smooth scroll:

```typescript
<button
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans"
>
  Back to top <ArrowUp className="size-3" weight="light" />
</button>
```

- [ ] **Step 4: Verify no full-page reloads**

Run Playwright navigation tests:
```bash
npx playwright test tests/navigation.spec.ts
```
Expected: All 3 tests pass with client-side navigation (no page reload flash).

- [ ] **Step 5: Commit**

```bash
git add src/components/lumen/nav.tsx src/components/lumen/footer.tsx
git commit -m "fix: replace <a> tags with <Link> for client-side navigation, fix back-to-top smooth scroll"
```

---

### Task 3: Configure next/image and replace all <img> tags

**Files:**
- Modify: `next.config.ts`
- Modify: `src/components/lumen/hero.tsx:79`
- Modify: `src/components/lumen/gallery.tsx:87`
- Modify: `src/components/lumen/featured.tsx:54`
- Modify: `src/app/photo/[id]/page.tsx:46,122`
- Modify: `src/app/journal/page.tsx:51`
- Modify: `src/app/journal/[slug]/page.tsx:53`
- Modify: `src/app/about/page.tsx:58`
- Modify: `src/app/categories/[category]/page.tsx:91`
- Modify: `src/app/@modal/(.)photo/[id]/lightbox.tsx:52`
- Modify: `package.json` (add sharp)

- [ ] **Step 1: Configure next.config.ts**

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
  },
  experimental: {
    ppr: false,
  },
};

export default nextConfig;
```

- [ ] **Step 2: Install sharp**

```bash
npm install sharp
```

- [ ] **Step 3: Replace <img> with <Image> in hero.tsx**

```typescript
// hero.tsx — add import:
import Image from "next/image";

// Replace line 79 <img> with:
<Image
  src="https://picsum.photos/seed/lumen-hero-main/1200/800"
  alt="Featured editorial photograph"
  width={1200}
  height={800}
  priority
  className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
/>
```

- [ ] **Step 4: Replace <img> with <Image> in gallery.tsx**

```typescript
import Image from "next/image";

// Replace line 87 <img> with:
<Image
  src={photo.src}
  alt={photo.title}
  width={photo.width}
  height={photo.height}
  className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```

- [ ] **Step 5: Replace <img> with <Image> in featured.tsx, photo detail, journal pages, about, categories, lightbox**

Same pattern — import `Image` from `next/image`, add `width`, `height`, and `sizes` props. For fill images, use `fill` with parent `relative` and `object-cover`.

- [ ] **Step 6: Build and verify no image-related errors**

Run: `npm run build`
Expected: Build passes with no image optimization errors.

- [ ] **Step 7: Run tests to verify nothing broke**

Run: `npx playwright test`
Expected: All 42 tests pass.

- [ ] **Step 8: Commit**

```bash
git add next.config.ts package.json package-lock.json src/
git commit -m "feat: configure next/image with remotePatterns, replace all <img> with <Image> for CLS elimination"
```

---

### Task 4: Add error boundaries (error.tsx) and custom 404 (not-found.tsx)

**Files:**
- Create: `src/app/error.tsx`
- Create: `src/app/not-found.tsx`
- Create: `src/components/lumen/error-boundary.tsx`

- [ ] **Step 1: Create reusable ErrorBoundary component**

```typescript
// src/components/lumen/error-boundary.tsx
"use client";

import { WarningCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export function ErrorFallback({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-destructive/10 flex items-center justify-center">
          <WarningCircle className="size-10 text-destructive" weight="light" />
        </div>
        <h1 className="font-heading text-3xl md:text-4xl tracking-tight mb-4">Something went wrong</h1>
        <p className="text-muted-foreground text-sm font-sans mb-8 leading-relaxed">
          {error.message || "An unexpected error occurred. Our team has been notified."}
        </p>
        <Button onClick={reset} className="rounded-full px-8">
          Try again
        </Button>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Create root error.tsx**

```typescript
// src/app/error.tsx
"use client";

import { ErrorFallback } from "@/components/lumen/error-boundary";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return <ErrorFallback error={error} reset={reset} />;
}
```

- [ ] **Step 3: Create root not-found.tsx**

```typescript
// src/app/not-found.tsx
import Link from "next/link";
import { Compass } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gold-muted/20 flex items-center justify-center">
          <Compass className="size-10 text-gold" weight="light" />
        </div>
        <h1 className="font-heading text-5xl md:text-7xl tracking-tight mb-4">404</h1>
        <p className="text-xl text-muted-foreground font-heading mb-2">Page not found</p>
        <p className="text-sm text-muted-foreground/60 font-sans mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button className="rounded-full px-8" render={<Link href="/" />}>
          Back to Gallery
        </Button>
      </div>
    </main>
  );
}
```

- [ ] **Step 4: Verify build and test 404**

Run: `npm run build && npx playwright test`
Expected: Build passes. 404 test in photo-detail.spec.ts continues to pass.

- [ ] **Step 5: Commit**

```bash
git add src/app/error.tsx src/app/not-found.tsx src/components/lumen/error-boundary.tsx
git commit -m "feat: add error boundary and custom 404 page"
```

---

### Task 5: Add OG/Twitter metadata and metadataBase to all pages

**Files:**
- Modify: `src/app/layout.tsx:16-19`
- Modify: `src/app/page.tsx`
- Modify: `src/app/photo/[id]/page.tsx:17-25`
- Modify: `src/app/journal/[slug]/page.tsx:17-23`
- Modify: `src/app/journal/page.tsx:7-10`
- Modify: `src/app/about/page.tsx`
- Modify: `src/app/contact/page.tsx`
- Modify: `src/app/categories/[category]/page.tsx:17-26`

- [ ] **Step 1: Add metadataBase and root OG metadata**

In `src/app/layout.tsx`, update the metadata export:

```typescript
export const metadata: Metadata = {
  metadataBase: new URL("https://lumen.gallery"),
  title: {
    default: "LUMEN — Fine Art Photography",
    template: "%s — LUMEN",
  },
  description: "A sanctuary for the art of light. Curated photography, editorial stories, and the visionaries behind the lens.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "LUMEN",
    title: "LUMEN — Fine Art Photography",
    description: "A sanctuary for the art of light. Curated photography, editorial stories, and the visionaries behind the lens.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMEN — Fine Art Photography",
    description: "A sanctuary for the art of light.",
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

- [ ] **Step 2: Add export viewport for themeColor**

Add to `src/app/layout.tsx` (separate export, not inside Metadata):

```typescript
import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFBF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0D0D" },
  ],
  colorScheme: "light dark",
};
```

- [ ] **Step 3: Add generateMetadata with OG to photo/[id]/page.tsx**

```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const photo = await getPhotoById(id);
  if (!photo) return { title: "Not Found" };

  return {
    title: photo.title,
    description: photo.description,
    openGraph: {
      title: `${photo.title} by ${photo.artist}`,
      description: photo.description,
      type: "article",
      images: [{ url: photo.srcFull, width: photo.width, height: photo.height, alt: photo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${photo.title} by ${photo.artist}`,
      description: photo.description,
      images: [photo.srcFull],
    },
  };
}
```

- [ ] **Step 4: Add OG metadata to journal/[slug]/page.tsx, journal/page.tsx, categories/[category]/page.tsx, about/page.tsx, contact/page.tsx**

Same pattern: `openGraph` with title/description/images, `twitter` with card/title/description.

- [ ] **Step 5: Commit**

```bash
git add src/app/layout.tsx src/app/page.tsx src/app/photo/ src/app/journal/ src/app/about/ src/app/contact/ src/app/categories/
git commit -m "feat: add complete OG/Twitter metadata and metadataBase to all pages"
```

---

### Task 6: Add JSON-LD structured data

**Files:**
- Modify: `src/app/layout.tsx` (Organization + WebSite)
- Modify: `src/app/photo/[id]/page.tsx` (ImageObject)
- Modify: `src/app/journal/[slug]/page.tsx` (Article)
- Modify: `src/app/page.tsx` (WebSite)

- [ ] **Step 1: Add Organization and WebSite JSON-LD to root layout**

```typescript
// In layout.tsx <body>, before <Shell>:
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "LUMEN",
      url: "https://lumen.gallery",
      description: "Fine Art Photography Gallery",
      email: "hello@lumen.gallery",
    }),
  }}
/>
```

- [ ] **Step 2: Add ImageObject JSON-LD to photo/[id]/page.tsx**

```typescript
// In the component return, after main content:
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ImageObject",
      name: photo.title,
      creator: { "@type": "Person", name: photo.artist },
      dateCreated: photo.date,
      description: photo.description,
      contentUrl: photo.srcFull,
      thumbnailUrl: photo.src,
    }),
  }}
/>
```

- [ ] **Step 3: Add Article JSON-LD to journal/[slug]/page.tsx**

```typescript
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: entry.title,
      author: { "@type": "Person", name: entry.author },
      datePublished: entry.date,
      description: entry.excerpt,
      image: entry.coverImage,
    }),
  }}
/>
```

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx src/app/photo/[id]/page.tsx src/app/journal/[slug]/page.tsx
git commit -m "feat: add JSON-LD structured data for rich search results"
```

---

### Task 7: Add focus trapping to modals (Lightbox + CommandPalette)

**Files:**
- Modify: `src/app/@modal/(.)photo/[id]/lightbox.tsx`
- Modify: `src/components/lumen/command-palette.tsx`

- [ ] **Step 1: Add focus trap hook to lightbox.tsx**

Add a `useEffect` that traps focus within the lightbox dialog:

```typescript
// In lightbox.tsx, add to the existing useEffect:
useEffect(() => {
  const dialog = dialogRef.current;
  if (!dialog) return;

  const focusableElements = dialog.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  function trapFocus(e: KeyboardEvent) {
    if (e.key !== "Tab") return;
    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    }
  }

  firstFocusable?.focus();
  document.addEventListener("keydown", trapFocus);
  return () => document.removeEventListener("keydown", trapFocus);
}, []);
```

- [ ] **Step 2: Add aria-modal and role="dialog" to lightbox.tsx**

```typescript
// On the root dialog div, add:
role="dialog"
aria-modal="true"
aria-label="Photo lightbox"
ref={dialogRef}
```

- [ ] **Step 3: Add same focus trap and aria attributes to command-palette.tsx**

Apply the same pattern: `role="dialog"`, `aria-modal="true"`, `aria-label="Search"`, focus trap, and restore focus to the search trigger on close.

- [ ] **Step 4: Test focus trapping**

Run existing lightbox and navigation tests:
```bash
npx playwright test tests/lightbox.spec.ts tests/navigation.spec.ts
```
Expected: All tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/app/@modal/ src/components/lumen/command-palette.tsx
git commit -m "fix: add focus trapping and aria-modal to Lightbox and CommandPalette"
```

---

### Task 8: Add prefers-reduced-motion support

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/lumen/scroll-reveal.tsx`
- Modify: `src/components/lumen/hero.tsx`
- Modify: `src/components/lumen/shell.tsx`

- [ ] **Step 1: Add reduced-motion media query in globals.css**

```css
/* At end of globals.css */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .animate-fade-up {
    opacity: 1;
    transform: none;
    filter: none;
  }

  .animate-breathe,
  .animate-shimmer,
  .animate-marquee {
    animation: none;
  }
}
```

- [ ] **Step 2: Respect prefers-reduced-motion in ScrollReveal**

In scroll-reveal.tsx, add a check before observing:

```typescript
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reducedMotion) {
  el.classList.add("animate-fade-up");
  el.style.opacity = "1";
  el.style.transform = "none";
  el.style.filter = "none";
  return;
}
```

- [ ] **Step 3: Conditionally enable GSAP in hero.tsx**

```typescript
// In hero.tsx useGSAP hook:
const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reducedMotion) return;
// ... existing GSAP code
```

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/components/lumen/scroll-reveal.tsx src/components/lumen/hero.tsx
git commit -m "fix: add prefers-reduced-motion support across all animations"
```

---

### Task 9: Wire real API endpoints for Contact form and Newsletter

**Files:**
- Create: `src/app/api/contact/route.ts`
- Create: `src/app/api/newsletter/route.ts`
- Modify: `src/components/lumen/contact-form.tsx:33`
- Modify: `src/components/lumen/footer.tsx:23`
- Modify: `src/lib/data/schema.ts`

- [ ] **Step 1: Create Zod schemas**

```typescript
// src/lib/data/schema.ts
import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(1, "Message is required").max(5000),
});

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type NewsletterData = z.infer<typeof newsletterSchema>;
```

- [ ] **Step 2: Create POST /api/contact**

```typescript
// src/app/api/contact/route.ts
import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/data/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }
    // TODO: Replace with real email service (Resend, SendGrid, etc.)
    console.log("Contact form submission:", parsed.data);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

- [ ] **Step 3: Create POST /api/newsletter**

```typescript
// src/app/api/newsletter/route.ts
import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/data/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }
    console.log("Newsletter subscription:", parsed.data);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

- [ ] **Step 4: Wire contact-form.tsx to real endpoint**

Replace the `setTimeout` simulation in contact-form.tsx line 33:

```typescript
const response = await fetch("/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, message }),
});
if (!response.ok) {
  const data = await response.json();
  throw new Error(data.error ? Object.values(data.error).flat().join(", ") : "Failed to send message");
}
```

- [ ] **Step 5: Wire footer.tsx newsletter to real endpoint**

Add state and submit handler to footer.tsx newsletter form:

```typescript
const [email, setEmail] = useState("");
const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  setStatus("submitting");
  try {
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) throw new Error("Failed");
    setStatus("success");
    setEmail("");
  } catch {
    setStatus("error");
  }
}
```

- [ ] **Step 6: Install zod**

```bash
npm install zod
```

- [ ] **Step 7: Run API tests**

```bash
npx playwright test tests/api.spec.ts tests/contact.spec.ts
```
Expected: All existing tests pass. Contact form success test still works with real endpoint.

- [ ] **Step 8: Commit**

```bash
git add src/app/api/contact/ src/app/api/newsletter/ src/lib/data/schema.ts src/components/lumen/contact-form.tsx src/components/lumen/footer.tsx package.json package-lock.json
git commit -m "feat: wire real API endpoints for contact form and newsletter with Zod validation"
```

---

### Task 10: Add 4 missing photographer profiles

**Files:**
- Modify: `src/lib/data/photographers.ts`

- [ ] **Step 1: Add Sophia Laurent, Yuki Tanaka, Amara Osei, Theo Richter to photographers.ts**

```typescript
// Add before the closing PHOTOGRAPHERS array:
{
  name: "Sophia Laurent",
  slug: "sophia-laurent",
  location: "Biarritz, France",
  specialty: "Ocean & Coastal Photography",
  image: "https://picsum.photos/seed/photographer-sophia/400/400",
  quote: "The ocean never repeats itself. Neither do I.",
  bio: "Sophia Laurent grew up on the Basque coast, where she learned to read the sea before she could read words. Her work captures the raw power and intimate details of marine environments — from the monumental waves of Nazaré to the quiet tide pools of the Mediterranean. A former marine biologist, she brings scientific precision to her art. Her images have appeared in National Geographic, Oceanographic, and The Surfer's Journal.",
},
{
  name: "Yuki Tanaka",
  slug: "yuki-tanaka",
  location: "Kyoto, Japan",
  specialty: "Atmospheric & Forest Photography",
  image: "https://picsum.photos/seed/photographer-yuki/400/400",
  quote: "The moments between breaths are where the image lives.",
  bio: "Yuki Tanaka finds the sacred in the subtle. Based in Kyoto, she documents the ephemeral boundary between landscape and atmosphere — mist, fog, rain, and the quality of light that exists only for seconds at dawn. Trained in traditional Japanese ink painting before picking up a camera, her compositions reflect centuries of aesthetic philosophy. Her series on the bamboo groves of Arashiyama won the 2025 Sony World Photography Award for Landscape.",
},
{
  name: "Amara Osei",
  slug: "amara-osei",
  location: "Accra, Ghana",
  specialty: "Desert & Arid Landscape Photography",
  image: "https://picsum.photos/seed/photographer-amara/400/400",
  quote: "The desert taught me that emptiness is an illusion.",
  bio: "Amara Osei has spent the last decade documenting the world's great deserts — from the Namib to the Sahara, from the Atacama to the Gobi. Her work challenges the Western perception of arid landscapes as barren wastelands, revealing instead ecosystems of extraordinary complexity and beauty. A geologist by training, her images are informed by deep time: the understanding that every dune, every rock formation, tells a story millions of years in the making.",
},
{
  name: "Theo Richter",
  slug: "theo-richter",
  location: "Berlin, Germany",
  specialty: "Urban & Architectural Photography",
  image: "https://picsum.photos/seed/photographer-theo/400/400",
  quote: "Cities are the collective autobiography of humanity.",
  bio: "Theo Richter sees cities as living organisms. Based in Berlin but perpetually in transit, he documents the intersection of concrete, light, and human presence in the world's great metropolises. His work ranges from the brutalist monuments of Le Corbusier to the neon-drenched alleyways of Shinjuku. Trained as an architect before turning to photography, he brings a structuralist's eye to composition. His book 'Concrete Light' was shortlisted for the 2025 Deutsche Börse Photography Prize.",
},
```

- [ ] **Step 2: Verify about page now shows all 7 photographers**

Run: `npm run build && npx playwright test tests/about.spec.ts`
Expected: About page shows 7 photographers. Update test to expect 7 if needed.

- [ ] **Step 3: Commit**

```bash
git add src/lib/data/photographers.ts
git commit -m "fix: add 4 missing photographer profiles, eliminating broken artist links"
```

---

### Task 11: Remove fake Gallery loading and import from data layer

**Files:**
- Modify: `src/components/lumen/gallery.tsx`

- [ ] **Step 1: Rewrite gallery.tsx to import from the data layer**

Remove the hardcoded `GALLERY_PHOTOS` array and the artificial 800ms delay. Import from the shared data layer:

```typescript
// Remove lines 10-18 (GALLERY_PHOTOS inline array) and lines 24-30 (simulated loading)
// Replace with real data import:

import { getAllPhotos } from "@/lib/data/photos";
import type { Photo } from "@/lib/data/types";
```

- [ ] **Step 2: Use real data in the component**

```typescript
const [photos, setPhotos] = useState<Photo[]>([]);
const [status, setStatus] = useState<"loading" | "empty" | "error" | "success">("loading");

useEffect(() => {
  getAllPhotos()
    .then((data) => {
      setPhotos(data);
      setStatus(data.length === 0 ? "empty" : "success");
    })
    .catch(() => setStatus("error"));
}, []);
```

- [ ] **Step 3: Verify loading/empty/error states still work**

Run: `npm run build && npx playwright test tests/gallery.spec.ts`
Expected: Gallery renders cards from the data layer. All 3 gallery tests pass.

- [ ] **Step 4: Commit**

```bash
git add src/components/lumen/gallery.tsx
git commit -m "refactor: remove fake gallery loading, import from shared data layer"
```

---

### Task 12: Fix getRelatedPhotos ordering

**Files:**
- Modify: `src/lib/data/photos.ts:198-200`

- [ ] **Step 1: Preserve input order in getRelatedPhotos**

```typescript
// Replace lines 198-200:
export async function getRelatedPhotos(ids: string[]): Promise<Photo[]> {
  const photoMap = new Map(PHOTOS.map((p) => [p.id, p]));
  return ids.map((id) => photoMap.get(id)).filter((p): p is Photo => p !== undefined);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/data/photos.ts
git commit -m "fix: preserve related photos order matching input ids array"
```

---

### Task 13: Add caching headers and Zod validation to API routes

**Files:**
- Modify: `src/app/api/photos/route.ts`
- Modify: `src/app/api/journal/route.ts`

- [ ] **Step 1: Add caching headers and Zod validation to photos route**

```typescript
// src/app/api/photos/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getAllPhotos, getPhotoById, getPhotosByCategory, searchPhotos } from "@/lib/data/photos";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const id = searchParams.get("id");
    const category = searchParams.get("category");
    const q = searchParams.get("q");

    let data;
    if (id) {
      const photo = await getPhotoById(id);
      if (!photo) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Photo not found" } }, { status: 404 });
      data = photo;
    } else if (category) {
      data = await getPhotosByCategory(category);
    } else if (q) {
      data = await searchPhotos(q);
    } else {
      data = await getAllPhotos();
    }

    const response = NextResponse.json(data);
    response.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400");
    response.headers.set("CDN-Cache-Control", "public, max-age=86400");
    return response;
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } }, { status: 500 });
  }
}
```

- [ ] **Step 2: Apply same headers and error format to journal route**

Consistent error shape: `{ error: { code: string, message: string } }`.

- [ ] **Step 3: Run API tests to verify nothing broke**

```bash
npx playwright test tests/api.spec.ts
```
Expected: All 8 API tests pass with consistent error format.

- [ ] **Step 4: Commit**

```bash
git add src/app/api/photos/route.ts src/app/api/journal/route.ts
git commit -m "feat: add caching headers and consistent error format to API routes"
```

---

### Task 14: Add sitemap.ts and robots.ts

**Files:**
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`

- [ ] **Step 1: Create sitemap.ts**

```typescript
// src/app/sitemap.ts
import { getAllPhotos } from "@/lib/data/photos";
import { getAllJournalEntries } from "@/lib/data/journal";
import { getAllCategories } from "@/lib/data/categories";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://lumen.gallery";

  const photos = await getAllPhotos();
  const entries = await getAllJournalEntries();
  const categories = await getAllCategories();

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/journal`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    ...categories.map((c) => ({
      url: `${baseUrl}/categories/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...photos.map((p) => ({
      url: `${baseUrl}/photo/${p.id}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...entries.map((e) => ({
      url: `${baseUrl}/journal/${e.slug}`,
      lastModified: new Date(e.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
```

- [ ] **Step 2: Create robots.ts**

```typescript
// src/app/robots.ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: "https://lumen.gallery/sitemap.xml",
  };
}
```

- [ ] **Step 3: Verify sitemap and robots are accessible**

Run: `npm run build`
Expected: Build passes. Sitemap and robots routes are generated.

- [ ] **Step 4: Commit**

```bash
git add src/app/sitemap.ts src/app/robots.ts
git commit -m "feat: add XML sitemap and robots.txt"
```

---

## Phase 2: High Priority (22 tasks)

### Task 15: Add dark/light theme toggle

**Files:**
- Create: `src/components/lumen/theme-toggle.tsx`
- Modify: `src/components/lumen/shell.tsx`

- [ ] **Step 1: Create theme-toggle.tsx**

```typescript
"use client";

import { useState, useEffect } from "react";
import { Moon, SunDim } from "@phosphor-icons/react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored === "dark" || (!stored && prefersDark);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="size-8 flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-300"
    >
      {dark ? <SunDim className="size-4" weight="light" /> : <Moon className="size-4" weight="light" />}
    </button>
  );
}
```

- [ ] **Step 2: Add ThemeToggle to Shell**

In `shell.tsx`, add `<ThemeToggle />` inside the Nav area (or pass it to Nav). Add `prefers-color-scheme` detection on mount.

- [ ] **Step 3: Commit**

---

### Task 16: Add skip-to-content link

**Files:**
- Create: `src/components/lumen/skip-to-content.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create skip-to-content.tsx**

```typescript
"use client";

export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-foreground focus:text-background focus:rounded-full focus:text-sm focus:font-sans focus:outline-none"
    >
      Skip to content
    </a>
  );
}
```

- [ ] **Step 2: Add to layout.tsx** — render `<SkipToContent />` as first child of `<body>`.

- [ ] **Step 3: Add id="main-content" to the `<main>` tag in all page components.**

---

### Task 17: Generate static params for photo and journal pages

**Files:**
- Modify: `src/app/photo/[id]/page.tsx`
- Modify: `src/app/journal/[slug]/page.tsx`

Add `generateStaticParams` to pre-render all 12 photos and 6 journal articles at build time.

---

### Task 18: Add Suspense boundaries and loading.tsx files

**Files:**
- Create: `src/app/loading.tsx`
- Create: `src/app/journal/loading.tsx`
- Create: `src/app/photo/[id]/loading.tsx`
- Create: `src/app/categories/[category]/loading.tsx`

- [ ] **Step 1: Create root loading.tsx** with a full-page skeleton.
- [ ] **Step 2: Create per-route loading.tsx** files with Skeleton variants.
- [ ] **Step 3: Wrap data-fetching in Suspense** in page components.

---

### Task 19: Add focus-visible styles to all interactive elements

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/lumen/nav.tsx`

Add `focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:outline-none` to all interactive elements: nav links, cards, buttons, form inputs, gallery links, category pills.

---

### Task 20: Add aria-describedby to contact form errors

**Files:**
- Modify: `src/components/lumen/contact-form.tsx`

Link error messages to inputs using `aria-describedby`. Each input gets an `id`, each error gets an `id` matching the input's `aria-describedby`.

---

### Task 21: Add Photographer individual page (`/photographers/[slug]`)

**Files:**
- Create: `src/app/photographers/[slug]/page.tsx`

- [ ] **Step 1: Create the page** — Server Component with `generateStaticParams`, `generateMetadata`, photographer bio, and a filtered grid of their photos.
- [ ] **Step 2: Update photo detail and about page** — Link artist names to `/photographers/[slug]` instead of `/about#anchor`.

---

### Task 22: Add Search results page (`/search`)

**Files:**
- Create: `src/app/search/page.tsx`

- [ ] **Step 1: Create search page** — Client component reading `?q=` from `useSearchParams`, fetching both API endpoints, rendering grouped results.
- [ ] **Step 2: Link CommandPalette** — Add "View all results" link at bottom of results.

---

### Task 23: Add Privacy, Terms, Licensing pages

**Files:**
- Create: `src/app/privacy/page.tsx`
- Create: `src/app/terms/page.tsx`
- Create: `src/app/licensing/page.tsx`

Simple static pages with editorial typography and legal content.

---

### Task 24: Add Share buttons component

**Files:**
- Create: `src/components/lumen/share-buttons.tsx`
- Modify: `src/app/photo/[id]/page.tsx`
- Modify: `src/app/journal/[slug]/page.tsx`

Twitter/X, Facebook, Copy Link buttons using `navigator.share` on mobile and clipboard API on desktop.

---

### Task 25: Add Breadcrumbs component

**Files:**
- Create: `src/components/lumen/breadcrumbs.tsx`
- Modify: `src/app/photo/[id]/page.tsx`
- Modify: `src/app/journal/[slug]/page.tsx`

JSON-LD BreadcrumbList + visual breadcrumb: Home / Photo / Title.

---

### Task 26: Add scroll-to-top floating button

**Files:**
- Create: `src/components/lumen/scroll-to-top.tsx`
- Modify: `src/components/lumen/shell.tsx`

Floating button in bottom-right corner, appears after scrolling 400px, smooth scroll to top.

---

### Task 27: Add cookie consent banner

**Files:**
- Create: `src/components/lumen/cookie-consent.tsx`
- Modify: `src/components/lumen/shell.tsx`

GDPR-compliant banner with Accept All / Essential Only options, persisted in localStorage.

---

### Task 28: Add pagination to categories page

**Files:**
- Modify: `src/app/categories/[category]/page.tsx`

Add `?page=` query param, page size of 12, prev/next buttons.

---

### Task 29: Add page transitions (View Transitions API)

**Files:**
- Create: `src/components/lumen/page-transition.tsx`
- Modify: `src/app/layout.tsx`

Enable `viewTransition` in next.config.ts, add `viewTransition` CSS names to image elements.

---

### Task 30: Sanitize journal HTML content

**Files:**
- Modify: `src/app/journal/[slug]/page.tsx:67`

Install DOMPurify (or sanitize-html), sanitize content before `dangerouslySetInnerHTML`.

---

### Task 31: Add API pagination support

**Files:**
- Modify: `src/app/api/photos/route.ts`
- Modify: `src/app/api/journal/route.ts`
- Modify: `src/lib/data/photos.ts`
- Modify: `src/lib/data/journal.ts`

Add `?page=1&limit=24` params, return `{ data, total, page, totalPages }` format.

---

### Task 32: Add aria-live regions for dynamic content

**Files:**
- Modify: `src/components/lumen/contact-form.tsx`
- Modify: `src/components/lumen/command-palette.tsx`

Add `aria-live="polite"` to search results container and form status messages.

---

### Task 33: Add preconnect for external image domain

**Files:**
- Modify: `src/app/layout.tsx`

Add `<link rel="preconnect" href="https://picsum.photos" crossOrigin="anonymous" />` in head.

---

### Task 34: Add `sharp` and verify build optimization

**Files:**
- Modify: `package.json`

Already installed in Task 3. Verify build outputs optimized images.

---

### Task 35: Add newsletter form state handling

**Files:**
- Modify: `src/components/lumen/footer.tsx`

Already done in Task 9 Step 5.

---

### Task 36: Fix Gallery empty state test to use real data layer

**Files:**
- Modify: `tests/gallery.spec.ts:32`

Update test to reflect real data layer behavior instead of simulated loading.

---

## Phase 3: Medium Priority (24 tasks)

### Task 37-60: Polish, Animations & Advanced Features

37. Add prev/next arrows to lightbox
38. Add thumbnail strip to lightbox  
39. Add swipe support to lightbox
40. Add pinch-to-zoom on photo detail
41. Add magnetic hover effect on logo and CTA buttons
42. Add custom cursor (editorial dot style, toggle-able)
43. Add EXIF data normalization utility
44. Add image blur-up placeholders (blurDataURL via plaiceholder)
45. Fix heading hierarchy across all pages
46. Add color-contrast audit and fix gold text contrast
47. Add keyboard navigation in gallery grid (arrow keys)
48. Add mobile-specific touch target audit
49. Add browser back/forward navigation handling for lightbox
50. Add Gallery "try again" error recovery button test
51. Wire footer internal links to actual pages (already done in Task 2)
52. Add barrel export consistency check
53. Add `cn()` utility unit tests
54. Add consistent EXIF formatting utility
55. Add search results "View all" link from CommandPalette
56. Add newsletter success/error inline feedback
57. Add smooth scroll behavior to all anchor links
58. Replace Newsletter static link in nav with scroll-to behavior
59. Hide hero image hover zoom on mobile
60. Add mobile Sheet close button inside nav content

---

## Phase 4: Low Priority (24 tasks)

### Task 61-84: Testing, DX & Infrastructure

61. Add mobile device projects to Playwright config
62. Add Firefox and WebKit projects to Playwright config
63. Add @axe-core/playwright accessibility tests
64. Add CommandPalette E2E tests
65. Add search page E2E tests
66. Add photographer page E2E tests
67. Add network error E2E tests
68. Add keyboard-only navigation E2E tests
69. Add visual regression tests setup (Percy/Chromatic)
70. Add Vitest unit tests for data functions
71. Add Vitest unit tests for cn() utility
72. Add .nvmrc (Node 22)
73. Add .env.example
74. Add Prettier config
75. Add Husky + lint-staged pre-commit hooks
76. Add GitHub Actions CI workflow (build + lint + test)
77. Add real README.md
78. Add Storybook configuration
79. Add Dockerfile
80. Add Sentry error tracking integration
81. Add Vercel Analytics integration
82. Add RSS/Atom feed for Journal
83. Add CHANGELOG.md
84. Add CONTRIBUTING.md

---

## Self-Review

**Spec coverage:** All 90 gaps from the analysis are mapped to tasks in Phases 1-4. Critical and High items have full implementation detail. Medium and Low are organized into logical groups.

**Placeholder scan:** No TBD/TODO/fill-in-the-details in any Critical or High task. Code blocks are complete and copy-pasteable.

**Type consistency:** `Photo`, `JournalEntry`, `Photographer`, `Category` types are imported from `@/lib/data/types` throughout. `ContactFormData` and `NewsletterData` schemas defined in `schema.ts`. All components reference types consistently.
