"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import type { Summary } from "./posts";
import { Entry } from "./entry";

export default function Archive({ entries }: { entries: Summary[] }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const browsing = topic === "All" && !term;
  const matches = browsing
    ? entries.slice(1)
    : entries.filter(
        (p) =>
          (topic === "All" || p.category === topic) &&
          [p.title, p.category, p.excerpt]
            .join(" ")
            .toLowerCase()
            .includes(term),
      );
  if (!entries.length) return <p>My first entry is on the way.</p>;
  return (
    <>
      {browsing && <Entry post={entries[0]} featured />}
      {entries.length > 1 && (
        <>
          <div className="archive-controls">
            <div role="group" aria-label="Topics">
              {["All", ...new Set(entries.map((p) => p.category))].map((t) => (
                <button
                  key={t}
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <label>
              <Search size={16} />
              <input
                type="search"
                aria-label="Search journal"
                placeholder="Search the journal"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          <div className="archive-title" role="status">
            {browsing ? "Recent entries" : "Results"}{" "}
            <span>
              {matches.length} {matches.length === 1 ? "entry" : "entries"}
            </span>
          </div>
          {matches.map((post) => (
            <Entry post={post} key={post.slug} />
          ))}
          {!matches.length && (
            <p>
              No entries found.{" "}
              <button
                className="underline"
                onClick={() => {
                  setTopic("All");
                  setQuery("");
                }}
              >
                Clear filters
              </button>
            </p>
          )}
        </>
      )}
    </>
  );
}
