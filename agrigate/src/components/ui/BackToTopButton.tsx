"use client";

import { ArrowUpIcon } from "@/components/ui/icons";

export function BackToTopButton() {
  return (
    <button
      className="back-to-top"
      type="button"
      aria-label="Back to top"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      <ArrowUpIcon size={22} />
    </button>
  );
}
