"use client";

import { Volume2, VolumeX } from "lucide-react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { buttonVariants } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

type EntryGateProps = {
  leaving: boolean;
  onEnter: (withSound: boolean) => void;
};

export function EntryGate({ leaving, onEnter }: EntryGateProps) {
  const { t, switching } = useLanguage();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.gateRole}
      data-entry-gate="true"
      className={`film-grain fixed inset-0 z-50 flex flex-col overflow-hidden bg-background text-foreground transition-transform duration-700 ease-out ${
        leaving ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`animate-cinematic flex flex-1 flex-col transition-opacity duration-200 ${
          leaving ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="relative z-10 flex items-center justify-between gap-3 p-5">
          {/* unslop-anything-ignore reduced-motion: the global @media (prefers-reduced-motion: reduce) block in globals.css collapses every gate animation */}
          <p className="animate-rise font-code text-xs text-muted" style={{ animationDelay: "80ms" }}>
            {t.gateKicker}
          </p>
          <div className="animate-rise" style={{ animationDelay: "160ms" }}>
            <LanguageSwitcher />
          </div>
        </div>

        <div
          className={`relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center transition-[opacity,transform] duration-200 ease-out ${
            switching ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          <p className="animate-rise font-heading text-6xl font-bold tracking-tight sm:text-7xl" style={{ animationDelay: "200ms" }}>
            rallyz
          </p>
          <p className="animate-rise mt-4 max-w-md font-code text-sm leading-relaxed text-muted" style={{ animationDelay: "320ms" }}>
            {t.gateRole}
          </p>

          <div
            aria-hidden="true"
            className="animate-rule-expand mt-10 h-px w-44 origin-center bg-foreground"
            style={{ animationDelay: "440ms" }}
          />

          <p className="animate-rise mt-8 font-code text-sm" style={{ animationDelay: "520ms" }}>
            <span aria-hidden="true" className="animate-cursor-blink">&gt;&nbsp;</span>
            {t.gatePrompt}
          </p>

          <div className="animate-rise mt-8 flex flex-wrap justify-center gap-4" style={{ animationDelay: "620ms" }}>
            <button
              type="button"
              autoFocus
              onClick={() => onEnter(true)}
              className={buttonVariants({ variant: "accent", size: "lg" })}
            >
              <Volume2 size={18} aria-hidden="true" />
              {t.enterWithSound}
            </button>
            <button
              type="button"
              onClick={() => onEnter(false)}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <VolumeX size={18} aria-hidden="true" />
              {t.enterWithoutSound}
            </button>
          </div>

          <p className="animate-rise mt-6 font-code text-xs text-muted" style={{ animationDelay: "720ms" }}>
            {t.gateHint}
          </p>
        </div>
      </div>
    </div>
  );
}
