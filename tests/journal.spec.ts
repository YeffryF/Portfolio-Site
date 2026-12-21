import { test, expect } from "@playwright/test";
for (const width of [375, 1280]) {
  test("Journal at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/journal");
    const featured = page.locator(".lead-entry");
    await expect(featured).toBeVisible();
    await page.getByRole("button", { name: "Projects", exact: true }).click();
    await expect(page.locator(".entry")).toContainText("flashcards");
    await page.getByRole("searchbox").fill("zzz");
    await page.getByText("Clear filters").click();
    await featured.click();
    await expect(page.locator("article h1")).toBeVisible();
    await expect(page.locator(".prose h2").first()).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(
      await page
        .locator("article")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    await page.locator("aside a").first().click();
    await page.getByText("Back to Journal").click();
    await expect(featured).toBeVisible();
  });
}
