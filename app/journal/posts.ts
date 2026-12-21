import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Summary = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  cover?: string;
  minutes: number;
};

const folder = path.join(process.cwd(), "content/journal");
export function posts() {
  return readdirSync(folder)
    .filter((file) => file.endsWith(".md"))
    .flatMap((file) => {
      const { data, content } = matter(
        readFileSync(path.join(folder, file), "utf8"),
      );
      if (data.draft) return [];
      const date = new Date(data.date);
      if (!data.title || !data.category || !Number.isFinite(date.getTime()))
        throw Error("Check title, category and date in " + file);
      const summary: Summary = {
        slug: file.slice(0, -3),
        title: data.title,
        category: data.category,
        date: date.toISOString().slice(0, 10),
        excerpt: data.excerpt ?? content.trim().split("\n")[0],
        cover: data.cover,
        minutes: Math.max(
          1,
          Math.ceil(content.trim().split(/\s+/).length / 220),
        ),
      };
      return [{ summary, content, featured: data.featured === true }];
    })
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        b.summary.date.localeCompare(a.summary.date),
    );
}
