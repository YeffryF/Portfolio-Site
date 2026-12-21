import Image from "next/image";
import { ArrowUpRight, Star, Hammer } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Badges } from "../components/badges";
import { Collection } from "../components/collection";
import { github, projects, type Project } from "../data/projects";

export const metadata = {
  title: "Projects — Yeffry",
  description:
    "Explore Yeffry’s personal and team projects, from a bilingual translator to APIs and command-line tools.",
};

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="preview">
        <Image
          src={`/projects/${p.image}`}
          width={1260}
          height={780}
          alt={p.alt}
          sizes="(max-width: 720px) 89vw, (max-width: 1150px) 45vw, 495px"
        />
        {p.featured && (
          <span className="flag">
            <Star size={12} fill="currentColor" />
            Featured
          </span>
        )}
        {p.inProgress && (
          <span className="flag progress">
            <Hammer size={13} />
            Work in progress
          </span>
        )}
      </div>
      <div className="project-info">
        <div className="project-heading">
          <h2>{p.name}</h2>
          <span>{p.category}</span>
        </div>
        <p>{p.description}</p>
        <Badges names={p.technologies} />
        <div className="project-links">
          <a href={github + "/" + p.repo} aria-label={p.name + " on GitHub"}>
            <FaGithub /> GitHub
          </a>
          {p.demo && (
            <a href={p.demo} aria-label={p.name + " live demo"}>
              Live Demo <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Collection
      page="projects"
      title="Things I’ve"
      description="Some projects I built on my own and others I worked on with a team. Each one gave me a new problem to figure out."
      items={projects.map((project) => ({
        key: project.repo,
        category: project.category,
        card: <ProjectCard project={project} />,
      }))}
    >
      Built
    </Collection>
  );
}
