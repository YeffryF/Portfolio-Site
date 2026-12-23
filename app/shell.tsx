"use client";

import { createContext, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, Copy, Check, Sun, Moon } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Particles from "./particles";

import { github } from "./data/projects";
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const destinations: Record<string, string> = {
  GitHub: github,
  About: "/about",
  Blog: "/journal",
  Projects: "/projects",
  Experience: "/experience",
  Email: email ? "mailto:" + email : "",
  LinkedIn: "https://linkedin.com/in/yeffry-fermin/",
  Resume: "",
};

export const Actions = createContext<
  (
    name: string,
    children?: React.ReactNode,
    className?: string,
  ) => React.ReactNode
>(() => null);
function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The theme still works when browser storage is disabled.
  }
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [topic, setTopic] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function link(
    name: string,
    children: React.ReactNode = name,
    className = "",
  ) {
    if (name === "Email" && !email) return null;
    const route = destinations[name];
    if (route?.startsWith("/") && name !== "Resume")
      return (
        <Link
          key={name}
          href={route}
          className={className}
          aria-current={
            path === route || path.startsWith(route + "/") ? "page" : undefined
          }
          onClick={() => setOpen(false)}
        >
          {children}
        </Link>
      );
    const href = route;
    return href ? (
      <a
        key={name}
        href={href}
        className={className}
        aria-label={typeof children === "string" ? undefined : name}
        onClick={() => setOpen(false)}
        download={name === "Resume"}
      >
        {children}
      </a>
    ) : (
      <button
        key={name}
        className={className}
        aria-label={typeof children === "string" ? undefined : name}
        onClick={() => {
          if (open) toggle.current?.focus();
          setOpen(false);
          setFeedback("");
          setTopic(name);
          dialog.current?.showModal();
        }}
      >
        {children}
      </button>
    );
  }

  return (
    <Actions.Provider value={link}>
      <div
        className="shell"
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        {path !== "/journal" && !path.startsWith("/journal/") && <Particles />}
        <header>
          <div className="wrap flex items-center justify-between">
            <a href="/" className="brand flex items-center gap-3">
              <span>Y</span>Yeffry
            </a>
            <button
              className="toggle"
              ref={toggle}
              aria-expanded={open}
              aria-controls="nav"
              aria-label="Menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
            <nav id="nav" className={open ? "expanded" : ""}>
              {["About", "Projects", "Experience", "Blog", "Contact"].map(
                (name) => link(name),
              )}
            </nav>
            <div className="header-actions">
              <button className="theme-toggle" onClick={toggleTheme}>
                <span className="to-light">
                  <Sun size={19} />
                  <span className="sr-only">Switch to light mode</span>
                </span>
                <span className="to-dark">
                  <Moon size={19} />
                  <span className="sr-only">Switch to dark mode</span>
                </span>
              </button>
              {link(
                "Resume",
                <>
                  Resume <ArrowUpRight size={16} />
                </>,
                "resume",
              )}
            </div>
          </div>
        </header>
        <main onClick={() => setOpen(false)}>{children}</main>
      </div>
      <dialog ref={dialog} aria-labelledby="topic">
        <button
          className="absolute right-2 top-2 p-3"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h2 id="topic" className="text-2xl font-semibold tracking-tight">
          {topic === "Resume" ? "Request my résumé" : "Get in touch"}
        </h2>
        <p className="mt-3 mb-5 text-sm leading-6 text-[var(--dialog-muted)]">
          {topic === "Resume"
            ? "Send me a message and I’ll share my résumé."
            : "Have a question about a project or want to work together? I’d love to hear from you."}
        </p>
        {email && (
          <div className="flex items-center justify-between gap-1 rounded-xl border border-[var(--edge)] bg-black/5 pl-3 text-sm">
            <a
              className="break-all hover:underline"
              href={
                destinations.Email +
                (topic === "Resume" ? "?subject=Resume%20request" : "")
              }
            >
              {email}
            </a>
            <button
              aria-label="Copy email"
              className="p-3 text-[var(--dialog-muted)] hover:text-inherit"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  setFeedback("Email copied");
                } catch {
                  setFeedback("Select the address above to copy it.");
                }
              }}
            >
              {feedback === "Email copied" ? (
                <Check size={18} />
              ) : (
                <Copy size={18} />
              )}
            </button>
          </div>
        )}
        <div role="status" className="mt-1 text-xs text-[var(--dialog-muted)]">
          {feedback}
        </div>
        <div className="mt-5 flex gap-6 text-sm">
          <a
            href={destinations.LinkedIn}
            className="flex items-center gap-2 hover:underline"
          >
            <FaLinkedin />
            LinkedIn
          </a>
          <a href={github} className="flex items-center gap-2 hover:underline">
            <FaGithub />
            GitHub
          </a>
        </div>
      </dialog>
    </Actions.Provider>
  );
}
