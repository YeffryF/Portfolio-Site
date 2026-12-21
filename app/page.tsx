"use client";
import { useContext } from "react";
import { Actions } from "./shell";
import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Cards from "./cards";
export default function Home() {
  const link = useContext(Actions);
  return (
    <div className="wrap hero">
      <section>
        <div className="greeting">
          Hello, I’m
          <svg width="50" height="36" viewBox="0 0 50 36" aria-hidden="true">
            <path d="M2 5 Q33 0 41 33 M33 25 L41 33 L47 24" />
          </svg>
        </div>
        <h1 className="flex items-center">
          <span>
            Yeffry
            <svg viewBox="0 0 160 10" aria-hidden="true">
              <path d="M3 6 C45 1 90 10 157 3" />
            </svg>
          </span>
          <small>Software Engineer</small>
        </h1>
        <p>
          I’m based in New York City. I build tools for everyday problems, from
          translating conversations to turning lecture notes into flashcards.
        </p>
        <div className="actions flex gap-3">
          {link(
            "Projects",
            <>
              View Projects <ArrowRight size={16} />
            </>,
            "primary",
          )}
          {link("Contact", "Get In Touch", "secondary")}
        </div>
        <div className="social flex gap-3">
          {link("GitHub", <FaGithub />)}
          {link("LinkedIn", <FaLinkedin />)}
          {link("Email", <Mail size={17} />)}
        </div>
      </section>
      <Cards />
    </div>
  );
}
