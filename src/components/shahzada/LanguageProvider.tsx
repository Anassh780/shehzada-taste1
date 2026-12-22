"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  COPY,
  LANG_STORAGE_KEY,
  dirFor,
  htmlLangFor,
  isLang,
  type Copy,
  type Lang,
} from "@/lib/i18n";

type LanguageValue = {
  lang: Lang;
  copy: Copy;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let initial: Lang = "en";
    try {
      const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(stored)) {
        initial = stored;
      } else if (navigator.language?.toLowerCase().startsWith("ur")) {
        initial = "ur";
      }
    } catch {
      initial = "en";
    }
    setLangState(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.lang = htmlLangFor(lang);
    root.dir = dirFor(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Storage can be disabled in private browsing; the toggle still works.
    }
  }, [lang, ready]);

  useEffect(
    () => () => {
      const root = document.documentElement;
      root.lang = "en";
      root.dir = "ltr";
    },
    [],
  );

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const value = useMemo(
    () => ({ lang, copy: COPY[lang], setLang }),
    [lang, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLang(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLang must be used inside a LanguageProvider");
  }
  return value;
}
