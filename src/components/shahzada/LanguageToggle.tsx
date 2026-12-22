"use client";

import { useLang } from "./LanguageProvider";

const OPTIONS = [
  { value: "en", label: "EN", lang: "en" },
  { value: "ur", label: "اردو", lang: "ur" },
] as const;

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label={lang === "ur" ? "زبان" : "Language"}
      className={`flex h-11 shrink-0 items-center rounded-md border-2 border-cream/30 bg-indigo-deep p-0.5 ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = lang === option.value;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.lang}
            onClick={() => setLang(option.value)}
            aria-pressed={active}
            className={`flex h-10 w-11 items-center justify-center rounded-md transition-colors ${
              active
                ? "bg-sunrise text-indigo-deep"
                : "text-muted-light hover:bg-board-raised hover:text-cream"
            } ${
              option.value === "ur"
                ? "urdu text-[15px] leading-none"
                : "font-mono text-[11px] font-semibold tracking-[0.08em]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
