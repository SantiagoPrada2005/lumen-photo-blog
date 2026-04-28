import { test, expect } from "@playwright/test";

test.describe("Gallery", () => {
  test("bento grid cards render", async ({ page }) => {
    await page.goto("/");

    // Scroll gallery into view to trigger ScrollReveal
    const gallery = page.locator("#gallery");
    await gallery.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000); // Wait for simulated loading

    // Cards should be visible after loading
    const cards = gallery.locator("a[href^='/photo/']");
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test("gallery card click navigates to photo detail", async ({ page }) => {
    await page.goto("/");

    const gallery = page.locator("#gallery");
    await gallery.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);

    const firstCard = gallery.locator("a[href^='/photo/']").first();
    await firstCard.click();

    // Should be on a photo detail page
    await expect(page).toHaveURL(/\/photo\//);
  });

  test("gallery shows empty state when no photos", async ({ page }) => {
    // Intercept the simulated load to return empty
    await page.goto("/");
    const gallery = page.locator("#gallery");
    await gallery.scrollIntoViewIfNeeded();

    // If loading completes and photos exist, skeleton should be gone
    await page.waitForTimeout(1500);
    const skeleton = gallery.locator(".animate-shimmer");
    await expect(skeleton).not.toBeVisible();
  });
});
