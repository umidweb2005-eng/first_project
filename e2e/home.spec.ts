import { expect, test } from "@playwright/test";

/**
 * Example end-to-end test for the foundation landing page. Demonstrates the
 * Playwright setup; expand with real flows as feature pages are added.
 */
test.describe("Landing page", () => {
  test("renders the design-system heading and primary CTAs", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /design system/i })
    ).toBeVisible();

    await expect(page.getByRole("link", { name: /open dashboard/i })).toBeVisible();
    await expect(
      page.getByRole("link", { name: /component showcase/i })
    ).toBeVisible();
  });

  test("navigates to the dashboard shell", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /open dashboard/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  });
});
