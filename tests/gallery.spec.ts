import { test, expect } from "@playwright/test";

test.describe("Gallery", () => {
  test("bento grid cards render", async ({ page }) => {
    await page.goto("/");

    const gallery = page.locator("#gallery");
    await gallery.scrollIntoViewIfNeeded();

    // Cards load immediately from data layer
    const cards = gallery.locator("a[href^='/photo/']");
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test("gallery card click navigates to photo detail", async ({ page }) => {
    await page.goto("/");

    const gallery = page.locator("#gallery");
    await gallery.scrollIntoViewIfNeeded();

    const firstCard = gallery.locator("a[href^='/photo/']").first();
    await expect(firstCard).toBeVisible();
    await firstCard.click();

    await expect(page).toHaveURL(/\/photo\//);
  });

  test("gallery loads without persistent skeleton", async ({ page }) => {
    await page.goto("/");
    const gallery = page.locator("#gallery");
    await gallery.scrollIntoViewIfNeeded();

    // Gallery loads real data, skeleton should not persist
    const skeleton = gallery.locator(".animate-shimmer");
    await expect(skeleton).not.toBeVisible();
  });
});
