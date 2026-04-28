import { describe, it, expect } from "vitest";
import { getAllPhotos, getPhotoById, getRelatedPhotos, getPhotosByCategory } from "@/lib/data/photos";
import { getAllJournalEntries, getJournalEntryBySlug } from "@/lib/data/journal";
import { getAllPhotographers, getPhotographerBySlug } from "@/lib/data/photographers";
import { getAllCategories } from "@/lib/data/categories";

describe("Photos data layer", () => {
  it("getAllPhotos returns non-empty array", async () => {
    const photos = await getAllPhotos();
    expect(Array.isArray(photos)).toBe(true);
    expect(photos.length).toBeGreaterThan(0);
  });

  it("getPhotoById returns a photo for valid id", async () => {
    const photo = await getPhotoById("celestial-drift");
    expect(photo).toBeDefined();
    expect(photo!.id).toBe("celestial-drift");
    expect(photo!.title).toBeDefined();
    expect(photo!.artist).toBeDefined();
  });

  it("getPhotoById returns undefined for invalid id", async () => {
    const photo = await getPhotoById("nonexistent");
    expect(photo).toBeUndefined();
  });

  it("getRelatedPhotos returns correct order", async () => {
    const photos = await getRelatedPhotos(["celestial-drift", "tidal-memory"]);
    expect(photos).toHaveLength(2);
    expect(photos[0].id).toBe("celestial-drift");
    expect(photos[1].id).toBe("tidal-memory");
  });

  it("getPhotosByCategory returns filtered results", async () => {
    const photos = await getPhotosByCategory("landscape");
    expect(photos.length).toBeGreaterThan(0);
    photos.forEach((p) => {
      expect(p.category.toLowerCase()).toBe("landscape");
    });
  });
});

describe("Journal data layer", () => {
  it("getAllJournalEntries returns non-empty array", async () => {
    const entries = await getAllJournalEntries();
    expect(entries.length).toBeGreaterThan(0);
  });

  it("getJournalEntryBySlug returns an entry for valid slug", async () => {
    const entry = await getJournalEntryBySlug("the-light-that-never-was");
    expect(entry).toBeDefined();
    expect(entry!.title).toBeDefined();
    expect(entry!.content).toBeDefined();
  });

  it("getJournalEntryBySlug returns undefined for invalid slug", async () => {
    const entry = await getJournalEntryBySlug("nonexistent");
    expect(entry).toBeUndefined();
  });
});

describe("Photographers data layer", () => {
  it("getAllPhotographers returns non-empty array", async () => {
    const photographers = await getAllPhotographers();
    expect(photographers.length).toBeGreaterThan(0);
  });

  it("getPhotographerBySlug returns a photographer for valid slug", async () => {
    const photographer = await getPhotographerBySlug("elena-vasquez");
    expect(photographer).toBeDefined();
    expect(photographer!.name).toBeDefined();
    expect(photographer!.bio).toBeDefined();
  });
});

describe("Categories data layer", () => {
  it("getAllCategories returns non-empty array", async () => {
    const categories = await getAllCategories();
    expect(categories.length).toBeGreaterThan(0);
    categories.forEach((c) => {
      expect(c.slug).toBeDefined();
      expect(c.name).toBeDefined();
    });
  });
});
