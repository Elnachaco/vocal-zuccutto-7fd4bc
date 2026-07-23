import { MessageCircle, ShieldCheck, Wrench, Zap } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import { siteConfig } from '@/data/site-config'
import fachada from '@/images/smartshop-fachada.png'

const benefitIcons = [ShieldCheck, Zap, Wrench]

export function Hero() {
  const { t } = useLang()

  return (
    <section id="inicio" className="relative overflow-hidden bg-cloud">
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-40 h-72 w-72 rounded-full bg-turquoise/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="animate-fade-up relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-white px-4 py-1.5 font-display text-xs font-bold tracking-wide text-blue">
            {t.hero.trust}
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{t.hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#reparaciones"
              className="rounded-full bg-navy px-6 py-3.5 font-display text-sm font-bold text-white shadow-soft transition hover:bg-navy-deep"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-turquoise px-6 py-3 font-display text-sm font-bold text-navy transition hover:bg-turquoise/10"
            >
              <MessageCircle size={18} />
              {t.hero.ctaSecondary}
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {t.hero.benefits.map((b, i) => {
              const Icon = benefitIcons[i]
              return (
                <div key={b.title} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-turquoise-soft text-turquoise">
                    <Icon size={20} strokeWidth={2.2} />
                  </div>
                  <div>
                    <dt className="font-display text-sm font-bold text-navy">{b.title}</dt>
                    <dd className="mt-0.5 text-sm text-ink/60">{b.desc}</dd>
                  </div>
                </div>
              )
            })}
          </dl>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[28px] shadow-soft">
            <img
              src={fachada}
              alt="Fachada de la tienda SmartShop, distribuidor oficial DIGI, en El Campello"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent p-6">
              <p className="font-display text-sm font-bold text-white">SmartShop · El Campello</p>
              <p className="text-xs text-white/75">Distribuidor oficial DIGI</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 shadow-card sm:block">
            <p className="font-display text-3xl font-extrabold text-blue">3</p>
            <p className="text-xs font-semibold text-ink/60">idiomas de atención</p>
          </div>
        </div>
      </div>
    </section>
  )
}
