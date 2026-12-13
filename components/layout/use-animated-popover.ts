"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type PopoverPhase = "closed" | "open" | "closing";

const CLOSE_MS = 180;

// Shared open/close state machine for the header popovers: mount with a
// pop-in animation, fade out over CLOSE_MS on outside click or Escape,
// then unmount. The wrapper ref must sit on the relative container.
export function useAnimatedPopover() {
  const [phase, setPhase] = useState<PopoverPhase>("closed");
  const wrapRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openPanel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setPhase("open");
  }, []);

  const closePanel = useCallback(() => {
    if (phase !== "open") return;
    setPhase("closing");
    timerRef.current = setTimeout(() => setPhase("closed"), CLOSE_MS);
  }, [phase]);

  useEffect(() => {
    if (phase === "closed") return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (wrapRef.current && target && !wrapRef.current.contains(target)) {
        closePanel();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePanel();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [phase, closePanel]);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  return { phase, wrapRef, openPanel, closePanel, isOpen: phase !== "closed" };
}
