"use client";

import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/components/providers/language-provider";

type EntryGateProps = {
  leaving: boolean;
  onReady: () => void;
  onEnter: (withSound: boolean) => void;
};

const STATUS_LABELS = ["loading status", "読み込みステータス"];

const BAR_COLORS = [
  "#0e1e33",
  "#12253f",
  "#152c4d",
  "#19355c",
  "#1d3f6d",
  "#224a82",
  "#27548f",
  "#2f66b3",
  "#3a78c9",
  "#4a90e2",
  "#5da8f5",
  "#7cc0ff",
] as const;

function PixelLandscape() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 72"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 h-20 w-full"
    >
      <rect x="252" y="10" width="16" height="16" fill="#e3b959" />
      <rect x="258" y="4" width="4" height="4" fill="#e3b959" />
      {/* unslop-anything-ignore reduced-motion: globals.css collapses drift under prefers-reduced-motion */}
      <g className="animate-cloud-drift" fill="#ffffff" opacity="0.85">
        <rect x="30" y="14" width="42" height="8" />
        <rect x="40" y="8" width="20" height="6" />
      </g>
      <g
        className="animate-cloud-drift"
        style={{ animationDelay: "-6s" }}
        fill="#ffffff"
        opacity="0.65"
      >
        <rect x="160" y="22" width="34" height="7" />
        <rect x="168" y="17" width="16" height="5" />
      </g>
      <polygon
        points="0,72 0,52 40,52 40,44 90,44 90,52 150,52 150,40 210,40 210,50 320,50 320,72"
        fill="#33507e"
      />
      <polygon
        points="0,72 0,60 60,60 60,54 130,54 130,62 200,62 200,56 320,56 320,72"
        fill="#274068"
      />
      <rect x="0" y="68" width="320" height="4" fill="#16283f" />
    </svg>
  );
}

export function EntryGate({ leaving, onReady, onEnter }: EntryGateProps) {
  const { t, switching } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(STATUS_LABELS[0]);
  const statusIndexRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let value = 0;
    const ticker = setInterval(() => {
      const step = reduced ? 10 : value < 30 ? 2 : value < 75 ? 3 : 2;
      value = Math.min(100, value + step);
      setProgress(value);
      if (value >= 100) clearInterval(ticker);
    }, 50);
    return () => {
      clearInterval(ticker);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const schedule = (fn: () => void, ms: number) => {
      timers.push(setTimeout(fn, ms));
    };
    const tick = () => {
      const current = STATUS_LABELS[statusIndexRef.current];
      const nextIndex = (statusIndexRef.current + 1) % STATUS_LABELS.length;
      const next = STATUS_LABELS[nextIndex];
      statusIndexRef.current = nextIndex;
      if (reduced) {
        setStatusText(next);
        return;
      }
      for (let i = current.length; i >= 0; i--) {
        schedule(
          () => setStatusText(current.slice(0, i)),
          (current.length - i) * 35,
        );
      }
      const deleteDone = (current.length + 1) * 35;
      for (let i = 1; i <= next.length; i++) {
        schedule(
          () => setStatusText(next.slice(0, i)),
          deleteDone + i * 75,
        );
      }
    };
    const cycle = setInterval(tick, 5000);
    return () => {
      clearInterval(cycle);
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const ready = progress >= 100;

  useEffect(() => {
    if (ready) onReady();
  }, [ready, onReady]);

  const phaseWord = ready
    ? "READY"
    : progress < 25
      ? "INITIALIZATION"
      : "NOW LOADING";
  const filledBlocks = Math.round((progress / 100) * 12);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.gateRole}
      data-entry-gate="true"
      className={`film-grain fixed inset-0 z-50 flex select-none flex-col overflow-hidden bg-black text-[#f5efe0] ${
        leaving ? "animate-glitch-out" : "translate-y-0"
      }`}
    >
      <div
        className={`animate-cinematic flex flex-1 flex-col transition-opacity duration-200 ${
          leaving ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className={`relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center transition-[opacity,transform] duration-200 ease-out ${
            switching ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          {/* unslop-anything-ignore reduced-motion: globals.css collapses gradient and rise animations under prefers-reduced-motion */}
          <p className="loading-status-gradient pointer-events-none h-6 w-full font-code text-sm">
            {statusText}
            <span aria-hidden="true" className="animate-cursor-blink">
              _
            </span>
          </p>

          <div className="pointer-events-none mt-4 flex h-20 w-full items-center justify-center sm:h-24">
            {ready ? (
              <p className="ready-gradient animate-rise font-heading text-6xl sm:text-7xl">
                {phaseWord}
              </p>
            ) : (
              <p className="animate-rise font-heading text-4xl sm:text-5xl">
                {phaseWord}
                <span aria-hidden="true" className="animate-cursor-blink">
                  _
                </span>
              </p>
            )}
          </div>

          <div
            role="progressbar"
            aria-label={phaseWord}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="pointer-events-none mt-8 flex w-64 max-w-full gap-1"
          >
            {Array.from({ length: 12 }, (_, index) => (
              <span
                key={index}
                aria-hidden="true"
                style={
                  index < filledBlocks
                    ? { backgroundColor: BAR_COLORS[index] }
                    : undefined
                }
                className={`h-3 flex-1 ${index < filledBlocks ? "" : "bg-white/20"}`}
              />
            ))}
          </div>

          <div className="mt-10 flex min-h-[8.5rem] flex-col items-center">
            {ready && (
              <div
                className="animate-rise flex flex-col items-center"
                style={{ animationDelay: "150ms" }}
              >
              {/* unslop-anything-ignore hover-scale: pixel press lift is the START button identity motif */}
              <button
                type="button"
                onClick={() => onEnter(true)}
                className="glass-panel start-button px-10 py-3 font-heading text-2xl tracking-wide transition-[transform,box-shadow,background-color,color] duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8e8e8]"
              >
                START
              </button>
              <button
                type="button"
                onClick={() => onEnter(false)}
                className="mt-2 inline-flex min-h-11 items-center px-3 font-code text-sm text-[#9fb0c3] underline-offset-4 transition-colors hover:text-[#e8e8e8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {t.startWithoutMusic}
              </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <PixelLandscape />
    </div>
  );
}
