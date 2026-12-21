import { test, expect } from "@playwright/test";
import { projects } from "../app/data/projects";
import { experience } from "../app/data/experience";

for (const width of [320, 390, 768, 1440]) {
  test("Projects and experience at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await page.getByRole("link", { name: "View Projects" }).click();
    for (const [route, items] of [
      ["projects", projects],
      ["experience", experience],
    ] as const) {
      if (route === "experience") {
        if (width < 760)
          await page.getByRole("button", { name: "Menu" }).click();
        await page.getByRole("link", { name: "Experience" }).click();
      }
      await expect(page).toHaveURL(new RegExp("/" + route + "$"));
      const list = page.locator(".entries");
      await expect(list.getByRole("article")).toHaveCount(items.length);
      await expect(page.locator(".intro svg")).toHaveCSS(
        "position",
        "absolute",
      );
      expect(
        await list.evaluate((el) => el.scrollWidth <= el.clientWidth),
      ).toBe(true);
      if (route === "projects") {
        await expect(page.getByText("Featured", { exact: true })).toHaveCount(
          projects.filter((p) => p.featured).length,
        );
        await expect(page.getByText("Work in progress")).toHaveCount(
          projects.filter((p) => p.inProgress).length,
        );
        for (const project of projects) {
          const preview = page.getByAltText(project.alt);
          await preview.scrollIntoViewIfNeeded();
          await expect
            .poll(() =>
              preview.evaluate((img) => (img as HTMLImageElement).naturalWidth),
            )
            .toBeGreaterThan(0);
          await expect(
            page.getByRole("link", { name: project.name + " on GitHub" }),
          ).toHaveAttribute(
            "href",
            "https://github.com/YeffryF/" + project.repo,
          );
        }
      }
      const filters = page.getByRole("group", { name: "Filter " + route });
      const categories = new Set(items.map((item) => item.category));
      await expect(filters.getByRole("button")).toHaveCount(
        categories.size + 1,
      );
      for (const category of categories) {
        const filter = filters.getByRole("button", {
          name: new RegExp("^" + category),
        });
        await filter.click();
        await expect(filter).toHaveAttribute("aria-pressed", "true");
        const subset = items.filter((item) => item.category === category);
        await expect(list.getByRole("heading")).toHaveText(
          subset.map((item) => ("name" in item ? item.name : item.title)),
        );
        await expect(filter.locator("span")).toHaveText(String(subset.length));
      }
      await filters.getByRole("button", { name: /^All/ }).click();
      await expect(list.getByRole("article")).toHaveCount(items.length);
    }
    expect(errors).toEqual([]);
  });
}
