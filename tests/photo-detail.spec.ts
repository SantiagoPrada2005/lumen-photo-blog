import { test, expect } from "@playwright/test";

test.describe("Photo Detail Page", () => {
  test("renders photo metadata and EXIF", async ({ page }) => {
    await page.goto("/photo/celestial-drift");

    // Title and artist
    await expect(page.getByText("Celestial Drift")).toBeVisible();
    await expect(page.getByText("Marcus Chen")).toBeVisible();

    // EXIF section
    await expect(page.getByText("Technical Details")).toBeVisible();
    await expect(page.getByText("Sony A7R V")).toBeVisible();

    // Back link
    await expect(page.getByText("Back to Gallery")).toBeVisible();
  });

  test("back link returns to home", async ({ page }) => {
    await page.goto("/photo/celestial-drift");
    await page.getByText("Back to Gallery").click();
    await expect(page).toHaveURL("/");
  });

  test("related photos section renders", async ({ page }) => {
    await page.goto("/photo/celestial-drift");

    await expect(page.getByText("More from this series")).toBeVisible();

    const relatedLinks = page.locator("a[href^='/photo/']");
    const count = await relatedLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test("related photo links navigate", async ({ page }) => {
    await page.goto("/photo/celestial-drift");

    const relatedSection = page.getByText("More from this series");
    await relatedSection.scrollIntoViewIfNeeded();

    const relatedLink = page.locator("section a[href^='/photo/']").first();
    await relatedLink.click();
    await expect(page).toHaveURL(/\/photo\//);
  });

  test("404 for non-existent photo", async ({ page }) => {
    const response = await page.goto("/photo/non-existent-id-12345");
    expect(response?.status()).toBe(404);
  });
});
