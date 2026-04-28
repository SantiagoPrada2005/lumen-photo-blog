import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("desktop nav links navigate to correct pages", async ({ page }) => {
    await page.goto("/");

    // Journal link
    await page.getByRole("link", { name: "Journal" }).first().click();
    await expect(page).toHaveURL("/journal");

    // About link
    await page.getByRole("link", { name: "About" }).first().click();
    await expect(page).toHaveURL("/about");

    // Contact link
    await page.getByRole("link", { name: "Contact" }).first().click();
    await expect(page).toHaveURL("/contact");

    // Gallery link (logo / Gallery link)
    await page.getByRole("link", { name: "Gallery" }).first().click();
    await expect(page).toHaveURL("/");
  });

  test("logo links to home", async ({ page }) => {
    await page.goto("/journal");
    await page.locator("header").getByText("LUMEN").click();
    await expect(page).toHaveURL("/");
  });

  test("mobile nav sheet opens", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuButton = page.locator("header button.md\\:hidden");
    await menuButton.click();

    // Mobile nav items should be visible
    await expect(page.getByRole("link", { name: "Journal" })).toBeVisible();
    await expect(page.getByRole("link", { name: "About" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Contact" })).toBeVisible();
  });
});
