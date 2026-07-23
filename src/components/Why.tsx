import { Globe2, HandCoins, Smartphone, Users } from 'lucide-react'
import { useLang } from '@/lib/lang-context'

const icons = [Users, Smartphone, HandCoins, Globe2]

export function Why() {
  const { t } = useLang()

  return (
    <section className="bg-cloud py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-blue">
            {t.why.kicker}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {t.why.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/65">{t.why.text}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.items.map((item, i) => {
            const Icon = icons[i]
            return (
              <div
                key={item}
                className="rounded-3xl border border-mist bg-white p-6 shadow-card"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-turquoise">
                  <Icon size={20} strokeWidth={2.2} />
                </div>
                <p className="mt-5 font-display text-base font-bold leading-snug text-navy">{item}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
