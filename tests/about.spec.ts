import { test, expect } from "@playwright/test";

test.describe("About Page", () => {
  test("renders header and photographer bios", async ({ page }) => {
    await page.goto("/about");

    await expect(page.getByText("A sanctuary for the art of")).toBeVisible();

    // Should show all 3 photographers
    await expect(page.getByText("Elena Vasquez")).toBeVisible();
    await expect(page.getByText("Marcus Chen")).toBeVisible();
    await expect(page.getByText("Priya Kapoor")).toBeVisible();
  });

  test("photographer anchor IDs exist", async ({ page }) => {
    await page.goto("/about");

    await expect(page.locator("#elena-vasquez")).toBeVisible();
    await expect(page.locator("#marcus-chen")).toBeVisible();
    await expect(page.locator("#priya-kapoor")).toBeVisible();
  });
});
