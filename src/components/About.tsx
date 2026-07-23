import { useLang } from '@/lib/lang-context'
import mostrador from '@/images/smartshop-mostrador.png'

export function About() {
  const { t } = useLang()

  return (
    <section id="nosotros" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-blue">
            {t.about.kicker}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/70">{t.about.text}</p>
          <p className="mt-4 text-base leading-relaxed text-ink/70">{t.about.text2}</p>

          <div className="mt-7 rounded-2xl border-l-4 border-turquoise bg-turquoise-soft p-5">
            <p className="font-display text-sm font-semibold text-navy">{t.about.team}</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] shadow-soft">
          <img
            src={mostrador}
            alt="Equipo y mostrador de SmartShop en El Campello"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
