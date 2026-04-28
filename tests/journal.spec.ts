import { test, expect } from "@playwright/test";

test.describe("Journal Pages", () => {
  test("journal list renders editorial cards", async ({ page }) => {
    await page.goto("/journal");

    await expect(page.getByText("The Journal")).toBeVisible();

    // Should have journal article links
    const articles = page.locator("a[href^='/journal/']");
    const count = await articles.count();
    expect(count).toBeGreaterThan(0);
  });

  test("journal article renders content", async ({ page }) => {
    await page.goto("/journal/the-light-that-never-was");

    await expect(page.getByText("The Light That Never Was")).toBeVisible();
    await expect(page.getByText("Elena Vasquez")).toBeVisible();

    // Cover image should be visible
    const coverImage = page.locator("article img").first();
    await expect(coverImage).toBeVisible();

    // Content should be rendered
    await expect(page.locator("[class*='prose']")).toBeVisible();

    // Back to Journal link
    await expect(page.getByText("Back to Journal")).toBeVisible();
  });

  test("journal article back link returns to journal list", async ({ page }) => {
    await page.goto("/journal/the-light-that-never-was");
    await page.getByText("Back to Journal").click();
    await expect(page).toHaveURL("/journal");
  });

  test("journal article footer link returns to journal list", async ({ page }) => {
    await page.goto("/journal/the-light-that-never-was");

    const footerLink = page.getByText("More from the Journal");
    await footerLink.scrollIntoViewIfNeeded();
    await footerLink.click();
    await expect(page).toHaveURL("/journal");
  });

  test("404 for non-existent journal article", async ({ page }) => {
    const response = await page.goto("/journal/non-existent-slug-xyz");
    expect(response?.status()).toBe(404);
  });
});
