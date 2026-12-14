import { useRef } from 'react'
import {
  ArrowRight,
  Compass,
  MessageCircle,
  SlidersHorizontal,
} from 'lucide-react'
import { PROCESS_STEPS, SITE } from '../../data/site'
import { useSectionReveal } from '../../hooks/useSectionReveal'

const ICONS = {
  compass: Compass,
  sliders: SlidersHorizontal,
  message: MessageCircle,
}

export default function Process() {
  const ref = useRef(null)
  useSectionReveal(ref)

  return (
    <section
      ref={ref}
      id="como-pedir"
      className="relative scroll-mt-28 overflow-hidden bg-ivory py-16 sm:py-20 lg:py-24"
      aria-labelledby="process-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 select-none font-script text-[16rem] leading-none text-terracotta/[0.045]"
      >
        03
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-reveal="heading">
          <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-charcoal/45">
            <span className="h-px w-8 bg-terracotta/40" aria-hidden="true" />
            Cómo pedir
          </div>
          <h2 className="mt-4 font-script text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.02] text-terracotta">
            Así de simple
          </h2>
          <p
            id="process-title"
            className="mt-5 max-w-md font-display text-[1.5rem] font-light italic leading-snug text-charcoal/75 sm:text-[1.75rem]"
          >
            Del menú a tu mesa en tres pasos.
          </p>
          <p className="mt-3 max-w-sm text-[11.5px] leading-relaxed text-charcoal/50">
            Elegir, personalizar y enviar. Tu pedido se envía por WhatsApp para confirmar el
            retiro en el restaurante.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href="#/carta"
              className="vf-glass-tint group inline-flex h-11 items-center gap-2 rounded-full bg-charcoal px-5 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Empezar mi pedido
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={`tel:+${SITE.whatsapp}`}
              className="vf-glass-chip inline-flex h-11 items-center gap-2 rounded-full border px-5 font-mono text-[9px] tracking-[0.06em] text-charcoal/65 transition hover:border-terracotta/35 hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              {SITE.phoneDisplay}
            </a>
          </div>
          <p className="mt-4 flex items-start gap-1.5 font-mono text-[7px] uppercase leading-relaxed tracking-[0.08em] text-charcoal/35">
            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-terracotta/50" aria-hidden="true" />
            No se realiza ningún cobro en línea. El pedido se confirma por WhatsApp.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:gap-4">
          {PROCESS_STEPS.map((step) => {
            const Icon = ICONS[step.icon] ?? Compass
            return (
              <article
                key={step.number}
                data-reveal="item"
                className="vf-glass-card group relative flex flex-col justify-between rounded-[1.75rem] border p-5 transition-colors duration-500 sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="font-display text-[3.4rem] font-light leading-none text-terracotta/25">
                      {step.number}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-charcoal/10 text-terracotta transition group-hover:border-terracotta/30 group-hover:bg-terracotta group-hover:text-cream">
                      <Icon size={14} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-charcoal/50">
                    {step.text}
                  </p>
                </div>
                <span
                  className="mt-6 h-px w-full bg-charcoal/10"
                  aria-hidden="true"
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
