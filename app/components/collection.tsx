"use client";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { github } from "../data/projects";
import "./collection.css";

export function Collection({
  page,
  title,
  description,
  children,
  items,
}: {
  page: "projects" | "experience";
  title: string;
  description: string;
  children: React.ReactNode;
  items: { category: string; key: string; card: React.ReactNode }[];
}) {
  const [active, setActive] = useState("All");
  const categories = ["All", ...new Set(items.map((item) => item.category))];
  const shown =
    active === "All" ? items : items.filter((item) => item.category === active);
  return (
    <section
      className={`wrap collection ${page}`}
      aria-labelledby="collection-title"
    >
      <div className="intro">
        <div className="route-label" aria-hidden="true">
          ~/{page}
        </div>
        <h1 id="collection-title">
          {title}{" "}
          <span>
            {children}
            <svg viewBox="0 0 160 10" aria-hidden="true">
              <path
                d="M3 6 Q44 2 78 5 T157 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p>{description}</p>
        <div className="scribble" aria-hidden="true">
          {page === "projects"
            ? "Learning by building"
            : "Still learning, always"}
        </div>
      </div>
      <div className="filters" role="group" aria-label={`Filter ${page}`}>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={category === active}
            onClick={() => setActive(category)}
          >
            {category}
            <span>
              {category === "All"
                ? items.length
                : items.filter((item) => item.category === category).length}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Showing {shown.length} {page === "projects" ? "projects" : "entries"} in{" "}
        {active}
      </p>
      <ol className="entries">
        {shown.map((item) => (
          <li key={item.key}>{item.card}</li>
        ))}
      </ol>
      {page === "projects" && (
        <div className="all-repos">
          <a href={github + "?tab=repositories"}>
            <FaGithub /> View all on GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </section>
  );
}
