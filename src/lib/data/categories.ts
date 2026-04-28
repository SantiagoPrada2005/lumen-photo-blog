import { Category } from "./types";

const CATEGORIES: Category[] = [
  { slug: "all", name: "All Works", description: "The complete archive", coverImage: "https://picsum.photos/seed/cat-all/400/300", count: 12 },
  { slug: "landscape", name: "Landscape", description: "Earth's grand stages", coverImage: "https://picsum.photos/seed/cat-landscape/400/300", count: 5 },
  { slug: "portrait", name: "Portrait", description: "The human geography", coverImage: "https://picsum.photos/seed/cat-portrait/400/300", count: 3 },
  { slug: "astrophotography", name: "Astro", description: "Celestial light", coverImage: "https://picsum.photos/seed/cat-astro/400/300", count: 2 },
  { slug: "urban", name: "Urban", description: "Concrete poetry", coverImage: "https://picsum.photos/seed/cat-urban/400/300", count: 2 },
  { slug: "aerial", name: "Aerial", description: "From above", coverImage: "https://picsum.photos/seed/cat-aerial/400/300", count: 0 },
];

export async function getAllCategories(): Promise<Category[]> {
  return CATEGORIES;
}
