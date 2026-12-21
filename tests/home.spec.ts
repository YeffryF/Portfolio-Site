import { stack } from "../app/data/skills";
import { test, expect } from "@playwright/test";
for (const width of [320, 390, 768, 1440]) {
  test("Homepage at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 900 });
    if (width === 390) await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Yeffry",
    );
    await expect(page.locator("#particles canvas")).toBeAttached();
    await expect(page.locator(".terminal")).toContainText(
      "documenting my journey",
    );
    expect(
      await page
        .locator(".editor")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    if (width < 760) await page.getByRole("button", { name: "Menu" }).click();
    await page.getByText("Journal", { exact: true }).click();
    await expect(page).toHaveURL(/journal$/);
    if (width < 760) await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator("#about")).toBeInViewport();
    await expect(page.locator(".hero")).toHaveCount(0);
    await expect(page.locator(".avatar")).toBeVisible();
    await expect(page.locator("#about .stack a")).toHaveCount(
      Object.values(stack).flat().length,
    );
    await page.locator(".journal").click();
    await expect(page).toHaveURL(/journal$/);
    expect(errors).toEqual([]);
  });
}
