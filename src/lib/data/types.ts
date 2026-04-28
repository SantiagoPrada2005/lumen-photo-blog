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
  coverWidth: number;
  coverHeight: number;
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
