import { Star } from 'lucide-react'
import { useLang } from '@/lib/lang-context'

function Stars() {
  return (
    <div className="flex gap-0.5 text-[#f2b23c]">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  )
}

export function Reviews() {
  const { t } = useLang()

  return (
    <section id="opiniones" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-blue">
            {t.reviews.kicker}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {t.reviews.title}
          </h2>
        </div>
        <a
          href="https://www.google.com/search?q=smartshop+el+campello"
          target="_blank"
          rel="noreferrer"
          className="shrink-0 rounded-full border-2 border-navy px-5 py-2.5 font-display text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
        >
          {t.reviews.cta}
        </a>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.reviews.items.map((review, i) => (
          <div
            key={review.author + i}
            className={`rounded-3xl border border-mist bg-white p-7 shadow-card ${
              i === 0 ? 'lg:col-span-2' : ''
            }`}
          >
            <Stars />
            <p className="mt-4 text-[15px] leading-relaxed text-ink/80">&ldquo;{review.text}&rdquo;</p>
            <p className="mt-5 font-display text-sm font-bold text-navy">{review.author}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
