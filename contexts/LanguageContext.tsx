"use client";

import { createContext, ReactNode, useContext, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import type { Language } from "../lib/content";
import { useCalm, usePreferences } from "../lib/preferences";
import { createStore } from "../lib/store";
import en from "../translations/en.json";
import he from "../translations/he.json";

type Copy = typeof he;
const copy: Record<Language, Copy> = { he, en };

const store = createStore<Language>("language", "he", (raw) => (raw === "en" ? "en" : "he"));

const LanguageContext = createContext<{
  language: Language;
  toggleLanguage: () => void;
  t: Copy;
}>({ language: "he", toggleLanguage: () => {}, t: he });

export function Providers({ children }: { children: ReactNode }) {
  const language = store.useStore();
  const preferences = usePreferences();
  const calm = useCalm();

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === "he" ? "rtl" : "ltr";
    document.title = copy[language].meta.title;
  }, [language]);

  useEffect(() => {
    const { dataset } = document.documentElement;
    dataset.text = String(preferences.text);
    for (const name of ["contrast", "solid", "links", "spacing"] as const) {
      dataset[name] = preferences[name] ? "on" : "off";
    }
    dataset.calm = calm ? "on" : "off";
  }, [preferences, calm]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage: () => store.set(language === "he" ? "en" : "he"),
        t: copy[language],
      }}
    >
      <MotionConfig reducedMotion={calm ? "always" : "never"}>{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
