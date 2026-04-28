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
