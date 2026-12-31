"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "@/data/products";
import { uiCopy } from "@/data/translations";

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof uiCopy)["hi"] | (typeof uiCopy)["en"];
};

const STORAGE_KEY = "chaupal-khat-lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "hi",
  setLang: () => {},
  t: uiCopy.hi
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("hi");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (urlLang === "en" || urlLang === "hi") {
        setLangState(urlLang);
        return;
      }
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "hi") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
  }, [lang]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: uiCopy[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
