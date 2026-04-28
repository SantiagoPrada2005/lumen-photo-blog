import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test("renders all sections", async ({ page }) => {
    await page.goto("/");

    // Nav
    await expect(page.locator("header nav")).toBeVisible();
    await expect(page.locator("header").getByText("LUMEN")).toBeVisible();

    // Hero
    await expect(page.getByText("Where light")).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore the Gallery" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Meet the Artists" })).toBeVisible();

    // Gallery
    await expect(page.getByRole("heading", { name: "The Gallery" })).toBeVisible();

    // Featured
    await expect(page.getByText("The visionaries")).toBeVisible();

    // Footer
    await expect(page.getByText("Receive the extraordinary")).toBeVisible();
  });

  test("hero CTA links navigate correctly", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("link", { name: "Meet the Artists" }).click();
    await expect(page).toHaveURL("/about");
  });

  test("gallery 'View the complete archive' links to categories", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("link", { name: "View the complete archive" }).click();
    await expect(page).toHaveURL("/categories/all");
  });
});
