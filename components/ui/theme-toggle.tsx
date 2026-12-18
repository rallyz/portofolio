"use client";

import { useRef, useSyncExternalStore } from "react";
import { Check, Palette } from "lucide-react";
import { useTheme } from "next-themes";

import { useAnimatedPopover } from "@/components/layout/use-animated-popover";
import { useLanguage } from "@/components/providers/language-provider";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const { phase, wrapRef, openPanel, closePanel, isOpen } =
    useAnimatedPopover();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const groups = [
    {
      label: t.themeLight,
      options: [
        {
          value: "light",
          label: t.themePaper,
          swatch: "linear-gradient(135deg, #f7f2e2 55%, #c99a2e 55%)",
        },
      ],
    },
    {
      label: t.themeDark,
      options: [
        {
          value: "dark",
          label: t.themeInk,
          swatch: "linear-gradient(135deg, #0b1220 55%, #e3b959 55%)",
        },
      ],
    },
    {
      label: t.themeSystem,
      options: [
        {
          value: "system",
          label: t.themeSystem,
          swatch: "linear-gradient(90deg, #f7f2e2 50%, #0b1220 50%)",
        },
      ],
    },
  ];

  if (!mounted) {
    return (
      <div
        className="h-11 w-11 rounded-none border border-border bg-surface"
        aria-hidden="true"
      />
    );
  }

  const select = (value: string) => {
    setTheme(value);
    closePanel();
    toggleRef.current?.focus();
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (isOpen ? closePanel() : openPanel())}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={t.themeLabel}
        title={t.themeLabel}
        className="flex h-11 w-11 items-center justify-center rounded-none text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Palette size={18} aria-hidden="true" />
      </button>

      {isOpen && (
        <>
          {/* unslop-anything-ignore reduced-motion: globals.css collapses pop animations under prefers-reduced-motion */}
          <div
            className={`glass-panel absolute left-1/2 top-[calc(100%+8px)] z-50 -ml-28 w-56 rounded-none p-2 ${
            phase === "closing" ? "animate-pop-out" : "animate-pop-in"
          }`}
        >
          {groups.map((group) => (
            <div key={group.label} className="py-1">
              <p className="px-2 pb-1 font-code text-xs text-muted">
                {group.label}
              </p>
              {group.options.map((option) => {
                const active = theme === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => select(option.value)}
                    aria-pressed={active}
                    className="flex min-h-11 w-full items-center gap-2 rounded-none px-2 text-left font-code text-sm transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 border border-border"
                      style={{ background: option.swatch }}
                    />
                    <span className="flex-1">{option.label}</span>
                    {active && <Check size={16} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          ))}
          </div>
        </>
      )}
    </div>
  );
}
