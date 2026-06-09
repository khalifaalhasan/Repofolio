"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { translations, type Lang } from "@/i18n/translations";

// Widened — accepts both EN and ID literal strings
type T = typeof translations[Lang];

interface LangContextValue {
  lang: Lang;
  t: T;
  setLang: (l: Lang) => void;
  toggle: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: React.ReactNode;
  initialLang: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.cookie = `lang=${l};path=/;max-age=${60 * 60 * 24 * 365}`;
  }, []);

  const toggle = useCallback(() => {
    setLang(lang === "en" ? "id" : "en");
  }, [lang, setLang]);

  return (
    <LangContext.Provider value={{ lang, t: translations[lang] as T, setLang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
