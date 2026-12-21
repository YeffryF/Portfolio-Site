import Archive from "./archive";
import { posts } from "./posts";
import "./journal.css";

export const metadata = {
  title: "Journal — Yeffry",
  description:
    "Personal notes from college, software projects, and learning to work on a team.",
};
export default function Journal() {
  return (
    <section className="wrap notebook">
      <div className="masthead">
        <h1>My Journal</h1>
        <p>Things I’m learning, building, and figuring out along the way.</p>
        <span className="pen">Notes to my future self</span>
      </div>
      <Archive entries={posts().map((p) => p.summary)} />
    </section>
  );
}
