"use client";

import { useState } from "react";

import { languages } from "@/config/navigation";
import { cn } from "@/lib/cn";


export function LanguageSwitcher() {
  const [active, setActive] = useState<(typeof languages)[number]>(languages[0]);

  return (
    <div className="phone-languages" role="group" aria-label="Language selection">
      {languages.map((language) => (
        <button
          key={language}
          type="button"
          className={cn(language === active && "is-active")}
          aria-pressed={language === active}
          lang={language === "English" ? "en" : "bn"}
          onClick={() => setActive(language)}
        >
          {language}
        </button>
      ))}
    </div>
  );
}
