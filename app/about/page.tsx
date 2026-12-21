import Avatar from "./avatar";
import JournalLink from "./journal-link";
export const metadata = {
  title: "About Yeffry — Software Engineer",
  description:
    "From six years in caregiving to studying computer science at BMCC in New York City.",
};
import { stack } from "../data/skills";
import { ExternalLink } from "lucide-react";
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="wrap">
        <div className="story">
          <Avatar />
          <div>
            <h1 id="about-title">About me</h1>
            <p>
              I spent six years as a personal care assistant in the Bronx.
              During my first year at BMCC, I balanced caregiving with computer
              science classes. Working with patients and their families taught
              me to listen closely and adapt as their needs changed.
            </p>
            <p>
              I still start with a simple question. What would make someone’s
              day easier? For a Spanish-speaking family member, it was being
              able to have a conversation in two languages on one phone. That’s
              why I built Bridge.
            </p>
            <h3>Currently</h3>
            <p>
              I’m working toward an A.S. in Computer Science at BMCC and plan to
              transfer to City College. My summer residency with NYC Tech Talent
              Pipeline gave me a chance to build full-stack apps with a team.
              I’m especially interested in backend development and AI.
            </p>
            <h3>Beyond coding</h3>
            <p>
              I enjoy gaming, reading, and learning about psychology. I’m
              curious about how people think and what makes us change our
              habits.
            </p>
          </div>
        </div>
        <div className="stack">
          <h3>Tech stack</h3>
          <div className="groups">
            {Object.entries(stack).map(([group, items]) => (
              <div key={group}>
                <h4>{group}</h4>
                <div className="flex flex-wrap gap-2">
                  {items.map(([label, Icon, url]) => (
                    <a href={url} key={label}>
                      <Icon size={18} />
                      {label}
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="notes">
          <p>
            I’m documenting my college journey, the programs I join, and what I
            learn along the way.
          </p>
          <JournalLink />
        </div>
      </div>
    </section>
  );
}
