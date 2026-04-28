# LUMEN — Fine Art Photography

A luxury fine-art photography blog and gallery. Production-grade Next.js 16 template.

## Tech Stack

- **Framework**: Next.js 16 (App Router, RSC, Turbopack)
- **Styling**: Tailwind CSS v4, shadcn/ui (base-nova)
- **Icons**: Phosphor Icons
- **Animation**: GSAP + CSS
- **Testing**: Playwright, Vitest, axe-core
- **Validation**: Zod

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Run lint
npm run lint

# Run unit tests
npx vitest run

# Run E2E tests
npx playwright test
```

## Project Structure

```
src/
├── app/            # Next.js App Router pages and API routes
│   ├── @modal/     # Parallel route for lightbox
│   ├── api/        # API route handlers
│   └── */          # Page routes
├── components/
│   ├── lumen/      # Feature components
│   └── ui/         # shadcn/ui primitives
└── lib/
    ├── data/       # Data layer (photos, journal, photographers, categories)
    └── utils.ts    # cn() utility
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `NEXT_PUBLIC_SITE_URL` — Site URL for metadata, sitemap, and RSS

## License

Proprietary. All rights reserved.
