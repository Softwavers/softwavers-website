import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { copy, type Lang } from './content'

const STORAGE_KEY = 'softwavers-lang'

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'el' || fromUrl === 'en') return fromUrl
  const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
  if (saved === 'el' || saved === 'en') return saved
  if (typeof navigator !== 'undefined' && !navigator.language.toLowerCase().startsWith('el')) return 'en'
  return 'el'
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (typeof copy)[Lang] }
const LangContext = createContext<Ctx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'el'
        ? 'Softwavers · Λογισμικό για την ενορία, το εργαστήρι και τη γειτονιά'
        : 'Softwavers · Software for the parish, the workshop and the neighbourhood'
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang, t: copy[lang] }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
