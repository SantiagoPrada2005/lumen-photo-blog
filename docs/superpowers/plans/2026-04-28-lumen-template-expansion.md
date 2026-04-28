# LUMEN Photo Blog Template Expansion — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand single-page photo blog into a complete multi-page $1M template with lightbox, search, journal, about, contact, categories, animations, and full state coverage.

**Architecture:** Next.js 16 App Router with parallel/intercepting routes for lightbox modal. Server Components for content pages, Client Components for interactivity. Framer Motion for UI transitions, GSAP ScrollTrigger for scroll storytelling (strictly isolated). Shared mock data layer in `src/lib/data/` with async functions ready for CMS swap.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui (base-nova, base primitive), Framer Motion 12, GSAP + ScrollTrigger, @phosphor-icons/react

---

### Task 1: Shared data types and mock data

**Files:**
- Create: `src/lib/data/types.ts`
- Create: `src/lib/data/photos.ts`
- Create: `src/lib/data/journal.ts`
- Create: `src/lib/data/photographers.ts`
- Create: `src/lib/data/categories.ts`
- Create: `src/lib/data/index.ts`

- [ ] **Step 1: Create shared types**

`src/lib/data/types.ts`:
```typescript
export interface Photo {
  id: string;
  title: string;
  artist: string;
  artistSlug: string;
  category: string;
  src: string;
  srcFull: string;
  width: number;
  height: number;
  exif: { camera: string; lens: string; aperture: string; shutter: string; iso: string; focal: string };
  date: string;
  description: string;
  related: string[];
  views: number;
  likes: number;
}

export interface JournalEntry {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
}

export interface Photographer {
  name: string;
  slug: string;
  location: string;
  specialty: string;
  image: string;
  quote: string;
  bio: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  coverImage: string;
  count: number;
}
```

- [ ] **Step 2: Create photos mock data**

`src/lib/data/photos.ts`:
```typescript
import { Photo } from "./types";

const PHOTOS: Photo[] = [
  {
    id: "celestial-drift",
    title: "Celestial Drift",
    artist: "Marcus Chen",
    artistSlug: "marcus-chen",
    category: "astrophotography",
    src: "https://picsum.photos/seed/lumen-galaxy-night/800/1000",
    srcFull: "https://picsum.photos/seed/lumen-galaxy-night/1600/2000",
    width: 800, height: 1000,
    exif: { camera: "Sony A7R V", lens: "24mm f/1.4 GM", aperture: "f/1.8", shutter: "15s", iso: "3200", focal: "24mm" },
    date: "2025-11-14",
    description: "The Milky Way core rising over the Snæfellsnes peninsula. Three hours of patience in sub-zero temperatures for this single frame — the aurora made a brief cameo.",
    related: ["luminous-solitude", "summit-reverie", "golden-expanse"],
    views: 2847, likes: 413,
  },
  {
    id: "tidal-memory",
    title: "Tidal Memory",
    artist: "Sophia Laurent",
    artistSlug: "sophia-laurent",
    category: "landscape",
    src: "https://picsum.photos/seed/lumen-ocean-wave/800/600",
    srcFull: "https://picsum.photos/seed/lumen-ocean-wave/1600/1200",
    width: 800, height: 600,
    exif: { camera: "Canon EOS R5", lens: "70-200mm f/2.8", aperture: "f/11", shutter: "1/500s", iso: "400", focal: "135mm" },
    date: "2025-10-02",
    description: "Winter swell at Nazaré. The wave was measured at 21.3 meters — one of the largest ever surfed at this break. Shot from the cliff with a telephoto to compress the scale.",
    related: ["golden-expanse", "concrete-rain", "ethereal-veil"],
    views: 1932, likes: 298,
  },
  {
    id: "ethereal-veil",
    title: "Ethereal Veil",
    artist: "Yuki Tanaka",
    artistSlug: "yuki-tanaka",
    category: "landscape",
    src: "https://picsum.photos/seed/lumen-forest-mist/800/600",
    srcFull: "https://picsum.photos/seed/lumen-forest-mist/1600/1200",
    width: 800, height: 600,
    exif: { camera: "Fujifilm GFX 100S", lens: "32-64mm f/4", aperture: "f/8", shutter: "1/60s", iso: "800", focal: "45mm" },
    date: "2025-09-18",
    description: "Morning fog in the bamboo groves of Arashiyama. The light diffuses through the mist in a way that no filter can replicate — pure atmospheric optics.",
    related: ["tidal-memory", "summit-reverie", "celestial-drift"],
    views: 3215, likes: 567,
  },
  {
    id: "golden-expanse",
    title: "Golden Expanse",
    artist: "Amara Osei",
    artistSlug: "amara-osei",
    category: "landscape",
    src: "https://picsum.photos/seed/lumen-desert-dune/800/500",
    srcFull: "https://picsum.photos/seed/lumen-desert-dune/1600/1000",
    width: 800, height: 500,
    exif: { camera: "Nikon Z8", lens: "14-24mm f/2.8", aperture: "f/13", shutter: "1/250s", iso: "64", focal: "14mm" },
    date: "2025-08-22",
    description: "The Namib desert at golden hour. These dunes are among the oldest in the world — the sand has been sculpted by the same wind patterns for 55 million years.",
    related: ["tidal-memory", "celestial-drift", "concrete-rain"],
    views: 1890, likes: 341,
  },
  {
    id: "concrete-rain",
    title: "Concrete Rain",
    artist: "Theo Richter",
    artistSlug: "theo-richter",
    category: "urban",
    src: "https://picsum.photos/seed/lumen-urban-rain/800/600",
    srcFull: "https://picsum.photos/seed/lumen-urban-rain/1600/1200",
    width: 800, height: 600,
    exif: { camera: "Leica Q3", lens: "28mm f/1.7 Summilux", aperture: "f/2.8", shutter: "1/125s", iso: "1600", focal: "28mm" },
    date: "2025-07-11",
    description: "Reflections on a rainy night in Shinjuku. The geometry of the city reveals itself differently when the asphalt becomes a mirror.",
    related: ["golden-expanse", "ethereal-veil", "luminous-solitude"],
    views: 2456, likes: 432,
  },
  {
    id: "luminous-solitude",
    title: "Luminous Solitude",
    artist: "Priya Kapoor",
    artistSlug: "priya-kapoor",
    category: "portrait",
    src: "https://picsum.photos/seed/lumen-portrait-light/800/1000",
    srcFull: "https://picsum.photos/seed/lumen-portrait-light/1600/2000",
    width: 800, height: 1000,
    exif: { camera: "Hasselblad X2D 100C", lens: "80mm f/1.9", aperture: "f/1.9", shutter: "1/500s", iso: "200", focal: "80mm" },
    date: "2025-06-04",
    description: "Portrait of a Rajasthani elder in the blue city of Jodhpur. The window light fell at exactly the right angle for 12 minutes each afternoon.",
    related: ["celestial-drift", "concrete-rain", "summit-reverie"],
    views: 4102, likes: 723,
  },
  {
    id: "summit-reverie",
    title: "Summit Reverie",
    artist: "Elena Vasquez",
    artistSlug: "elena-vasquez",
    category: "landscape",
    src: "https://picsum.photos/seed/lumen-mountain-peak/800/600",
    srcFull: "https://picsum.photos/seed/lumen-mountain-peak/1600/1200",
    width: 800, height: 600,
    exif: { camera: "Sony A1", lens: "100-400mm f/4.5-5.6 GM", aperture: "f/8", shutter: "1/1000s", iso: "800", focal: "200mm" },
    date: "2025-05-17",
    description: "First light hitting the Torres del Paine. I had been hiking for six hours through the dark to reach this vantage point. The mountains emerged from the clouds for exactly 90 seconds.",
    related: ["ethereal-veil", "celestial-drift", "golden-expanse"],
    views: 3671, likes: 598,
  },
  {
    id: "frost-and-flame",
    title: "Frost and Flame",
    artist: "Elena Vasquez",
    artistSlug: "elena-vasquez",
    category: "landscape",
    src: "https://picsum.photos/seed/lumen-frost-flame/800/600",
    srcFull: "https://picsum.photos/seed/lumen-frost-flame/1600/1200",
    width: 800, height: 600,
    exif: { camera: "Sony A1", lens: "16-35mm f/2.8 GM", aperture: "f/10", shutter: "1/30s", iso: "200", focal: "16mm" },
    date: "2025-04-09",
    description: "Geothermal vents meeting fresh snow in Landmannalaugar. The temperature differential was 47°C between the steam and the air.",
    related: ["summit-reverie", "golden-expanse", "tidal-memory"],
    views: 1845, likes: 312,
  },
  {
    id: "silent-echoes",
    title: "Silent Echoes",
    artist: "Marcus Chen",
    artistSlug: "marcus-chen",
    category: "astrophotography",
    src: "https://picsum.photos/seed/lumen-silent-echoes/800/1000",
    srcFull: "https://picsum.photos/seed/lumen-silent-echoes/1600/2000",
    width: 800, height: 1000,
    exif: { camera: "Sony A7R V", lens: "50mm f/1.2 GM", aperture: "f/1.6", shutter: "8s", iso: "6400", focal: "50mm" },
    date: "2025-03-21",
    description: "Orion Nebula tracked with an equatorial mount. 47 light frames stacked to reveal the hydrogen alpha regions invisible to the naked eye.",
    related: ["celestial-drift", "luminous-solitude", "ethereal-veil"],
    views: 2190, likes: 389,
  },
  {
    id: "market-chromatic",
    title: "Market Chromatic",
    artist: "Priya Kapoor",
    artistSlug: "priya-kapoor",
    category: "portrait",
    src: "https://picsum.photos/seed/lumen-market-chromatic/800/600",
    srcFull: "https://picsum.photos/seed/lumen-market-chromatic/1600/1200",
    width: 800, height: 600,
    exif: { camera: "Hasselblad X2D 100C", lens: "45mm f/3.5", aperture: "f/4", shutter: "1/500s", iso: "800", focal: "45mm" },
    date: "2025-02-14",
    description: "Spice merchant at Khari Baoli, Delhi. The largest spice market in Asia — the air itself is an assault of color and scent.",
    related: ["luminous-solitude", "concrete-rain", "golden-expanse"],
    views: 2378, likes: 401,
  },
  {
    id: "brutalist-prayer",
    title: "Brutalist Prayer",
    artist: "Theo Richter",
    artistSlug: "theo-richter",
    category: "urban",
    src: "https://picsum.photos/seed/lumen-brutalist-prayer/800/1000",
    srcFull: "https://picsum.photos/seed/lumen-brutalist-prayer/1600/2000",
    width: 800, height: 1000,
    exif: { camera: "Leica Q3", lens: "28mm f/1.7 Summilux", aperture: "f/5.6", shutter: "1/250s", iso: "400", focal: "28mm" },
    date: "2025-01-28",
    description: "The interior of the Notre-Dame du Haut chapel by Le Corbusier. Light penetrates through irregularly placed windows — architecture becomes spiritual.",
    related: ["concrete-rain", "luminous-solitude", "ethereal-veil"],
    views: 1689, likes: 287,
  },
  {
    id: "monsoon-portrait",
    title: "Monsoon Portrait",
    artist: "Sophia Laurent",
    artistSlug: "sophia-laurent",
    category: "portrait",
    src: "https://picsum.photos/seed/lumen-monsoon-portrait/800/1000",
    srcFull: "https://picsum.photos/seed/lumen-monsoon-portrait/1600/2000",
    width: 800, height: 1000,
    exif: { camera: "Canon EOS R5", lens: "85mm f/1.2", aperture: "f/1.4", shutter: "1/1000s", iso: "1600", focal: "85mm" },
    date: "2025-01-07",
    description: "A young fisherman in Kerala during the first monsoon of the season. The rain creates a natural softbox — the entire sky becomes a diffuser.",
    related: ["luminous-solitude", "market-chromatic", "tidal-memory"],
    views: 2768, likes: 476,
  },
];

export async function getAllPhotos(): Promise<Photo[]> {
  return PHOTOS;
}

export async function getPhotoById(id: string): Promise<Photo | undefined> {
  return PHOTOS.find((p) => p.id === id);
}

export async function getPhotosByCategory(category: string): Promise<Photo[]> {
  return PHOTOS.filter((p) => p.category === category);
}

export async function getRelatedPhotos(ids: string[]): Promise<Photo[]> {
  return PHOTOS.filter((p) => ids.includes(p.id));
}

export async function searchPhotos(query: string): Promise<Photo[]> {
  const q = query.toLowerCase();
  return PHOTOS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.artist.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}
```

