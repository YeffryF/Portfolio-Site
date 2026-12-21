"use client";
import { useContext } from "react";
import { Actions } from "../shell";
import { ArrowRight } from "lucide-react";
export default function JournalLink() {
  const link = useContext(Actions);
  return link(
    "Journal",
    <>
      My journal <ArrowRight size={16} />
    </>,
    "journal",
  );
}
