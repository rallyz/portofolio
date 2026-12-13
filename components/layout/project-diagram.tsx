"use client";

import { Fragment, useEffect, useRef, useState } from "react";

import { useLanguage } from "@/components/providers/language-provider";

// Pastel tile fills borrowed from the reference schematic palette; ink text
// and borders stay constant so every tile keeps contrast in both themes.
const TILE_COLORS = ["#fcdcbd", "#cfe3b2", "#d7e5f5", "#ebe3f1"] as const;

export function ProjectDiagram() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const steps = [t.diagramStep1, t.diagramStep2, t.diagramStep3, t.diagramStep4];

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.8 - rect.top) / (rect.height + vh * 0.2)),
      );
      setActiveStep(Math.min(3, Math.floor(progress * 4)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="border border-border bg-surface p-5 shadow-brutal-sm sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-code text-xs text-muted">{t.diagramTitle}</p>
        <p aria-hidden="true" className="font-code text-xs text-muted">
          {String(activeStep + 1).padStart(2, "0")} / 04
        </p>
      </div>

      <div className="mt-6 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {steps.map((label, index) => (
          <Fragment key={label}>
            {index > 0 && (
              <div
                aria-hidden="true"
                className="relative h-6 w-px shrink-0 self-center bg-border md:h-px md:w-10"
              >
                <span
                  className={`absolute inset-0 bg-accent transition-opacity duration-500 ${
                    index <= activeStep ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            )}
            <button
              type="button"
              onClick={() => setActiveStep(index)}
              aria-pressed={index === activeStep}
              aria-label={label}
              style={{
                backgroundColor: TILE_COLORS[index],
                color: "#171717",
                borderColor: "#171717",
              }}
              className={`min-h-11 flex-1 border-[1.5px] px-4 py-3 text-left transition-[transform,opacity] duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                index === activeStep
                  ? "scale-100 opacity-100"
                  : "scale-[.98] opacity-60 hover:opacity-85"
              }`}
            >
              <span className="block font-code text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-1 block font-code text-sm leading-snug">
                {label}
              </span>
            </button>
          </Fragment>
        ))}
      </div>

      <div role="group" aria-label={t.diagramTitle} className="mt-5 flex gap-2">
        {steps.map((label, index) => (
          <button
            key={label}
            type="button"
            onClick={() => setActiveStep(index)}
            aria-pressed={index === activeStep}
            aria-label={label}
            className={`min-h-11 min-w-11 border border-border font-code text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              index === activeStep
                ? "bg-accent text-accent-foreground"
                : "bg-background text-foreground hover:bg-surface-muted"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
