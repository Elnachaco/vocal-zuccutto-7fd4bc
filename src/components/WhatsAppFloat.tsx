import { MessageCircle, Phone } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import { siteConfig } from '@/data/site-config'

export function WhatsAppFloat() {
  const { t } = useLang()

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <a
        href={siteConfig.phoneHref}
        aria-label={t.contact.ctaCall}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy shadow-soft ring-1 ring-mist transition hover:scale-105 lg:hidden"
      >
        <Phone size={20} />
      </a>
      <a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 rounded-full bg-turquoise px-4 py-3.5 font-display text-sm font-bold text-navy-deep shadow-soft transition hover:scale-105"
      >
        <MessageCircle size={20} />
        <span className="hidden sm:inline">{t.whatsappFloat}</span>
      </a>
    </div>
  )
}
