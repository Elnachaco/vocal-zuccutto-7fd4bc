import { createContext, useContext, useMemo, useState } from 'react'
import { content, type Content, type Lang } from '@/data/content'

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Content
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('es')
  const value = useMemo(() => ({ lang, setLang, t: content[lang] as Content }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}
