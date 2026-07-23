import {
  HeartHandshake,
  Laptop,
  MessagesSquare,
  Plug,
  Smartphone,
  Tablet,
} from 'lucide-react'
import { useLang } from '@/lib/lang-context'

const icons = [Smartphone, Laptop, Tablet, MessagesSquare, Plug, HeartHandshake]

export function Services() {
  const { t } = useLang()

  return (
    <section id="reparaciones" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="max-w-2xl">
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-blue">
          {t.services.kicker}
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
          {t.services.title}
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map((item, i) => {
          const Icon = icons[i]
          const offset = i % 3 === 1 ? 'lg:translate-y-6' : ''
          return (
            <div
              key={item.title}
              className={`group relative rounded-3xl border border-mist bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-soft ${offset}`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-turquoise transition group-hover:bg-blue group-hover:text-white">
                <Icon size={22} strokeWidth={2} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{item.text}</p>
            </div>
          )
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="#contacto"
          className="rounded-full bg-blue px-7 py-3.5 font-display text-sm font-bold text-white shadow-card transition hover:bg-navy"
        >
          {t.services.cta}
        </a>
      </div>
    </section>
  )
}
