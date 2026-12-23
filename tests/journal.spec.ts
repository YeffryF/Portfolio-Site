import { test, expect } from "@playwright/test";
for (const width of [375, 1280]) {
  test("Blog at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/journal");
    const heading = page.getByRole("heading", { name: "Blog", exact: true });
    await expect(heading).toBeVisible();
    const posts = page.locator("main .blog-entry");
    await expect(posts.first().locator("p")).toBeVisible();
    const first = posts.first();
    const title = await first.locator("h2").innerText();
    await expect(first).toContainText("#");
    await expect(first).toContainText("min read");
    expect(
      await posts.evaluateAll((cards) =>
        cards.every((card) => card.scrollWidth <= card.clientWidth),
      ),
    ).toBe(true);
    const dates = await posts
      .locator("time")
      .evaluateAll((nodes) => nodes.map((node) => node.dateTime));
    expect(dates).toEqual([...dates].sort().reverse());
    await first.click();
    await expect(page).toHaveURL(/journal\/[^/]+$/);
    await expect(page.locator("article h1")).toHaveText(title);
    await expect(page.locator(".prose h2").first()).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(
      await page
        .locator("article")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    if (dates.length > 1) {
      await page.locator("aside a").first().click();
      await expect(page.locator("article h1")).not.toHaveText(title);
    } else {
      await expect(page.locator("aside")).toHaveCount(0);
    }
    await page.getByText("Back to blog").click();
    await expect(heading).toBeVisible();
  });
}
