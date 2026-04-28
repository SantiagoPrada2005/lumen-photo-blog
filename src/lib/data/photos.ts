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
  const photoMap = new Map(PHOTOS.map((p) => [p.id, p]));
  return ids.map((id) => photoMap.get(id)).filter((p): p is Photo => p !== undefined);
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
