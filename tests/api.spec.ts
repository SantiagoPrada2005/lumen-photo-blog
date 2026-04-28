import { test, expect } from "@playwright/test";

test.describe("API Routes", () => {
  test("GET /api/photos returns all photos", async ({ request }) => {
    const response = await request.get("/api/photos");
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  test("GET /api/photos?id= returns single photo", async ({ request }) => {
    const response = await request.get("/api/photos?id=celestial-drift");
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.title).toBe("Celestial Drift");
    expect(data.artist).toBe("Marcus Chen");
  });

  test("GET /api/photos?id= returns 404 for missing", async ({ request }) => {
    const response = await request.get("/api/photos?id=nonexistent");
    expect(response.status()).toBe(404);
  });

  test("GET /api/photos?category= filters correctly", async ({ request }) => {
    const response = await request.get("/api/photos?category=landscape");
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.every((p: { category: string }) => p.category === "landscape")).toBe(true);
  });

  test("GET /api/photos?q= searches across fields", async ({ request }) => {
    const response = await request.get("/api/photos?q=light");
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.length).toBeGreaterThan(0);
  });

  test("GET /api/journal returns all entries", async ({ request }) => {
    const response = await request.get("/api/journal");
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  test("GET /api/journal?slug= returns single entry", async ({ request }) => {
    const response = await request.get("/api/journal?slug=the-light-that-never-was");
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.title).toBe("The Light That Never Was");
  });

  test("GET /api/journal?q= searches entries", async ({ request }) => {
    const response = await request.get("/api/journal?q=camera");
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.length).toBeGreaterThan(0);
  });
});
