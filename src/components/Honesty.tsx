import { CheckCircle2 } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import mostrador from '@/images/smartshop-mostrador.png'

export function Honesty() {
  const { t } = useLang()

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-navy-deep">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,_rgba(23,195,178,0.25),_transparent_60%)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-[28px] shadow-soft ring-1 ring-white/10">
            <img
              src={mostrador}
              alt="Mostrador azul de SmartShop y DIGI en El Campello, con expositores de accesorios"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
        </div>

        <div className="relative order-1 z-10 lg:order-2">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-turquoise">
            {t.honesty.kicker}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            {t.honesty.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/70">{t.honesty.text}</p>

          <ul className="mt-7 space-y-3.5">
            {t.honesty.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-white/90">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-turquoise" strokeWidth={2.2} />
                <span className="text-sm sm:text-base">{point}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 border-l-2 border-red-vintage pl-4 font-display text-lg font-semibold italic text-white">
            {t.honesty.highlight}
          </p>

          <a
            href="#contacto"
            className="mt-8 inline-block rounded-full bg-turquoise px-7 py-3.5 font-display text-sm font-bold text-navy-deep shadow-soft transition hover:brightness-105"
          >
            {t.honesty.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
