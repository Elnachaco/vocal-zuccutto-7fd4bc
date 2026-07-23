import { Facebook, Instagram, MessageCircle } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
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

export function Footer() {
  const { t } = useLang()

  return (
    <footer className="bg-navy-deep pt-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-extrabold text-white">
              Smart<span className="text-turquoise">Shop</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-white/60">{t.footer.tagline}</p>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-turquoise px-4 py-2 font-display text-xs font-bold text-navy-deep"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">{t.footer.nav}</p>
            <ul className="mt-4 space-y-2.5">
              {navKeys.map((key) => (
                <li key={key}>
                  <a href={navAnchors[key]} className="text-sm text-white/60 transition hover:text-turquoise">
                    {t.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">{t.footer.follow}</p>
            <div className="mt-4 flex gap-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-turquoise hover:text-turquoise"
              >
                <Instagram size={18} />
              </a>
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-turquoise hover:text-turquoise"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">{t.footer.legal}</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="#" className="text-sm text-white/60 transition hover:text-turquoise">
                  {t.footer.terms}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-white/60 transition hover:text-turquoise">
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-white/60 transition hover:text-turquoise">
                  {t.footer.cookies}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="py-6 text-center text-xs text-white/40">{t.footer.rights}</p>
      </div>
    </footer>
  )
}
