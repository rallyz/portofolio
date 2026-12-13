
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";

const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="h-10 w-10 border border-border"
        aria-hidden="true"
      />
    );
  }

  const currentTheme =
    themes.find((item) => item.value === theme) ?? themes[2];

  const Icon = currentTheme.icon;

  const nextTheme = () => {
    const currentIndex = themes.findIndex(
      (item) => item.value === theme
    );

    const nextIndex = (currentIndex + 1) % themes.length;

    setTheme(themes[nextIndex].value);
  };

  return (
    <motion.button
      type="button"
      onClick={nextTheme}
      whileTap={{ scale: 0.92 }}
      className="flex h-10 w-10 items-center justify-center border border-border bg-surface text-foreground shadow-brutal-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal focus-visible:outline-none"
      aria-label={`Current theme: ${currentTheme.label}. Click to change theme.`}
      title={`Theme: ${currentTheme.label}`}
    >
      <Icon size={18} strokeWidth={2} />
    </motion.button>
  );
}
