import { AlertTriangle, MapPin, Wifi } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import { siteConfig } from '@/data/site-config'

export function Digi() {
  const { t } = useLang()

  return (
    <section id="digi" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-blue to-blue-bright p-8 shadow-soft sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-navy-deep/10" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 font-display text-xs font-bold text-white">
                <Wifi size={14} /> {t.digi.kicker}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t.digi.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">{t.digi.text}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contacto"
                  className="rounded-full bg-white px-6 py-3 font-display text-sm font-bold text-blue shadow-card transition hover:bg-cloud"
                >
                  {t.digi.ctaPrimary}
                </a>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-6 py-2.5 font-display text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <MapPin size={16} />
                  {t.digi.ctaSecondary}
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-navy-deep/30 p-5 backdrop-blur">
              <p className="font-display text-6xl font-extrabold text-white">DIGI</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/70">
                {t.digi.ratesNote}
              </p>
            </div>
          </div>

          <div className="relative mt-8 flex items-start gap-3 rounded-2xl bg-navy-deep/25 p-4 backdrop-blur">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-white/90" />
            <p className="text-xs leading-relaxed text-white/85 sm:text-sm">{t.digi.notice}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