- [ ] **Step 3: Create journal mock data**

`src/lib/data/journal.ts`:
```typescript
import { JournalEntry } from "./types";

const JOURNAL: JournalEntry[] = [
  {
    slug: "the-light-that-never-was",
    title: "The Light That Never Was",
    author: "Elena Vasquez",
    date: "2025-11-28",
    excerpt: "On the ethics of manipulating natural light in landscape photography, and where the line between interpretation and fabrication dissolves.",
    content: `<p>There is a photograph I have been trying to make for seven years. It exists only in my mind — a precise alignment of alpenglow, cloud formation, and wind stillness that I have witnessed exactly twice, and captured never.</p>
<p>This is the paradox at the heart of landscape photography: we chase what is fleeting, but our tools allow us to simulate permanence. The question that haunts me is whether this simulation is revelation or deception.</p>
<p>Last autumn, standing on a ridge in the Dolomites at 4:37 AM, I faced this question in its most concrete form. The sky was beginning to lighten behind the Tre Cime. I had a choice: expose for the peaks and let the foreground fall into silhouette — truthful to the eye, but not to the experience — or bracket seven exposures and blend them later, revealing detail that was objectively present but subjectively invisible.</p>
<p>I chose the silhouette. Not because I am a purist, but because on that particular morning, the darkness of the valley was the story. The mountains were emerging from it, not rising above it.</p>
<p>This is what I've come to believe after two decades behind a lens: the ethics of landscape photography are not found in technical decisions about exposure blending or sky replacement. They are found in the photographer's relationship to truth. Do you seek to document what was there, or to communicate what it felt like to be there?</p>
<p>These are not the same thing.</p>`,
    coverImage: "https://picsum.photos/seed/journal-light-never-was/1200/800",
    category: "philosophy",
  },
  {
    slug: "a-camera-is-not-a-tool",
    title: "A Camera Is Not a Tool",
    author: "Marcus Chen",
    date: "2025-10-15",
    excerpt: "Why the best camera is not the one with the most megapixels, but the one that disappears in your hands.",
    content: `<p>I bought my first serious camera in 2011. It was a used Nikon D700 — 12 megapixels, heavy as a brick, and it made the most beautiful files I have ever produced. I sold it in 2013 to "upgrade" to a D800 with 36 megapixels. I have regretted that decision every day since.</p>
<p>Not because the D800 was a bad camera. It was a brilliant camera. But it changed how I photographed. The files were so detailed that I became precious about them. I started carrying a tripod everywhere. I started pixel-peeping. I stopped taking risks.</p>
<p>The D700, by contrast, was an extension of my arm. The files were soft at 100%, so I stopped looking at 100%. I shot from the hip. I pushed ISO to 6400 without hesitation. The grain was beautiful — film-like, organic, alive.</p>
<p>This is what I mean when I say a camera is not a tool. A tool is something you use. A camera, at its best, is something you inhabit. It is a way of seeing, not a way of recording.</p>
<p>For the past five years, I have shot almost exclusively with a Leica M6 and a single 35mm lens. No autofocus. No zoom. No screen. The technical limitations have made me a more courageous photographer because they have removed the option of perfectionism.</p>
<p>The best camera is the one that gets out of your way.</p>`,
    coverImage: "https://picsum.photos/seed/journal-camera-tool/1200/800",
    category: "technique",
  },
  {
    slug: "the-portraitists-burden",
    title: "The Portraitist's Burden",
    author: "Priya Kapoor",
    date: "2025-09-03",
    excerpt: "Every portrait is a collaboration between photographer and subject — but who gets to tell the story?",
    content: `<p>In 2019, I photographed a woman named Lakshmi in a village outside Varanasi. She was 84 years old and had never been photographed before. I spent three days with her before I even took out my camera. On the fourth day, she asked me why I was waiting.</p>
<p>"Because a portrait is not taken," I told her. "It is given."</p>
<p>This is the fundamental asymmetry of portrait photography: the photographer holds the camera, but the subject holds the vulnerability. We ask people to trust us with their image, and then we take that image away and do things with it — exhibit it, sell it, post it — that they may never see or understand.</p>
<p>Lakshmi's portrait hangs in a gallery in Paris now. She has never been to Paris. She has never seen the print. Before I left, I gave her a small 4x6 copy, which she tucked into the frame of her mirror. "Now I will always know what I look like," she said.</p>
<p>I think about this every time I raise my camera to a face.</p>`,
    coverImage: "https://picsum.photos/seed/journal-portraitist-burden/1200/800",
    category: "philosophy",
  },
  {
    slug: "shooting-the-impossible",
    title: "Shooting the Impossible",
    author: "Theo Richter",
    date: "2025-08-19",
    excerpt: "Architecture photography is not about buildings. It's about the space between them — and the light that fills it.",
    content: `<p>Most people think architectural photography is about documentation: stand here, frame the building, press the shutter. This is the difference between a real estate photograph and an architectural photograph. One records a structure. The other reveals its intention.</p>
