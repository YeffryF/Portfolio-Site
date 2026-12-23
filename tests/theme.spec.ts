import { test, expect } from "@playwright/test";

for (const width of [320, 1280]) {
  test("Theme preference at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const body = page.locator("body");
    const light = page.getByRole("button", { name: "Switch to light mode" });
    const dark = page.getByRole("button", { name: "Switch to dark mode" });
    await expect(body).toHaveCSS("background-color", "rgb(8, 10, 12)");
    await expect(page.locator("header .wrap")).toHaveJSProperty(
      "scrollWidth",
      await page.locator("header .wrap").evaluate((el) => el.clientWidth),
    );
    await light.click();
    await expect(body).toHaveCSS("background-color", "rgb(247, 249, 253)");
    await page.goto("/journal");
    await expect(page.locator(".blog-entry").first()).toHaveCSS(
      "background-color",
      "rgb(255, 255, 255)",
    );
    await page.locator(".blog-entry").first().click();
    await expect(page.locator("article")).toBeVisible();
    await expect(dark).toBeVisible();
    await dark.click();
    await page.reload();
    await expect(light).toBeVisible();
    await expect(body).toHaveCSS("background-color", "rgb(8, 10, 12)");
  });
}
