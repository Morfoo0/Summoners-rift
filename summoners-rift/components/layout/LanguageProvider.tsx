"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Lang, translations } from "@/lib/i18n/translations";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextType>({
  lang: "es",
  setLang: () => {},
  t: (key: string) => key,
});

export function useLang(): LangContextType {
  return useContext(LangContext);
}

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "es";
  const saved = localStorage.getItem("lang") as Lang | null;
  if (saved === "es" || saved === "en") return saved;
  return navigator.language?.startsWith("es") ? "es" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  }, []);

  const t = useCallback(
    (key: string): string => {
      return translations[lang]?.[key] ?? translations.es?.[key] ?? key;
    },
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}
