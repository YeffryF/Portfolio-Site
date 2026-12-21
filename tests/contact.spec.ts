import { test, expect } from "@playwright/test";
for (const width of [320, 1280]) {
  test("Contact at " + width, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const dialog = page.getByRole("dialog");
    await page.getByRole("button", { name: "Get In Touch" }).click();
    await expect(dialog.getByText("LinkedIn")).toHaveAttribute(
      "href",
      /linkedin.com/,
    );
    await expect(dialog.getByText("GitHub")).toHaveAttribute(
      "href",
      /github.com/,
    );
    const mail = dialog.locator('a[href^="mailto:"]');
    if (await mail.count()) {
      await dialog.getByLabel("Copy email").click();
      await expect(dialog.getByRole("status")).toHaveText("Email copied");
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
        await mail.textContent(),
      );
    }
    expect(
      await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    await page.keyboard.press("Escape");
    if (width < 760) await page.getByLabel("Menu").click();
    await page.getByRole("navigation").getByText("Contact").click();
    await expect(dialog).toBeVisible();
    await dialog.getByLabel("Close").click();
    await page.getByText("Resume", { exact: true }).click();
    await expect(dialog.getByText("Request my résumé")).toBeVisible();
  });
}
