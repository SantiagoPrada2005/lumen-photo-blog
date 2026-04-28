import { test, expect } from "@playwright/test";

test.describe("Contact Page", () => {
  test("renders form and info", async ({ page }) => {
    await page.goto("/contact");

    await expect(page.getByText("Let's collaborate")).toBeVisible();
    await expect(page.getByRole("link", { name: "hello@lumen.gallery" })).toBeVisible();

    // Form fields
    await expect(page.getByLabel("Name")).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Email", exact: true })).toBeVisible();
    await expect(page.getByLabel("Message")).toBeVisible();
    await expect(page.getByRole("button", { name: /Send Message/ })).toBeVisible();
  });

  test("shows validation errors on empty submit", async ({ page }) => {
    await page.goto("/contact");

    await page.getByRole("button", { name: /Send Message/ }).click();

    await expect(page.getByText("Name is required")).toBeVisible();
    await expect(page.getByText("Email is required")).toBeVisible();
    await expect(page.getByText("Message is required")).toBeVisible();
  });

  test("shows email validation error", async ({ page }) => {
    await page.goto("/contact");

    await page.getByLabel("Name").fill("Test User");
    await page.getByRole("textbox", { name: "Email", exact: true }).fill("not-an-email");
    await page.getByRole("button", { name: /Send Message/ }).click();

    await expect(page.getByText("Please enter a valid email")).toBeVisible();
  });

  test("shows success state after valid submit", async ({ page }) => {
    await page.goto("/contact");

    await page.getByLabel("Name").fill("Test User");
    await page.getByRole("textbox", { name: "Email", exact: true }).fill("test@example.com");
    await page.getByLabel("Message").fill("Hello, this is a test message from Playwright.");

    await page.getByRole("button", { name: /Send Message/ }).click();

    // Wait for simulated submission
    await expect(page.getByText("Message sent")).toBeVisible({ timeout: 5000 });
  });

  test("email link is correct", async ({ page }) => {
    await page.goto("/contact");

    const emailLink = page.getByRole("link", { name: "hello@lumen.gallery" });
    await expect(emailLink).toHaveAttribute("href", "mailto:hello@lumen.gallery");
  });
});
