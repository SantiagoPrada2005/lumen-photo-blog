import { test, expect } from "@playwright/test";

test.describe("Categories Page", () => {
  test("all categories page renders photos", async ({ page }) => {
    await page.goto("/categories/all");

    await expect(page.getByRole("heading", { name: "All Works" })).toBeVisible();

    // Filter pills should be visible
    await expect(page.getByText("Landscape")).toBeVisible();
    await expect(page.getByRole("link", { name: "Portrait", exact: true })).toBeVisible();
    await expect(page.getByText("Astro")).toBeVisible();
    await expect(page.getByText("Urban")).toBeVisible();

    // Photo grid should have cards
    const cards = page.locator("a[href^='/photo/']");
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test("landscape category filters correctly", async ({ page }) => {
    await page.goto("/categories/landscape");

    await expect(page.getByRole("heading", { name: "Landscape" })).toBeVisible();
    await expect(page.getByText("Earth's grand stages")).toBeVisible();

    // Active pill should be Landscape
    const activePill = page.getByRole("link", { name: "Landscape" });
    await expect(activePill).toHaveClass(/bg-foreground/);
  });

  test("filter pill navigation works", async ({ page }) => {
    await page.goto("/categories/all");

    await page.getByRole("link", { name: "Portrait", exact: true }).click();
    await expect(page).toHaveURL("/categories/portrait");
    await expect(page.getByText("The human geography")).toBeVisible();
  });

  test("aerial category shows empty state", async ({ page }) => {
    await page.goto("/categories/aerial");

    await expect(page.getByText("Nothing in this category yet")).toBeVisible();
  });

  test("back to gallery link returns home", async ({ page }) => {
    await page.goto("/categories/all");
    await page.getByText("Back to Gallery").click();
    await expect(page).toHaveURL("/");
  });

  test("photo cards link to detail pages", async ({ page }) => {
    await page.goto("/categories/all");

    const card = page.locator("a[href^='/photo/']").first();
    await card.click();
    await expect(page).toHaveURL(/\/photo\//);
  });
});
