"use client";

import { useRef } from "react";
import { Check, Globe } from "lucide-react";

import { useAnimatedPopover } from "@/components/layout/use-animated-popover";
import { useLanguage } from "@/components/providers/language-provider";
import type { Locale } from "@/lib/i18n";

const options: { id: Locale; short: string; name: string }[] = [
  { id: "en", short: "EN", name: "English" },
  { id: "id", short: "ID", name: "Indonesia" },
  { id: "ja", short: "JP", name: "日本語" },
];

export function LanguageSwitcher() {
  const { locale, setLocale, t, switching } = useLanguage();
  const { phase, wrapRef, openPanel, closePanel, isOpen } =
    useAnimatedPopover();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const select = (next: Locale) => {
    setLocale(next);
    closePanel();
    toggleRef.current?.focus();
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={toggleRef}
        type="button"
        disabled={switching}
        onClick={() => (isOpen ? closePanel() : openPanel())}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={t.languageLabel}
        title={t.languageLabel}
        className="flex h-11 w-11 items-center justify-center rounded-none text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Globe size={18} aria-hidden="true" />
      </button>

      {isOpen && (
        <>
          {/* unslop-anything-ignore reduced-motion: globals.css collapses pop animations under prefers-reduced-motion */}
          <div
            role="group"
            aria-label={t.languageLabel}
            className={`glass-panel absolute left-1/2 top-[calc(100%+8px)] z-50 -ml-24 w-48 rounded-none p-1.5 ${
              phase === "closing" ? "animate-pop-out" : "animate-pop-in"
            }`}
          >
          {options.map((option) => {
            const active = option.id === locale;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => select(option.id)}
                aria-pressed={active}
                className="flex min-h-11 w-full items-center gap-2 rounded-none px-3 text-left font-code text-sm transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="w-8 font-semibold">{option.short}</span>
                <span className="flex-1">{option.name}</span>
                {active ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <span aria-hidden="true" className="w-4" />
                )}
              </button>
            );
          })}
          </div>
        </>
      )}
    </div>
  );
}
