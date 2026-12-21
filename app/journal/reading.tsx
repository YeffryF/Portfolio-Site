"use client";
import { useEffect, useState, useRef } from "react";
import { Link2 } from "lucide-react";

export default function Reading() {
  const bar = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("Copy link");
  useEffect(() => {
    const end = document.getElementById("signature")!;
    function measure() {
      const distance =
        end.getBoundingClientRect().bottom + scrollY - innerHeight;
      if (bar.current)
        bar.current.style.transform =
          "scaleX(" +
          (distance <= 0 ? 1 : Math.min(1, Math.max(0, scrollY / distance))) +
          ")";
    }
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setLabel("Copied!");
    } catch {
      window.prompt("Copy this link", location.href);
    }
  }
  return (
    <>
      <div ref={bar} className="reading-line" />
      <button aria-live="polite" onClick={copy}>
        <Link2 size={16} />
        {label}
      </button>
    </>
  );
}
