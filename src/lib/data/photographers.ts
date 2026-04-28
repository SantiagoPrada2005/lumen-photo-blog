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
