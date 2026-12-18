"use client";

import { useRef } from "react";
import { Volume1, Volume2, VolumeX } from "lucide-react";

import { useAnimatedPopover } from "@/components/layout/use-animated-popover";
import { useAudio } from "@/components/providers/audio-provider";
import { useLanguage } from "@/components/providers/language-provider";

export function SoundToggle() {
  const { enabled, volume, setVolume } = useAudio();
  const { t } = useLanguage();
  const { phase, wrapRef, openPanel, closePanel, isOpen } =
    useAnimatedPopover();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const Icon = !enabled || volume <= 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (isOpen ? closePanel() : openPanel())}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={t.volumeLabel}
        title={t.volumeLabel}
        className="flex h-11 w-11 items-center justify-center rounded-none text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Icon size={18} aria-hidden="true" />
      </button>

      {isOpen && (
        <>
          {/* unslop-anything-ignore reduced-motion: globals.css collapses pop animations under prefers-reduced-motion */}
          <div
            className={`glass-panel absolute left-1/2 top-[calc(100%+8px)] z-50 -ml-24 w-48 rounded-none p-3 ${
            phase === "closing" ? "animate-pop-out" : "animate-pop-in"
          }`}
        >
          <div className="flex items-center justify-between">
            <label htmlFor="volume-slider" className="font-code text-xs text-muted">
              {t.volumeLabel}
            </label>
            <span aria-hidden="true" className="font-code text-xs">
              {Math.round(volume * 100)}%
            </span>
          </div>
          <input
            id="volume-slider"
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(volume * 100)}
            onChange={(event) => setVolume(Number(event.target.value) / 100)}
            aria-label={t.volumeLabel}
            className="volume-slider mt-3"
            />
          </div>
        </>
      )}
    </div>
  );
}
