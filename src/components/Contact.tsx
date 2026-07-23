import { useState } from 'react'
import { MapPin, Phone, MessageCircle, Clock, Mail, Navigation } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import { siteConfig } from '@/data/site-config'

export function Contact() {
  const { t } = useLang()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="bg-navy-deep py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-turquoise">
            {t.contact.kicker}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">{t.contact.text}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InfoRow icon={MapPin} label={t.contact.address} />
              <InfoRow icon={Clock} label={t.contact.hours} />
              <InfoRow icon={Phone} label={t.contact.phone} href={siteConfig.phoneHref} />
              <InfoRow icon={Mail} label={t.contact.email} href={`mailto:${siteConfig.email}`} />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-display text-sm font-bold text-navy shadow-card transition hover:bg-cloud"
              >
                <Navigation size={16} /> {t.contact.ctaDirections}
              </a>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-5 py-2.5 font-display text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Phone size={16} /> {t.contact.ctaCall}
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-turquoise px-5 py-2.5 font-display text-sm font-bold text-navy-deep transition hover:brightness-105"
              >
                <MessageCircle size={16} /> {t.contact.ctaWhatsapp}
              </a>
            </div>

            <div className="mt-3 overflow-hidden rounded-3xl border border-white/10 shadow-soft">
              <iframe
                title="Mapa de SmartShop El Campello"
                src={siteConfig.mapsEmbedUrl}
                className="h-64 w-full grayscale-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-soft sm:p-9">
            <h3 className="font-display text-xl font-bold text-navy">{t.contact.formTitle}</h3>

            {status === 'sent' ? (
              <div className="mt-6 rounded-2xl bg-turquoise-soft p-6 text-center">
                <p className="font-display text-sm font-bold text-navy">{t.contact.form.success}</p>
              </div>
            ) : (
              <form
                name="contacto"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <input type="hidden" name="form-name" value="contacto" />
                <p className="hidden">
                  <label>
                    No rellenar: <input name="bot-field" />
                  </label>
                </p>

                <Field label={t.contact.form.name} name="name" required />
                <Field label={t.contact.form.phone} name="phone" type="tel" required />
                <Field label={t.contact.form.device} name="device" className="sm:col-span-2" />
                <Field label={t.contact.form.problem} name="problem" className="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-navy">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full rounded-xl border border-mist bg-cloud px-4 py-3 text-sm text-ink outline-none transition focus:border-blue focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="sm:col-span-2 mt-1 rounded-full bg-blue px-6 py-3.5 font-display text-sm font-bold text-white shadow-card transition hover:bg-navy disabled:opacity-60"
                >
                  {status === 'sending' ? '…' : t.contact.form.submit}
                </button>
                {status === 'error' && (
                  <p className="sm:col-span-2 text-sm text-red-vintage">
                    No se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoRow({
  icon: Icon,
  label,
  href,
}: {
  icon: typeof MapPin
  label: string
  href?: string
}) {
  const content = (
    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
      <Icon size={18} className="mt-0.5 shrink-0 text-turquoise" />
      <span className="text-sm text-white/85">{label}</span>
    </div>
  )
  return href ? (
    <a href={href} className="block transition hover:bg-white/10 rounded-2xl">
      {content}
    </a>
  ) : (
    content
  )
}

function Field({
  label,
  name,
  type = 'text',
  required,
  className = '',
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-mist bg-cloud px-4 py-3 text-sm text-ink outline-none transition focus:border-blue focus:bg-white"
      />
    </div>
  )
}
