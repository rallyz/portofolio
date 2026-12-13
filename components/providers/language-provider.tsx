"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  dictionaries,
  isLocale,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  switching: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "portfolio-locale";

let cachedInitialLocale: Locale | null = null;

function detectInitialLocale(): Locale {
  if (cachedInitialLocale) return cachedInitialLocale;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLocale(stored)) {
    cachedInitialLocale = stored;
  } else if (window.navigator.language.toLowerCase().startsWith("ja")) {
    cachedInitialLocale = "ja";
  } else if (window.navigator.language.toLowerCase().startsWith("id")) {
    cachedInitialLocale = "id";
  } else {
    cachedInitialLocale = "en";
  }
  return cachedInitialLocale;
}

const emptySubscribe = () => () => {};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [override, setOverride] = useState<Locale | null>(null);
  const [switching, setSwitching] = useState(false);
  const switchingRef = useRef(false);
  const detected = useSyncExternalStore(
    emptySubscribe,
    detectInitialLocale,
    () => "en" as Locale,
  );
  const locale = override ?? detected;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    if (switchingRef.current || next === locale) return;
    switchingRef.current = true;
    setSwitching(true);
    window.setTimeout(() => {
      setOverride(next);
      cachedInitialLocale = next;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Persistence is a convenience; the session state already changed.
      }
      window.setTimeout(() => {
        switchingRef.current = false;
        setSwitching(false);
      }, 200);
    }, 190);
  };

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale, t: dictionaries[locale], switching }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