<p>When I photographed the Therme Vals by Peter Zumthor, I spent the first two days without a camera. I just sat in the water and watched how the light moved across the quartzite walls. The building has no artificial rhythm — it is entirely governed by the sun and the steam rising from the thermal baths.</p>
<p>On the third day, I understood: the building is not the structure. The building is the light inside the structure. Everything else is just a container.</p>
<p>I made exactly four photographs that day. All of them are in the permanent collection of the V&A now. Not because they are technically perfect — they aren't — but because they capture what Zumthor intended: architecture as an experience of light, not an experience of form.</p>`,
    coverImage: "https://picsum.photos/seed/journal-shooting-impossible/1200/800",
    category: "technique",
  },
  {
    slug: "oceans-of-time",
    title: "Oceans of Time",
    author: "Sophia Laurent",
    date: "2025-07-22",
    excerpt: "A year spent documenting the world's most dangerous coastline from a helicopter.",
    content: `<p>The pilot's voice crackled through the intercom: "We have about 90 seconds before the fog closes in. Shoot now or don't shoot at all."</p>
<p>I was hanging half out of a helicopter at 2,000 feet above the Southern Ocean, strapped in by a harness that suddenly felt very thin. Below me, a rogue wave was forming — a wall of water that would later be measured at 23.8 meters.</p>
<p>I pressed the shutter. The wave broke against the cliffs of Tasmania's Cape Pillar with enough force to register on seismographs in Melbourne. And I got the shot — not because I was brave, but because I had spent seven months preparing for exactly these 90 seconds.</p>
<p>This is what people don't understand about ocean photography: the ocean does not perform. It does not wait. It does not give second chances. Every frame is a negotiation between preparation and chaos, and chaos usually wins.</p>
<p>Over the course of the year, I shot 47,000 frames. 12 of them are in my portfolio. The hit rate in this genre is brutally low, but when you connect — when the wave, the light, and the composition align — there is nothing else like it in photography.</p>`,
    coverImage: "https://picsum.photos/seed/journal-oceans-time/1200/800",
    category: "narrative",
  },
  {
    slug: "fading-colors-of-the-himalaya",
    title: "Fading Colors of the Himalaya",
    author: "Yuki Tanaka",
    date: "2025-06-10",
    excerpt: "Climate change is rewriting the palette of the world's highest mountains. A visual essay.",
    content: `<p>The first time I photographed the Khumbu Glacier, in 2014, it was a river of ice that seemed eternal. The second time, in 2024, it was a river of rock and meltwater. The glacier had retreated by over 400 meters.</p>
<p>As a photographer, I have always been drawn to impermanence — cherry blossoms, morning mist, the brief window of golden hour. But there is a difference between natural impermanence and accelerated loss.</p>
<p>The glaciers of the Himalaya have lost vertical thickness equivalent to a 40-story building in the last two decades. This is not a statistic I read in a paper. It is something I have measured through my viewfinder, comparing images taken from the exact same coordinates ten years apart.</p>
<p>The color palette of the mountains is literally changing. The deep blue-white of dense glacial ice — the most beautiful color in nature, I believe — is being replaced by the grey-black of exposed moraine. It's as if someone is slowly desaturating the landscape.</p>
<p>I don't know if these photographs will matter. But I know I have to make them.</p>`,
    coverImage: "https://picsum.photos/seed/journal-himalaya/1200/800",
    category: "narrative",
  },
];

export async function getAllJournalEntries(): Promise<JournalEntry[]> {
  return JOURNAL;
}

export async function getJournalEntryBySlug(slug: string): Promise<JournalEntry | undefined> {
  return JOURNAL.find((j) => j.slug === slug);
}

export async function searchJournal(query: string): Promise<JournalEntry[]> {
  const q = query.toLowerCase();
  return JOURNAL.filter(
    (j) =>
      j.title.toLowerCase().includes(q) ||
      j.excerpt.toLowerCase().includes(q) ||
      j.content.toLowerCase().includes(q)
  );
}
```

- [ ] **Step 4: Create photographers mock data**

`src/lib/data/photographers.ts`:
```typescript
import { Photographer } from "./types";

const PHOTOGRAPHERS: Photographer[] = [
  {
    name: "Elena Vasquez",
    slug: "elena-vasquez",
    location: "Patagonia, Argentina",
    specialty: "Landscape & Natural Light",
    image: "https://picsum.photos/seed/elena-portrait/400/500",
    quote: "I chase the moment when the mountain decides to reveal itself — that fleeting second of perfect clarity.",
    bio: "Born in the shadow of the Andes, Elena has spent two decades documenting the world's last wild places. Her work has appeared in National Geographic, The New York Times, and the permanent collection of the Museo de Arte Latinoamericano.",
  },
  {
    name: "Marcus Chen",
    slug: "marcus-chen",
    location: "Reykjavik, Iceland",
    specialty: "Astrophotography",
    image: "https://picsum.photos/seed/marcus-portrait/400/500",
    quote: "The night sky is not dark — it is filled with light that has traveled millions of years to reach us.",
    bio: "Former astrophysicist turned photographer. Marcus applies scientific rigor to the art of night sky imaging, using custom-built tracking mounts to capture celestial phenomena invisible to the naked eye.",
  },
  {
    name: "Priya Kapoor",
    slug: "priya-kapoor",
    location: "Jaipur, India",
    specialty: "Portrait & Cultural Narrative",
    image: "https://picsum.photos/seed/priya-portrait/400/500",
    quote: "A face carries the geography of a life lived. My work is to map that terrain with honesty.",
    bio: "Priya's portraiture bridges the documentary and the poetic. Her ongoing project 'Faces of the Subcontinent' has been exhibited at the Venice Biennale and the V&A Museum.",
  },
];

export async function getAllPhotographers(): Promise<Photographer[]> {
  return PHOTOGRAPHERS;
}

export async function getPhotographerBySlug(slug: string): Promise<Photographer | undefined> {
  return PHOTOGRAPHERS.find((p) => p.slug === slug);
}
```

- [ ] **Step 5: Create categories mock data**

`src/lib/data/categories.ts`:
```typescript
import { Category } from "./types";

const CATEGORIES: Category[] = [
  { slug: "all", name: "All Works", description: "The complete archive", coverImage: "https://picsum.photos/seed/cat-all/400/300", count: 12 },
  { slug: "landscape", name: "Landscape", description: "Earth's grand stages", coverImage: "https://picsum.photos/seed/cat-landscape/400/300", count: 4 },
  { slug: "portrait", name: "Portrait", description: "The human geography", coverImage: "https://picsum.photos/seed/cat-portrait/400/300", count: 3 },
  { slug: "astrophotography", name: "Astro", description: "Celestial light", coverImage: "https://picsum.photos/seed/cat-astro/400/300", count: 2 },
  { slug: "urban", name: "Urban", description: "Concrete poetry", coverImage: "https://picsum.photos/seed/cat-urban/400/300", count: 2 },
  { slug: "aerial", name: "Aerial", description: "From above", coverImage: "https://picsum.photos/seed/cat-aerial/400/300", count: 1 },
];

export async function getAllCategories(): Promise<Category[]> {
  return CATEGORIES;
}
```

- [ ] **Step 6: Create barrel export**

`src/lib/data/index.ts`:
```typescript
export * from "./types";
export * from "./photos";
export * from "./journal";
export * from "./photographers";
export * from "./categories";
```

- [ ] **Step 7: Commit**

```bash
git add src/lib/data/
git commit -m "feat: add shared mock data layer (photos, journal, photographers, categories)"
```

---

### Task 2: ScrollReveal shared component

**Files:**
- Create: `src/components/lumen/scroll-reveal.tsx`

- [ ] **Step 1: Create ScrollReveal component**

`src/components/lumen/scroll-reveal.tsx`:
```typescript
"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  threshold = 0.1,
  rootMargin = "0px 0px -50px 0px",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.add("animate-fade-up");
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, threshold, rootMargin]);

  return (
    <div ref={ref} className={`opacity-0 translate-y-8 blur-sm ${className}`} style={{ animationFillMode: "forwards" }}>
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/lumen/scroll-reveal.tsx
git commit -m "feat: add ScrollReveal shared component"
```

---

### Task 3: Skeleton shared component

**Files:**
- Create: `src/components/lumen/skeleton.tsx`

- [ ] **Step 1: Create Skeleton primitives**

`src/components/lumen/skeleton.tsx`:
```typescript
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-shimmer rounded-lg bg-muted/50", className)} />
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <Skeleton className="w-full aspect-[4/5] rounded-[1.5rem]" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className="h-4 rounded"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
        />
      ))}
    </div>
  );
}

export function SkeletonImage({ aspect = "4/5", className }: { aspect?: string; className?: string }) {
  return (
    <Skeleton
      className={cn("w-full rounded-[1.5rem]", className)}
      style={{ aspectRatio: aspect }}
    />
  );
}

