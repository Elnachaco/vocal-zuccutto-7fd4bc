import { useState } from 'react'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import { languages } from '@/data/content'
import { siteConfig } from '@/data/site-config'

const navKeys = ['home', 'repairs', 'digi', 'products', 'about', 'reviews', 'contact'] as const
const navAnchors: Record<(typeof navKeys)[number], string> = {
  home: '#inicio',
  repairs: '#reparaciones',
  digi: '#digi',
  products: '#productos',
  about: '#nosotros',
  reviews: '#opiniones',
  contact: '#contacto',
}

export function Header() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-mist bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <a href="#inicio" className="flex flex-col leading-tight">
          <span className="font-display text-2xl font-extrabold tracking-tight text-navy">
            Smart<span className="text-blue">Shop</span>
          </span>
          <span className="hidden text-[11px] font-medium text-ink/60 sm:block">
            {t.header.tagline}
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navKeys.map((key) => (
            <a
              key={key}
              href={navAnchors[key]}
              className="font-display text-[14px] font-semibold text-navy/80 transition hover:text-blue"
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-1 rounded-full border border-mist bg-cloud p-1">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${
                  lang === l.code ? 'bg-navy text-white shadow-card' : 'text-navy/60 hover:text-navy'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-turquoise px-4 py-2 font-display text-sm font-bold text-navy-deep shadow-card transition hover:brightness-105"
          >
            <MessageCircle size={16} strokeWidth={2.4} />
            {t.nav.cta}
          </a>
        </div>

        <button
          aria-label="Menu"
          className="rounded-lg border border-mist p-2 text-navy lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-mist bg-white px-5 pb-5 pt-2 lg:hidden">
          <div className="mb-3 flex items-center gap-1 rounded-full border border-mist bg-cloud p-1 w-fit">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                  lang === l.code ? 'bg-navy text-white' : 'text-navy/60'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <nav className="flex flex-col gap-1">
            {navKeys.map((key) => (
              <a
                key={key}
                href={navAnchors[key]}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 font-display text-base font-semibold text-navy/80"
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center justify-center gap-2 rounded-xl border border-navy/15 py-2.5 font-display text-sm font-bold text-navy"
            >
              <Phone size={16} /> {t.contact.ctaCall}
            </a>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-turquoise py-2.5 font-display text-sm font-bold text-navy-deep"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
