import { test, expect } from "@playwright/test";
for (const width of [375, 1280]) {
  test("Blog at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/journal");
    const heading = page.getByRole("heading", { name: "Blog", exact: true });
    await expect(heading).toBeVisible();
    const posts = page.locator("main .blog-entry");
    await expect(posts.first().locator("p")).toBeVisible();
    const recall = posts.filter({ hasText: "Turning lecture recordings" });
    await expect(recall).toContainText("#react");
    await expect(recall).toContainText("min read");
    expect(
      await posts.evaluateAll((cards) =>
        cards.every((card) => card.scrollWidth <= card.clientWidth),
      ),
    ).toBe(true);
    const dates = await posts
      .locator("time")
      .evaluateAll((nodes) => nodes.map((node) => node.dateTime));
    expect(dates).toEqual([...dates].sort().reverse());
    await page
      .getByRole("link", { name: /Turning lecture recordings/ })
      .click();
    await expect(page).toHaveURL(/journal\/recall$/);
    await expect(page.locator("article h1")).toBeVisible();
    await expect(page.locator(".prose h2").first()).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(
      await page
        .locator("article")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    await page.locator("aside a").first().click();
    await page.getByText("Back to blog").click();
    await expect(heading).toBeVisible();
  });
}
