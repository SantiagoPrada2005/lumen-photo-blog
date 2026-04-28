import { test, expect } from "@playwright/test";

test.describe("Lightbox", () => {
  test("opens from gallery card click via client navigation", async ({ page }) => {
    await page.goto("/");

    // Wait for gallery to load
    const gallery = page.locator("#gallery");
    await gallery.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);

    // Click a gallery card
    const card = gallery.locator("a[href^='/photo/']").first();
    const cardHref = await card.getAttribute("href");
    await card.click();

    // The intercepting route should show a lightbox (modal with backdrop blur)
    // Since we're navigating client-side, the URL changes and lightbox renders
    await expect(page).toHaveURL(cardHref!);
  });

  test("direct photo URL renders server page (no lightbox)", async ({ page }) => {
    const response = await page.goto("/photo/celestial-drift");
    expect(response?.status()).toBe(200);

    // Server page has "Back to Gallery" link
    await expect(page.getByText("Back to Gallery")).toBeVisible();
  });
});
