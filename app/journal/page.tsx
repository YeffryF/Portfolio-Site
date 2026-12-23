import { Entry } from "./entry";
import { posts } from "./posts";
import "./journal.css";

export const metadata = {
  title: "Blog — Yeffry",
  description:
    "Personal notes from college, software projects, and learning to work on a team.",
};

export default function Blog() {
  const entries = posts();
  return (
    <section className="wrap notebook blog-index">
      <h1>Blog</h1>
      {entries.length === 0 && <p>My first post is on the way.</p>}
      {entries.map(({ summary }) => (
        <Entry key={summary.slug} post={summary} />
      ))}
    </section>
  );
}
