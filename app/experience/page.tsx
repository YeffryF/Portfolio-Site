import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  HeartHandshake,
  CodeXml,
  MapPin,
} from "lucide-react";
import { Badges } from "../components/badges";
import { Collection } from "../components/collection";
import { experience, type Experience } from "../data/experience";

export const metadata = {
  title: "Experience — Yeffry",
  description:
    "My journey from caregiving to computer science at BMCC and a software engineering residency with NYC Tech Talent Pipeline.",
};

const marks = {
  Education: GraduationCap,
  Work: HeartHandshake,
  Programs: CodeXml,
};

function Milestone({ entry }: { entry: Experience }) {
  const Mark = marks[entry.category];
  return (
    <article className={entry.current ? "milestone current" : "milestone"}>
      <div className="period">{entry.period}</div>
      <div className="milestone-body">
        <div className="milestone-heading">
          {entry.logo ? (
            <Image src={entry.logo} width={44} height={44} alt="" />
          ) : (
            <div className={`mark ${entry.category}`}>
              <Mark size={23} aria-hidden />
            </div>
          )}
          <div>
            <h2>{entry.title}</h2>
            {entry.organization && <p>{entry.organization}</p>}
          </div>
          <span>{entry.category}</span>
        </div>
        {entry.location && (
          <div className="location">
            <MapPin size={13} />
            {entry.location}
          </div>
        )}
        <ul className="details">
          {entry.bullets.map((text) => text && <li key={text}>{text}</li>)}
        </ul>
        {entry.technologies && <Badges names={entry.technologies} />}
        {entry.journalUrl && (
          <Link href={entry.journalUrl}>
            Read journal entry <ArrowUpRight size={14} />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function ExperiencePage() {
  return (
    <Collection
      page="experience"
      title="My"
      description="I started out in caregiving. Today I’m studying computer science and learning to build software with others."
      items={experience.map((entry) => ({
        category: entry.category,
        key: entry.title,
        card: <Milestone entry={entry} />,
      }))}
    >
      Journey
    </Collection>
  );
}
