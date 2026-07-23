import {
  BatteryCharging,
  Cable,
  Disc3,
  Headphones,
  MonitorSmartphone,
  ShieldHalf,
  Smartphone,
} from 'lucide-react'
import { useLang } from '@/lib/lang-context'

const icons = [Smartphone, ShieldHalf, Cable, Headphones, MonitorSmartphone, BatteryCharging]

export function Products() {
  const { t } = useLang()

  return (
    <section id="productos" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="max-w-2xl">
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-blue">
          {t.products.kicker}
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
          {t.products.title}
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-soft sm:col-span-2 lg:col-span-2">
          <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-red-vintage/25 blur-2xl" />
          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-vintage/90 text-white">
              <Disc3 size={26} strokeWidth={2} className="animate-spin-slow" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold">{t.products.specialTitle}</h3>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-white/70">
              {t.products.specialText}
            </p>
          </div>
          <a
            href="#contacto"
            className="relative mt-8 inline-flex w-fit rounded-full bg-turquoise px-5 py-2.5 font-display text-sm font-bold text-navy-deep"
          >
            {t.products.cta}
          </a>
        </div>

        {t.products.categories.map((cat, i) => {
          const Icon = icons[i]
          return (
            <div
              key={cat}
              className="flex flex-col items-start gap-4 rounded-3xl border border-mist bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-blue/30"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-turquoise-soft text-turquoise">
                <Icon size={20} strokeWidth={2.2} />
              </div>
              <p className="font-display text-sm font-bold text-navy">{cat}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
