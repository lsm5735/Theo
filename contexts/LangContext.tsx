"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { DICT, Lang, DictKey } from "@/lib/translations";

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: DictKey) => string;
}

const LangContext = createContext<LangCtx>({
  lang: "ko",
  setLang: () => {},
  t: (key) => DICT.ko[key],
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ko");

  // 언어 전환 버튼을 없앴으므로 항상 한국어. (예전에 EN 을 골라 저장된 값은 무시한다)
  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("lang", l);
    document.documentElement.lang = l;
  }

  function t(key: DictKey): string {
    return (DICT[lang] as Record<string, string>)[key] ?? (DICT.ko as Record<string, string>)[key] ?? key;
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() { return useContext(LangContext); }
export function useT() { return useContext(LangContext).t; }
