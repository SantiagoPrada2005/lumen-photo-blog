import { test, expect } from "@playwright/test";

test.describe("Keyboard navigation", () => {
  test("can navigate home page with Tab key", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Skip-to-content should be first focusable
    await page.keyboard.press("Tab");
    const skipLink = page.locator("#skip-to-content");
    await expect(skipLink).toBeFocused();

    // Tab through to gallery
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");

    // We should have focused something
    const focused = page.locator(":focus");
    await expect(focused).toBeAttached();
  });

  test("CommandPalette opens with Ctrl+K", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Meta+k");

    // The command palette dialog should be visible
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog.first()).toBeVisible();
  });

  test("Escape closes CommandPalette", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Meta+k");
    await page.keyboard.press("Escape");

    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).not.toBeVisible();
  });
});
