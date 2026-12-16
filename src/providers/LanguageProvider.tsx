import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { copy } from "../content/";
import type { Lang } from "../content/types";

const STORAGE_KEY = "softwavers-lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof copy)[Lang];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Lang {
  const urlLanguage = new URLSearchParams(window.location.search).get("lang");
  if (urlLanguage === "el" || urlLanguage === "en") return urlLanguage;

  const savedLanguage = localStorage.getItem(STORAGE_KEY);
  if (savedLanguage === "el" || savedLanguage === "en") return savedLanguage;
  return navigator.language.toLowerCase().startsWith("el") ? "el" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy[lang].meta.title;
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: copy[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
