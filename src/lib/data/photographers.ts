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
];

export async function getAllPhotographers(): Promise<Photographer[]> {
  return PHOTOGRAPHERS;
}

export async function getPhotographerBySlug(slug: string): Promise<Photographer | undefined> {
  return PHOTOGRAPHERS.find((p) => p.slug === slug);
}
