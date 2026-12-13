"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { setBgmMuted, setBgmVolume, startBgm } from "@/lib/audio";

type AudioContextValue = {
  enabled: boolean;
  volume: number;
  enter: (withSound: boolean) => void;
  toggle: () => void;
  setVolume: (level: number) => void;
};

const AudioContext = createContext<AudioContextValue | null>(null);

const STORAGE_KEY = "portfolio-volume";
const DEFAULT_VOLUME = 0.7;

let cachedInitialVolume: number | null = null;

function detectInitialVolume(): number {
  if (cachedInitialVolume !== null) return cachedInitialVolume;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const parsed = raw === null ? NaN : Number.parseFloat(raw);
  cachedInitialVolume = Number.isFinite(parsed)
    ? Math.min(1, Math.max(0, parsed))
    : DEFAULT_VOLUME;
  return cachedInitialVolume;
}

const emptySubscribe = () => () => {};

function clampLevel(level: number): number {
  return Math.min(1, Math.max(0, Math.round(level * 100) / 100));
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [override, setOverride] = useState<number | null>(null);
  const detectedVolume = useSyncExternalStore(
    emptySubscribe,
    detectInitialVolume,
    () => DEFAULT_VOLUME,
  );
  const volume = override ?? detectedVolume;

  const unmute = (level: number) => {
    startBgm();
    setBgmMuted(false);
    setBgmVolume(level);
    setEnabled(true);
  };

  const mute = () => {
    setBgmMuted(true);
    setEnabled(false);
  };

  const enter = (withSound: boolean) => {
    if (withSound) {
      unmute(volume);
    } else {
      setEnabled(false);
    }
  };

  const toggle = () => {
    if (enabled) {
      mute();
    } else {
      unmute(volume);
    }
  };

  const setVolume = (level: number) => {
    const next = clampLevel(level);
    setOverride(next);
    cachedInitialVolume = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Persistence is a convenience; the session state already changed.
    }
    if (next <= 0) {
      mute();
      return;
    }
    if (!enabled) {
      unmute(next);
    } else {
      setBgmVolume(next);
    }
  };

  return (
    <AudioContext.Provider
      value={{ enabled, volume, enter, toggle, setVolume }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio(): AudioContextValue {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return context;
}
