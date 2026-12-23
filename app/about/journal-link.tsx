"use client";
import { useContext } from "react";
import { Actions } from "../shell";
import { ArrowRight } from "lucide-react";
export default function JournalLink() {
  const link = useContext(Actions);
  return link(
    "Blog",
    <>
      My blog <ArrowRight size={16} />
    </>,
    "journal",
  );
}