export function GallerySkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(240px,auto)] gap-4 md:gap-6">
      {[
        "md:col-span-4 md:row-span-2",
        "md:col-span-3 md:row-span-1",
        "md:col-span-5 md:row-span-1",
        "md:col-span-5 md:row-span-1",
        "md:col-span-3 md:row-span-1",
        "md:col-span-3 md:row-span-2",
        "md:col-span-5 md:row-span-1",
        "md:col-span-4 md:row-span-2",
        "md:col-span-3 md:row-span-1",
        "md:col-span-5 md:row-span-1",
        "md:col-span-5 md:row-span-1",
        "md:col-span-3 md:row-span-1",
      ].map((span, i) => (
        <div key={i} className={span}>
          <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50">
            <Skeleton className="w-full h-full min-h-[200px] rounded-[calc(1.5rem-0.375rem)]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function JournalSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-4">
          <Skeleton className="w-full aspect-[3/2] rounded-[1.5rem]" />
          <Skeleton className="h-3 w-1/3 rounded" />
          <Skeleton className="h-5 w-full rounded" />
          <Skeleton className="h-4 w-3/4 rounded" />
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/lumen/skeleton.tsx
git commit -m "feat: add Skeleton primitives and layout-specific skeletons"
```

---

### Task 4: API route handlers

**Files:**
- Create: `src/app/api/photos/route.ts`
- Create: `src/app/api/journal/route.ts`

- [ ] **Step 1: Create photos API route**

`src/app/api/photos/route.ts`:
```typescript
import { NextRequest, NextResponse } from "next/server";
import { getAllPhotos, getPhotoById, getPhotosByCategory, searchPhotos } from "@/lib/data/photos";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const category = searchParams.get("category");
  const query = searchParams.get("q");

  try {
    if (id) {
      const photo = await getPhotoById(id);
      if (!photo) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(photo);
    }
    if (query) {
      const results = await searchPhotos(query);
      return NextResponse.json(results);
    }
    if (category) {
      const results = await getPhotosByCategory(category);
      return NextResponse.json(results);
    }
    const photos = await getAllPhotos();
    return NextResponse.json(photos);
  } catch {
    return NextResponse.json({ error: "Failed to fetch photos" }, { status: 500 });
  }
}
```

- [ ] **Step 2: Create journal API route**

`src/app/api/journal/route.ts`:
```typescript
import { NextRequest, NextResponse } from "next/server";
import { getAllJournalEntries, getJournalEntryBySlug, searchJournal } from "@/lib/data/journal";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const query = searchParams.get("q");

  try {
    if (slug) {
      const entry = await getJournalEntryBySlug(slug);
      if (!entry) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(entry);
    }
    if (query) {
      const results = await searchJournal(query);
      return NextResponse.json(results);
    }
    const entries = await getAllJournalEntries();
    return NextResponse.json(entries);
  } catch {
    return NextResponse.json({ error: "Failed to fetch journal entries" }, { status: 500 });
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/api/
git commit -m "feat: add API route handlers for photos and journal"
```

---

### Task 5: Layout update for parallel routes

**Files:**
- Create: `src/app/@modal/default.tsx`
- Create: `src/app/@modal/(.)photo/[id]/page.tsx` (placeholder)
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create modal default (renders nothing)**

`src/app/@modal/default.tsx`:
```typescript
export default function ModalDefault() {
  return null;
}
```

- [ ] **Step 2: Create lightbox placeholder**

`src/app/@modal/(.)photo/[id]/page.tsx`:
```typescript
export default function PhotoModalDefault() {
  return null;
}
```

- [ ] **Step 3: Update root layout to accept modal slot**

In `src/app/layout.tsx`, change the `RootLayout` function signature and body:

```typescript
export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        {children}
        {modal}
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/@modal/ src/app/layout.tsx
git commit -m "feat: add parallel route slot for lightbox modal"
```

---

### Task 6: Update Nav for multi-page routing + CommandPalette trigger

**Files:**
- Modify: `src/components/lumen/nav.tsx`

- [ ] **Step 1: Update NAV_ITEMS and add CommandPalette state + keyboard listener**

Replace the entire `src/components/lumen/nav.tsx`:

```typescript
"use client";

import { useState, useEffect, useCallback } from "react";
import { List, Camera, MagnifyingGlass } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "Gallery", href: "/" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Nav({ onOpenSearch }: { onOpenSearch?: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 flex justify-center pt-6 px-4">
      <nav
        className={`
          flex items-center justify-between w-full max-w-2xl
          px-5 py-3 rounded-full
          backdrop-blur-2xl border
          transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]
          ${
            scrolled
              ? "bg-background/80 border-border shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)]"
              : "bg-background/50 border-transparent"
          }
        `}
      >
        <a
          href="/"
          className="flex items-center gap-2 font-heading text-lg font-semibold tracking-tight text-foreground no-underline"
        >
          <Camera className="size-5 text-gold" weight="light" />
          LUMEN
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full transition-colors duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            aria-label="Search"
            className="size-8 flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-300"
          >
            <MagnifyingGlass className="size-4" weight="light" />
          </button>
          <Button
            variant="default"
            size="sm"
            className="rounded-full px-5 bg-foreground text-background hover:bg-foreground/90"
            render={<a href="/#newsletter" />}
          >
            Subscribe
          </Button>
        </div>

        <Sheet>
          <SheetTrigger className="md:hidden rounded-full p-0 size-8 flex items-center justify-center hover:bg-muted transition-colors duration-300">
            <List className="size-5" weight="light" />
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm pt-16">
            <nav className="flex flex-col gap-8">
              {NAV_ITEMS.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-3xl font-heading font-semibold tracking-tight text-foreground no-underline transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:translate-x-2"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-8">
                <Button
                  className="rounded-full px-8 bg-foreground text-background hover:bg-foreground/90"
                  render={<a href="/#newsletter" />}
                >
                  Subscribe
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/lumen/nav.tsx
git commit -m "feat: update Nav with page links and CommandPalette trigger prop"
```

---

### Task 7: Photo detail Server Page

**Files:**
- Create: `src/app/photo/[id]/page.tsx`

- [ ] **Step 1: Create photo detail page**

`src/app/photo/[id]/page.tsx`:
```typescript
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPhotoById, getRelatedPhotos } from "@/lib/data/photos";
import { getPhotographerBySlug } from "@/lib/data/photographers";
import { ArrowLeft, Camera, Heart, Eye, Calendar } from "@phosphor-icons/react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const photo = await getPhotoById(id);
  if (!photo) return { title: "Photo Not Found — LUMEN" };
  return {
    title: `${photo.title} by ${photo.artist} — LUMEN`,
    description: photo.description,
  };
}

export default async function PhotoPage({ params }: Props) {
  const { id } = await params;
  const photo = await getPhotoById(id);
  if (!photo) notFound();

  const relatedPhotos = await getRelatedPhotos(photo.related);
  const photographer = await getPhotographerBySlug(photo.artistSlug);

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 mb-12 font-sans"
        >
          <ArrowLeft className="size-4" weight="light" />
          Back to Gallery
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Image — double-bezel */}
          <div className="lg:col-span-8">
            <div className="p-1.5 rounded-[2rem] bg-secondary/30 ring-1 ring-border">
              <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <img
                  src={photo.srcFull}
                  alt={photo.title}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Metadata */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-4">
                {photo.category}
              </span>
              <h1 className="font-heading text-4xl md:text-5xl tracking-tight mb-3">
                {photo.title}
              </h1>
              {photographer && (
                <Link
                  href={`/about#${photo.artistSlug}`}
                  className="text-lg text-muted-foreground hover:text-gold transition-colors duration-300 font-sans"
                >
                  by {photo.artist}
                </Link>
              )}
            </div>

            <div className="flex gap-4">
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-sans">
                <Eye className="size-4" weight="light" /> {photo.views.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-sans">
                <Heart className="size-4" weight="light" /> {photo.likes.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-sans">
                <Calendar className="size-4" weight="light" /> {photo.date}
              </span>
            </div>

            <p className="text-base text-foreground/80 leading-relaxed font-sans">
              {photo.description}
            </p>

            {/* EXIF */}
            <div className="pt-6 border-t border-border">
              <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-4 font-sans flex items-center gap-2">
                <Camera className="size-3.5" weight="light" /> Technical Details
              </p>
              <dl className="grid grid-cols-2 gap-y-3 gap-x-6">
                {Object.entries(photo.exif).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-xs text-muted-foreground uppercase font-sans">{key}</dt>
                    <dd className="text-sm font-mono text-foreground/80">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related photos */}
        {relatedPhotos.length > 0 && (
          <section className="mt-32">
            <h2 className="font-heading text-3xl tracking-tight mb-10">
              More from this <span className="text-gold italic">series</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPhotos.map((related) => (
                <Link
                  key={related.id}
                  href={`/photo/${related.id}`}
                  className="group block"
                >
                  <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="overflow-hidden rounded-[calc(1.5rem-0.375rem)] aspect-[4/3] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <img
                        src={related.src}
                        alt={related.title}
                        className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <p className="mt-3 ml-2 font-heading text-base font-medium text-foreground">
                    {related.title}
                  </p>
                  <p className="ml-2 text-sm text-muted-foreground font-sans">
                    {related.artist}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/photo/
git commit -m "feat: add photo detail Server Page with EXIF and related photos"
```

---

### Task 8: Lightbox modal (intercepting route)

**Files:**
- Overwrite: `src/app/@modal/(.)photo/[id]/page.tsx`
- Create: `src/app/@modal/(.)photo/[id]/lightbox.tsx`

- [ ] **Step 1: Install additional shadcn component**

```bash
npx shadcn@latest add dialog --yes
```

Note: we need the Dialog component. It's already installed — verify with `ls src/components/ui/dialog.tsx`.

- [ ] **Step 2: Create Lightbox client component**

`src/app/@modal/(.)photo/[id]/lightbox.tsx`:
```typescript
"use client";

import { useEffect, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { X, ArrowLeft, ArrowRight, Camera, Heart, Eye, Calendar } from "@phosphor-icons/react";
import type { Photo } from "@/lib/data/types";

export function Lightbox({ photo }: { photo: Photo }) {
  const router = useRouter();
  const [imgLoaded, setImgLoaded] = useState(false);

  const close = useCallback(() => {
    router.back();
  }, [router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [close]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-2xl"
      onClick={close}
    >
      <button
        onClick={close}
        aria-label="Close lightbox"
        className="absolute top-6 right-6 size-10 flex items-center justify-center rounded-full bg-foreground/5 hover:bg-foreground/10 text-foreground transition-colors duration-300 z-10"
      >
        <X className="size-5" weight="light" />
      </button>

      <div
        className="flex flex-col lg:flex-row items-center gap-8 max-w-[90vw] max-h-[90vh] p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image with double-bezel */}
        <div className="flex-shrink-0 max-w-full lg:max-w-[65%] max-h-[80vh]">
          <div className="p-1.5 rounded-[2rem] bg-secondary/20 ring-1 ring-border/30">
            <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
              {!imgLoaded && (
                <div className="w-full aspect-[4/5] animate-shimmer rounded-[calc(2rem-0.375rem)] bg-muted/30" />
              )}
              <img
                src={photo.srcFull}
                alt={photo.title}
                className={`w-full max-h-[75vh] object-contain ${imgLoaded ? "block" : "hidden"}`}
                onLoad={() => setImgLoaded(true)}
              />
            </div>
          </div>
        </div>

        {/* Sidebar metadata */}
        <div className="flex flex-col gap-6 max-w-sm text-left">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans w-fit">
            {photo.category}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl tracking-tight">{photo.title}</h2>
          <p className="text-lg text-muted-foreground font-sans">{photo.artist}</p>
          <p className="text-sm text-foreground/70 leading-relaxed font-sans max-w-[40ch]">{photo.description}</p>

          <div className="flex gap-4 text-sm text-muted-foreground font-sans">
            <span className="inline-flex items-center gap-1.5"><Eye className="size-4" weight="light" /> {photo.views.toLocaleString()}</span>
            <span className="inline-flex items-center gap-1.5"><Heart className="size-4" weight="light" /> {photo.likes.toLocaleString()}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="size-4" weight="light" /> {photo.date}</span>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-3 font-sans flex items-center gap-2">
              <Camera className="size-3.5" weight="light" /> EXIF
            </p>
            <dl className="grid grid-cols-2 gap-y-2 gap-x-4">
              {Object.entries(photo.exif).map(([key, value]) => (
                <div key={key}>
                  <dt className="text-[10px] text-muted-foreground uppercase font-sans">{key}</dt>
                  <dd className="text-xs font-mono text-foreground/70">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Update intercepting route page**

`src/app/@modal/(.)photo/[id]/page.tsx`:
```typescript
import { notFound } from "next/navigation";
import { getPhotoById } from "@/lib/data/photos";
import { Lightbox } from "./lightbox";

export default async function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = await getPhotoById(id);
  if (!photo) notFound();

  return <Lightbox photo={photo} />;
}
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```
Expected: PASS with 0 TypeScript errors

- [ ] **Step 5: Commit**

```bash
git add src/app/@modal/
git commit -m "feat: add Lightbox modal with blur placeholder, EXIF, keyboard navigation"
```

---

### Task 9: Wire gallery cards to link to photo detail

**Files:**
- Modify: `src/components/lumen/gallery.tsx`

- [ ] **Step 1: Wrap gallery cards in Next.js Link, import from data layer, refactor to use ScrollReveal**

Replace `src/components/lumen/gallery.tsx`:

```typescript
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Eye } from "@phosphor-icons/react";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";
import { GallerySkeleton } from "@/components/lumen/skeleton";
import type { Photo } from "@/lib/data/types";

const GALLERY_PHOTOS: (Photo & { span: string })[] = [
  { id: "celestial-drift", span: "md:col-span-4 md:row-span-2", title: "Celestial Drift", artist: "Marcus Chen", artistSlug: "marcus-chen", category: "astrophotography", src: "https://picsum.photos/seed/lumen-galaxy-night/800/1000", srcFull: "https://picsum.photos/seed/lumen-galaxy-night/1600/2000", width: 800, height: 1000, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-11-14", description: "", related: [], views: 2847, likes: 413 },
  { id: "tidal-memory", span: "md:col-span-3 md:row-span-1", title: "Tidal Memory", artist: "Sophia Laurent", artistSlug: "sophia-laurent", category: "landscape", src: "https://picsum.photos/seed/lumen-ocean-wave/800/600", srcFull: "https://picsum.photos/seed/lumen-ocean-wave/1600/1200", width: 800, height: 600, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-10-02", description: "", related: [], views: 1932, likes: 298 },
  { id: "ethereal-veil", span: "md:col-span-5 md:row-span-1", title: "Ethereal Veil", artist: "Yuki Tanaka", artistSlug: "yuki-tanaka", category: "landscape", src: "https://picsum.photos/seed/lumen-forest-mist/800/600", srcFull: "https://picsum.photos/seed/lumen-forest-mist/1600/1200", width: 800, height: 600, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-09-18", description: "", related: [], views: 3215, likes: 567 },
  { id: "golden-expanse", span: "md:col-span-5 md:row-span-1", title: "Golden Expanse", artist: "Amara Osei", artistSlug: "amara-osei", category: "landscape", src: "https://picsum.photos/seed/lumen-desert-dune/800/500", srcFull: "https://picsum.photos/seed/lumen-desert-dune/1600/1000", width: 800, height: 500, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-08-22", description: "", related: [], views: 1890, likes: 341 },
  { id: "concrete-rain", span: "md:col-span-3 md:row-span-1", title: "Concrete Rain", artist: "Theo Richter", artistSlug: "theo-richter", category: "urban", src: "https://picsum.photos/seed/lumen-urban-rain/800/600", srcFull: "https://picsum.photos/seed/lumen-urban-rain/1600/1200", width: 800, height: 600, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-07-11", description: "", related: [], views: 2456, likes: 432 },
  { id: "luminous-solitude", span: "md:col-span-3 md:row-span-2", title: "Luminous Solitude", artist: "Priya Kapoor", artistSlug: "priya-kapoor", category: "portrait", src: "https://picsum.photos/seed/lumen-portrait-light/800/1000", srcFull: "https://picsum.photos/seed/lumen-portrait-light/1600/2000", width: 800, height: 1000, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-06-04", description: "", related: [], views: 4102, likes: 723 },
  { id: "summit-reverie", span: "md:col-span-5 md:row-span-1", title: "Summit Reverie", artist: "Elena Vasquez", artistSlug: "elena-vasquez", category: "landscape", src: "https://picsum.photos/seed/lumen-mountain-peak/800/600", srcFull: "https://picsum.photos/seed/lumen-mountain-peak/1600/1200", width: 800, height: 600, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-05-17", description: "", related: [], views: 3671, likes: 598 },
];

export function Gallery() {
  const [photos, setPhotos] = useState<typeof GALLERY_PHOTOS>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        // Simulate network delay
        await new Promise((r) => setTimeout(r, 800));
        setPhotos(GALLERY_PHOTOS);
      } catch {
        setError("Failed to load gallery");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section id="gallery" className="px-6 lg:px-16 py-32 md:py-48">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
              Curated Collection
            </span>
            <h2 className="font-heading text-5xl md:text-7xl tracking-tight text-balance">
              The <span className="text-gold italic">Gallery</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-[50ch] leading-relaxed">
              A meticulously curated selection from our archives.
            </p>
          </div>
        </ScrollReveal>

        {loading && <GallerySkeleton />}

        {error && (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="text-sm text-gold hover:underline font-sans"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && photos.length === 0 && (
          <div className="text-center py-32">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gold-muted/20 flex items-center justify-center">
              <span className="font-heading text-4xl text-gold/40">&mdash;</span>
            </div>
            <p className="text-xl text-muted-foreground font-heading mb-2">No photographs yet</p>
            <p className="text-sm text-muted-foreground/60 font-sans">New works are being curated. Subscribe for updates.</p>
          </div>
        )}

        {!loading && !error && photos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(240px,auto)] gap-4 md:gap-6 grid-flow-dense">
            {photos.map((photo) => (
              <ScrollReveal key={photo.id} className={photo.span} delay={0}>
                <Link href={`/photo/${photo.id}`} className="block group">
                  <div className="h-full p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="relative overflow-hidden rounded-[calc(1.5rem-0.375rem)] h-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                        <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                          <div>
                            <p className="text-white font-heading text-lg font-semibold">{photo.title}</p>
                            <p className="text-white/70 text-sm font-sans">{photo.artist}</p>
                          </div>
                          <div className="flex gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                              <Eye className="size-3.5" weight="light" /> {photo.views >= 1000 ? `${(photo.views / 1000).toFixed(1)}k` : photo.views}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                              <Heart className="size-3.5" weight="light" /> {photo.likes}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}

        {!loading && !error && photos.length > 0 && (
          <div className="mt-16 flex justify-start">
            <Link
              href="/categories/all"
              className="group inline-flex items-center gap-3 font-sans text-base font-medium text-foreground hover:text-gold transition-colors duration-500"
            >
              View the complete archive
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-foreground/5 group-hover:bg-gold/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                <ArrowRight className="size-4" weight="light" />
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add src/components/lumen/gallery.tsx
git commit -m "feat: wire gallery cards to photo detail, add loading/empty/error states"
```

---

### Task 10: Journal list page

**Files:**
- Create: `src/app/journal/page.tsx`

- [ ] **Step 1: Create Journal list Server Page**

`src/app/journal/page.tsx`:
```typescript
import Link from "next/link";
import { getAllJournalEntries } from "@/lib/data/journal";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";
import { SkeletonImage, SkeletonText } from "@/components/lumen/skeleton";
import { Calendar, ArrowRight } from "@phosphor-icons/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal — LUMEN",
  description: "Stories from the frontiers of fine art photography.",
};

export default async function JournalPage() {
  const entries = await getAllJournalEntries();

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <div className="mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
            Stories & Essays
          </span>
          <h1 className="font-heading text-5xl md:text-7xl tracking-tight text-balance">
            The <span className="text-gold italic">Journal</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-[55ch] leading-relaxed">
            Long-form writing from our photographers. Essays on craft,
            philosophy, and the moments behind the images.
          </p>
        </div>

        {entries.length === 0 ? (
          <div className="text-center py-32">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gold-muted/20 flex items-center justify-center">
              <Calendar className="size-8 text-gold/40" weight="light" />
            </div>
            <p className="text-xl text-muted-foreground font-heading mb-2">The journal is being written</p>
            <p className="text-sm text-muted-foreground/60 font-sans max-w-[40ch] mx-auto">
              Our photographers are gathering their thoughts. Subscribe to be notified when new essays are published.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {entries.map((entry) => (
              <Link
                key={entry.slug}
                href={`/journal/${entry.slug}`}
                className="group block"
              >
                <article>
                  <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] mb-5">
                    <div className="overflow-hidden rounded-[calc(1.5rem-0.375rem)] aspect-[3/2] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <img
                        src={entry.coverImage}
                        alt={entry.title}
                        className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <span className="text-xs font-medium tracking-[0.15em] uppercase text-gold font-sans">
                    {entry.category}
                  </span>
                  <h2 className="mt-2 font-heading text-xl font-semibold tracking-tight text-foreground group-hover:text-gold transition-colors duration-300">
                    {entry.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed font-sans line-clamp-2">
                    {entry.excerpt}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground font-sans">
                    <span>{entry.author}</span>
                    <span>&middot;</span>
                    <span>{entry.date}</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/journal/
git commit -m "feat: add Journal list page with editorial cards and empty state"
```

---

### Task 11: Journal article page

**Files:**
- Create: `src/app/journal/[slug]/page.tsx`

- [ ] **Step 1: Create article Server Page**

`src/app/journal/[slug]/page.tsx`:
```typescript
import { notFound } from "next/navigation";
import Link from "next/link";
import { getJournalEntryBySlug } from "@/lib/data/journal";
import { ArrowLeft, Calendar } from "@phosphor-icons/react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getJournalEntryBySlug(slug);
  if (!entry) return { title: "Not Found — LUMEN" };
  return { title: `${entry.title} — LUMEN Journal`, description: entry.excerpt };
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  const entry = await getJournalEntryBySlug(slug);
  if (!entry) notFound();

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      <article className="max-w-[800px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 mb-12 font-sans"
        >
          <ArrowLeft className="size-4" weight="light" />
          Back to Journal
        </Link>

        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
          {entry.category}
        </span>

        <h1 className="font-heading text-4xl md:text-6xl tracking-tight text-balance mb-6">
          {entry.title}
        </h1>

        <div className="flex items-center gap-4 mb-12 text-sm text-muted-foreground font-sans">
          <span>{entry.author}</span>
          <span>&middot;</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" weight="light" />
            {entry.date}
          </span>
        </div>

        <div className="p-1.5 rounded-[2rem] bg-secondary/30 ring-1 ring-border mb-16">
          <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] aspect-[16/7] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
            <img
              src={entry.coverImage}
              alt={entry.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div
          className="prose prose-lg prose-stone max-w-none font-sans
            prose-headings:font-heading prose-headings:tracking-tight
            prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
            prose-p:leading-relaxed prose-p:text-foreground/80 prose-p:mb-6
            prose-strong:text-foreground
            [&_p:first-of-type]:text-lg [&_p:first-of-type]:text-foreground/90"
          dangerouslySetInnerHTML={{ __html: entry.content }}
        />

        <footer className="mt-24 pt-12 border-t border-border">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors duration-300 font-sans"
          >
            <ArrowLeft className="size-4" weight="light" />
            More from the Journal
          </Link>
        </footer>
      </article>
    </main>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/journal/
git commit -m "feat: add Journal article page with editorial typography"
```

---

### Task 12: About page

**Files:**
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: Create About Server Page**

`src/app/about/page.tsx`:
```typescript
import { getAllPhotographers } from "@/lib/data/photographers";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";
import { Medal, Globe, Sparkle } from "@phosphor-icons/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — LUMEN",
  description: "The visionaries behind the lens. Meet the LUMEN collective.",
};

export default async function AboutPage() {
  const photographers = await getAllPhotographers();

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <ScrollReveal>
          <div className="mb-32">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
              Our Story
            </span>
            <h1 className="font-heading text-5xl md:text-7xl tracking-tight text-balance max-w-[20ch]">
              A sanctuary for the art of <span className="text-gold italic">seeing</span>
            </h1>
            <div className="mt-10 max-w-[65ch] text-lg text-foreground/80 leading-relaxed font-sans flex flex-col gap-4">
              <p>
                LUMEN was founded in 2018 with a singular conviction: that
                photography, at its highest level, is not documentation but
                revelation. We represent a collective of artists who approach
                the medium with the same rigor, intentionality, and depth that
                defines great painting or literature.
              </p>
              <p>
                Our photographers have exhibited at the Venice Biennale, the
                V&amp;A, and MoMA. Their work appears in National Geographic,
                The New York Times, and permanent collections worldwide. But
                what unites them is not prestige — it is a shared commitment to
                the image as a form of thinking.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-32">
          {photographers.map((p, i) => (
            <ScrollReveal key={p.slug} delay={0}>
              <div
                id={p.slug}
                className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${
                  i % 2 === 1 ? "md:[direction:rtl]" : ""
                }`}
              >
                <div className={`md:col-span-5 ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`}>
                  <div className="p-1.5 rounded-[2rem] bg-secondary/50 ring-1 ring-border">
                    <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] aspect-[4/5] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                <div className={`md:col-span-7 ${i % 2 === 1 ? "md:[direction:ltr] text-right" : ""}`}>
                  <p className="text-sm text-gold font-medium tracking-[0.15em] uppercase font-sans mb-3">
                    {p.specialty}
                  </p>
                  <h2 className="font-heading text-3xl md:text-5xl tracking-tight mb-4">
                    {p.name}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6 font-sans">{p.location}</p>
                  <p className={`text-base text-foreground/80 leading-relaxed max-w-[55ch] font-sans ${i % 2 === 1 ? "md:ml-auto" : ""}`}>
                    {p.bio}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/about/
git commit -m "feat: add About page with photographer bios"
```

---

### Task 13: Contact page + ContactForm

**Files:**
- Create: `src/app/contact/page.tsx`
- Create: `src/components/lumen/contact-form.tsx`

- [ ] **Step 1: Create ContactForm client component**

`src/components/lumen/contact-form.tsx`:
```typescript
"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Check, Envelope, Spinner } from "@phosphor-icons/react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: FormData) => {
    const errs: Record<string, string> = {};
    if (!data.get("name")) errs.name = "Name is required";
    const email = data.get("email") as string;
    if (!email) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email";
    if (!data.get("message")) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    const data = new FormData(e.currentTarget);
    const errs = validate(data);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus("submitting");
    try {
      await new Promise((r) => setTimeout(r, 1200));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center text-center py-16">
        <div className="size-16 flex items-center justify-center rounded-full bg-gold-muted/30 text-gold mb-6">
          <Check className="size-8" weight="light" />
        </div>
        <h3 className="font-heading text-2xl tracking-tight mb-2">Message sent</h3>
        <p className="text-muted-foreground font-sans max-w-[40ch]">
          Thank you for reaching out. We respond to every inquiry within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium font-sans text-foreground">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={`px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all duration-300 ${
            errors.name ? "border-destructive" : "border-border"
          }`}
          placeholder="Your full name"
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="text-xs text-destructive font-sans">{errors.name}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium font-sans text-foreground">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={`px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all duration-300 ${
            errors.email ? "border-destructive" : "border-border"
          }`}
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
        />
        {errors.email && <p className="text-xs text-destructive font-sans">{errors.email}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium font-sans text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all duration-300 resize-none ${
            errors.message ? "border-destructive" : "border-border"
          }`}
          placeholder="Tell us about your project, inquiry, or collaboration idea..."
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="text-xs text-destructive font-sans">{errors.message}</p>}
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full px-8 py-6 bg-foreground text-background hover:bg-foreground/90 group active:scale-[0.98] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] disabled:opacity-50 w-fit"
      >
        {status === "submitting" ? (
          <>
            <Spinner className="size-4 animate-spin" weight="light" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <span className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-background/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
              <Envelope className="size-3.5" weight="light" />
            </span>
          </>
        )}
      </Button>

      {status === "error" && (
        <div className="px-4 py-3 rounded-xl bg-destructive/5 border border-destructive/20 text-sm text-destructive font-sans">
          Something went wrong. Please try again or email us directly at hello@lumen.gallery.
        </div>
      )}
    </form>
  );
}
```

- [ ] **Step 2: Create Contact page**

`src/app/contact/page.tsx`:
```typescript
import { ContactForm } from "@/components/lumen/contact-form";
import { Envelope } from "@phosphor-icons/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — LUMEN",
  description: "Get in touch with the LUMEN collective.",
};

export default function ContactPage() {
  return (
    <main className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
              Get in Touch
            </span>
            <h1 className="font-heading text-5xl md:text-7xl tracking-tight text-balance mb-6">
              Let&apos;s <span className="text-gold italic">collaborate</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-[45ch] leading-relaxed mb-10 font-sans">
              Commissions, licensing, exhibitions, or just a conversation about
              photography. We read every message.
            </p>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground font-sans">
              <a href="mailto:hello@lumen.gallery" className="inline-flex items-center gap-2 hover:text-gold transition-colors duration-300">
                <Envelope className="size-4" weight="light" />
                hello@lumen.gallery
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-1.5 rounded-[2rem] bg-secondary/30 ring-1 ring-border">
              <div className="p-10 rounded-[calc(2rem-0.375rem)] bg-background shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/contact/ src/components/lumen/contact-form.tsx
git commit -m "feat: add Contact page with validated form (loading/success/error states)"
```

---

### Task 14: CommandPalette

**Files:**
- Create: `src/components/lumen/command-palette.tsx`
- Modify: `src/app/page.tsx` (integrate palette)

- [ ] **Step 1: Create CommandPalette**

`src/components/lumen/command-palette.tsx`:
```typescript
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlass, Image, Article } from "@phosphor-icons/react";

interface SearchResult {
  type: "photo" | "journal";
  title: string;
  subtitle: string;
  href: string;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const search = useCallback(async (q: string) => {
    if (q.length < 2) { setResults([]); return; }
    setLoading(true);
    try {
      const [photoRes, journalRes] = await Promise.all([
        fetch(`/api/photos?q=${encodeURIComponent(q)}`),
        fetch(`/api/journal?q=${encodeURIComponent(q)}`),
      ]);
      const photos: { id: string; title: string; artist: string }[] = await photoRes.json();
      const journals: { slug: string; title: string; author: string }[] = await journalRes.json();

      setResults([
        ...photos.map((p) => ({ type: "photo" as const, title: p.title, subtitle: p.artist, href: `/photo/${p.id}` })),
        ...journals.map((j) => ({ type: "journal" as const, title: j.title, subtitle: j.author, href: `/journal/${j.slug}` })),
      ]);
    } catch {
      // Silent fail for search
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => search(query), 200);
    return () => clearTimeout(timer);
  }, [query, search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        open ? onClose() : onClose();
      }
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh]" onClick={onClose}>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-md" />
      <div
        className="relative w-full max-w-xl bg-card border border-border rounded-2xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <MagnifyingGlass className="size-5 text-muted-foreground" weight="light" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search photos and articles..."
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground/50 text-base font-sans focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-muted text-xs text-muted-foreground font-sans border border-border">
            esc
          </kbd>
        </div>

        <div className="max-h-[400px] overflow-y-auto">
          {loading && (
            <div className="p-8 text-center text-sm text-muted-foreground font-sans">Searching...</div>
          )}

          {!loading && query.length > 0 && results.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-sm text-muted-foreground font-sans">No results for &ldquo;{query}&rdquo;</p>
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="py-2">
              {results.map((r, i) => (
                <button
                  key={i}
                  onClick={() => { router.push(r.href); onClose(); }}
                  className="w-full flex items-center gap-4 px-5 py-3 hover:bg-muted/50 transition-colors duration-150 text-left"
                >
                  <span className="size-8 flex items-center justify-center rounded-lg bg-muted text-muted-foreground flex-shrink-0">
                    {r.type === "photo" ? <Image className="size-4" weight="light" /> : <Article className="size-4" weight="light" />}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground font-sans">{r.title}</p>
                    <p className="text-xs text-muted-foreground font-sans">{r.subtitle} &middot; {r.type}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Integrate into page.tsx**

Modify `src/app/page.tsx`:

```typescript
"use client";

import { useState, useEffect, useCallback } from "react";
import { Nav } from "@/components/lumen/nav";
import { Hero } from "@/components/lumen/hero";
import { Gallery } from "@/components/lumen/gallery";
import { Featured } from "@/components/lumen/featured";
import { Footer } from "@/components/lumen/footer";
import { CommandPalette } from "@/components/lumen/command-palette";

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div aria-hidden="true" className="noise-overlay" />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Nav onOpenSearch={() => setSearchOpen(true)} />
      <main className="overflow-x-hidden w-full max-w-full">
        <Hero />
        <Gallery />
        <Featured />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Verify build**

```bash
npm run build
```
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/components/lumen/command-palette.tsx src/app/page.tsx
git commit -m "feat: add CommandPalette (Cmd+K) with debounced search across photos and journal"
```

---

### Task 15: Categories page + PhotoGrid with filtering

**Files:**
- Create: `src/app/categories/[category]/page.tsx`

- [ ] **Step 1: Create Categories page**

`src/app/categories/[category]/page.tsx`:
```typescript
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCategories } from "@/lib/data/categories";
import { getAllPhotos, getPhotosByCategory } from "@/lib/data/photos";
import { ArrowLeft, Eye, Heart } from "@phosphor-icons/react";
import type { Metadata } from "next";

interface Props { params: Promise<{ category: string }> }

export async function generateStaticParams() {
  const cats = await getAllCategories();
  return cats.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cats = await getAllCategories();
  const cat = cats.find((c) => c.slug === category);
  if (!cat) return { title: "Category Not Found — LUMEN" };
  return { title: `${cat.name} Photography — LUMEN`, description: cat.description };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cats = await getAllCategories();
  const cat = cats.find((c) => c.slug === category);
  if (!cat && category !== "all") notFound();

  const photos = category === "all" ? await getAllPhotos() : await getPhotosByCategory(category);

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8 font-sans">
          <ArrowLeft className="size-4" weight="light" /> Back to Gallery
        </Link>

        {/* Filter pills */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-16 scrollbar-none">
          {cats.map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-sans transition-all duration-300 ${
                c.slug === category
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <h1 className="font-heading text-4xl md:text-6xl tracking-tight mb-4">
          {cat?.name || "All Works"}
        </h1>
        <p className="text-lg text-muted-foreground mb-12 font-sans">
          {cat?.description || "The complete archive"} &middot; {photos.length} photograph{photos.length !== 1 ? "s" : ""}
        </p>

        {photos.length === 0 ? (
          <div className="text-center py-32">
            <p className="text-xl text-muted-foreground font-heading mb-2">Nothing in this category yet</p>
            <p className="text-sm text-muted-foreground/60 font-sans">New works are being added. Check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo) => (
              <Link key={photo.id} href={`/photo/${photo.id}`} className="group block">
                <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                  <div className="overflow-hidden rounded-[calc(1.5rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full aspect-[4/5] object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                      <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                        <div>
                          <p className="text-white font-heading text-base font-semibold">{photo.title}</p>
                          <p className="text-white/70 text-sm font-sans">{photo.artist}</p>
                        </div>
                        <div className="flex gap-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                            <Eye className="size-3" weight="light" /> {photo.views >= 1000 ? `${(photo.views / 1000).toFixed(1)}k` : photo.views}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/categories/
git commit -m "feat: add Categories page with horizontal filter pills and photo grid"
```

---

### Task 16: Update existing components (Featured, Footer) + add Footer pages

**Files:**
- Modify: `src/components/lumen/featured.tsx`
- Modify: `src/components/lumen/footer.tsx`

- [ ] **Step 1: Refactor Featured to use data layer + ScrollReveal**

In `src/components/lumen/featured.tsx`, replace the PHOTOGRAPHERS import and the IntersectionObserver with ScrollReveal wrapper. Replace the data import:

```typescript
"use client";

import { useEffect, useState } from "react";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";
import { Sparkle, Medal, Globe } from "@phosphor-icons/react";
import type { Photographer } from "@/lib/data/types";

const STATS = [
  { value: "2,847", label: "Published Works", icon: Sparkle },
  { value: "94", label: "Awards Received", icon: Medal },
  { value: "63", label: "Countries Reached", icon: Globe },
];

export function Featured() {
  const [photographers, setPhotographers] = useState<Photographer[]>([]);

  useEffect(() => {
    import("@/lib/data/photographers").then((m) =>
      m.getAllPhotographers().then(setPhotographers)
    );
  }, []);

  return (
    <section id="featured" className="px-6 lg:px-16 py-32 md:py-48 bg-secondary/30">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-3 gap-8 md:gap-16 mb-32">
          {STATS.map((stat) => (
            <ScrollReveal key={stat.label} className="flex flex-col items-start gap-3">
              <stat.icon className="size-6 text-gold" weight="light" />
              <span className="font-heading text-4xl md:text-6xl tracking-tight">{stat.value}</span>
              <span className="text-sm text-muted-foreground font-sans">{stat.label}</span>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
              Meet the Collective
            </span>
            <h2 className="font-heading text-5xl md:text-7xl tracking-tight text-balance">
              The <span className="text-gold italic">visionaries</span> behind the lens
            </h2>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-24">
          {photographers.map((p, i) => (
            <ScrollReveal key={p.slug} delay={0}>
              <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
                <div className={`md:col-span-5 ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`}>
                  <div className="p-1.5 rounded-[2rem] bg-secondary/50 ring-1 ring-border">
                    <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] aspect-[4/5] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105" />
                    </div>
                  </div>
                </div>
                <div className={`md:col-span-7 ${i % 2 === 1 ? "md:[direction:ltr] text-right" : ""}`}>
                  <p className="text-sm text-gold font-medium tracking-[0.15em] uppercase font-sans mb-3">{p.specialty}</p>
                  <h3 className="font-heading text-3xl md:text-5xl tracking-tight mb-4">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6 font-sans">{p.location}</p>
                  <blockquote className={`text-lg text-muted-foreground italic leading-relaxed max-w-[45ch] font-heading ${i % 2 === 1 ? "md:ml-auto" : ""}`}>
                    &ldquo;{p.quote}&rdquo;
                  </blockquote>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Update Footer links to point to real pages**

In `src/components/lumen/footer.tsx`, update the Explore and About link arrays, and refactor IntersectionObserver to ScrollReveal:

Key changes:
- Explore links: `Gallery` → `/`, `Featured` → `/#featured`, `Exhibitions` → `/categories/all`, `Journal` → `/journal`
- About links: `Our Story` → `/about`, `The Collective` → `/about`, `Press` → `/journal`, `Contact` → `/contact`
- Replace IntersectionObserver useEffect with ScrollReveal wrapper around `data-reveal` elements

Replace the entire file (keeping footer grid structure, updating links, wrapping with ScrollReveal):

```typescript
"use client";

import { Camera, InstagramLogo, Envelope, ArrowUp } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";

export function Footer() {
  return (
    <footer className="relative px-6 lg:px-16 pt-48 pb-16">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-gold-muted/10 blur-[150px] pointer-events-none" />
      <div className="max-w-[1400px] mx-auto">
        <div id="newsletter" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
          <ScrollReveal className="lg:col-span-7">
            <h2 className="font-heading text-5xl md:text-7xl tracking-tight text-balance mb-6">
              Receive the <span className="text-gold italic">extraordinary</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-[50ch] leading-relaxed">
              A weekly dispatch from the frontiers of fine art photography.
            </p>
          </ScrollReveal>
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-4">
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" aria-label="Email address for newsletter"
                className="flex-1 px-5 py-3.5 rounded-full bg-background border border-border text-foreground placeholder:text-muted-foreground/50 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all duration-300" />
              <Button type="submit" className="rounded-full px-8 py-6 bg-foreground text-background hover:bg-foreground/90 group active:scale-[0.98] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                Subscribe
                <span className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-background/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                  <Envelope className="size-3.5" weight="light" />
                </span>
              </Button>
            </form>
            <p className="text-xs text-muted-foreground font-sans">No spam, ever. Unsubscribe anytime.</p>
          </ScrollReveal>
        </div>

        <hr className="border-border mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2">
            <a href="/" className="inline-flex items-center gap-2 font-heading text-xl font-semibold tracking-tight text-foreground no-underline mb-4">
              <Camera className="size-5 text-gold" weight="light" /> LUMEN
            </a>
            <p className="text-sm text-muted-foreground max-w-[30ch] leading-relaxed font-sans">A sanctuary for extraordinary photography. Since 2018.</p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="size-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-gold-muted/30 transition-all duration-300" aria-label="Instagram"><InstagramLogo className="size-4" weight="light" /></a>
              <a href="mailto:hello@lumen.gallery" className="size-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-gold-muted/30 transition-all duration-300" aria-label="Email"><Envelope className="size-4" weight="light" /></a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-4 font-sans">Explore</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Gallery", href: "/" },
                { label: "Categories", href: "/categories/all" },
                { label: "Journal", href: "/journal" },
                { label: "About", href: "/about" },
              ].map((item) => (
                <li key={item.label}><a href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">{item.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-4 font-sans">Company</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Our Story", href: "/about" },
                { label: "The Collective", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Journal", href: "/journal" },
              ].map((item) => (
                <li key={item.label}><a href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">{item.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-4 font-sans">Legal</p>
            <ul className="flex flex-col gap-3">
              {["Privacy", "Terms", "Licensing", "Accessibility"].map((item) => (
                <li key={item}><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground font-sans">&copy; {new Date().getFullYear()} LUMEN Fine Art Photography. All rights reserved.</p>
          <a href="#" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">
            Back to top <ArrowUp className="size-3" weight="light" />
          </a>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Verify build**

```bash
npm run build
```
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/components/lumen/featured.tsx src/components/lumen/footer.tsx
git commit -m "refactor: wire Featured + Footer to data layer, use ScrollReveal, update links"
```

---

### Task 17: Install GSAP + Hero parallax

**Files:**
- Modify: `src/components/lumen/hero.tsx`

- [ ] **Step 1: Install GSAP**

```bash
npm install gsap @gsap/react 2>&1
```

- [ ] **Step 2: Add GSAP ScrollTrigger parallax to Hero**

Replace the IntersectionObserver logic in `src/components/lumen/hero.tsx` with ScrollReveal wrappers and add a GSAP parallax effect on the hero image:

Key changes in the Hero component:
- Replace `useRef` + `IntersectionObserver` with `ScrollReveal` wrappers around reveal elements
- Add `useGSAP` hook for parallax on the hero image

The new hero.tsx should:

```typescript
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!imageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { y: 0 },
        {
          y: 80,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, imageRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center px-6 lg:px-16 pt-32 pb-24">
      <div aria-hidden="true" className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-gold-muted/20 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
        <div className="lg:col-span-7 flex flex-col gap-10">
          <ScrollReveal delay={0}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans">
              Curated Fine Art Photography
            </span>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight text-balance">
              Where light<br /><span className="text-gold">becomes</span><br />legacy
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-[55ch] leading-relaxed font-sans">
              An extraordinary collective of the world&apos;s most visionary photographers. Each frame a story, each shadow a secret, each light a revelation.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="flex flex-wrap gap-4">
              <Button render={<a href="#gallery" />} className="rounded-full px-8 py-6 text-base bg-foreground text-background hover:bg-foreground/90 group transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]">
                Explore the Gallery
                <span className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-background/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                  <ArrowRight className="size-3.5" weight="light" />
                </span>
              </Button>
              <Button variant="outline" className="rounded-full px-8 py-6 text-base border-border hover:bg-secondary/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]" render={<a href="/about" />}>
                Meet the Artists
              </Button>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="lg:col-span-5" delay={400}>
          <div ref={imageRef} className="relative p-2 rounded-[2.5rem] bg-secondary/50 ring-1 ring-border">
            <div className="relative overflow-hidden rounded-[calc(2.5rem-0.5rem)] aspect-[3/4] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
              <img src="https://picsum.photos/seed/lumen-hero-mountain/800/1067" alt="Mountain landscape in golden light" className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105" loading="eager" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
          <p className="mt-4 ml-4 text-sm text-muted-foreground font-sans"><span className="font-medium text-foreground">Alpine Silence</span> &mdash; Elena Vasquez, 2025</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Verify build**

```bash
npm run build
```
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/components/lumen/hero.tsx package.json package-lock.json
git commit -m "feat: add GSAP ScrollTrigger parallax to Hero, refactor to ScrollReveal"
```

---

### Task 18: Final verification — full build + cross-page check

- [ ] **Step 1: Full build**

```bash
npm run build
```
Expected: PASS with 0 TypeScript errors, all pages generated as static

- [ ] **Step 2: Verify all routes**

```bash
npm run dev &
sleep 3
# Test each route returns 200
for path in / /photo/celestial-drift /journal /journal/the-light-that-never-was /about /contact /categories/all /categories/landscape /api/photos /api/journal; do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000$path)
  echo "$code $path"
done
kill %1 2>/dev/null
```
Expected: All routes return 200

- [ ] **Step 3: Commit final state**

```bash
git add -A
git commit -m "feat: complete LUMEN template — 8 pages, lightbox, search, categories, GSAP, full state coverage"
```

---

### Post-Implementation Verification Checklist

- [ ] `npm run build` passes with 0 TypeScript errors
- [ ] All routes render (/, /photo/[id], /journal, /journal/[slug], /about, /contact, /categories/[category], /api/photos, /api/journal)
- [ ] Lightbox opens from gallery card click, closes with Escape
- [ ] CommandPalette opens with Cmd+K, searches across photos and journal
- [ ] Empty states render when appropriate
- [ ] ContactForm shows validation errors, loading spinner, and success checkmark
- [ ] Mobile: no horizontal overflow, touch targets ≥44px
- [ ] No banned patterns: Inter, purple, emojis, linear, ease-in-out, h-screen, space-y-*
- [ ] GSAP ScrollTrigger parallax works on Hero scroll
