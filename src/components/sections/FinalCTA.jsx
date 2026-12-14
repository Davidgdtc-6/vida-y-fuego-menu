import { ArrowRight, Flame, Phone } from 'lucide-react'
import { SITE } from '../../data/site'
import { assetUrl } from '../../lib/assets'
import Logo from '../ui/Logo'
import GlassFinish from '../liquid-glass/GlassFinish'

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-terracotta-deep py-16 text-cream sm:py-20 lg:py-24">
      <img
        src={assetUrl('images/embers-1800.webp')}
        srcSet={`${assetUrl('images/embers-900.webp')} 900w, ${assetUrl('images/embers-1800.webp')} 1800w`}
        sizes="100vw"
        alt=""
        width={1800}
        height={900}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_120%,rgba(198,166,106,0.28),transparent_55%)]"
      />

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="flex flex-col items-center">
          <Logo tone="cream" className="h-auto w-24 opacity-90 sm:w-28" decorative />
          <span className="mt-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.3em] text-cream/55">
            <Flame size={11} aria-hidden="true" />
            Pedidos para llevar
          </span>
        </div>

        <h2 className="mt-4 font-script text-[clamp(2.6rem,5.5vw,5rem)] leading-[1.02] text-cream">
          Nos vemos alrededor
          <br className="hidden sm:block" /> del fuego.
        </h2>
        <p className="mx-auto mt-4 max-w-lg font-display text-lg font-light italic leading-snug text-cream/75 sm:text-xl">
          Arma tu pedido y retíralo en el restaurante.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#/carta"
            data-glass-host=""
            className="group relative inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-cream px-6 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-all duration-300 hover:scale-[1.03] hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-14 sm:w-auto sm:px-8"
          >
            <GlassFinish
              material="clear"
              tint={0.74}
              pull={false}
              optics={{
                tintColor: 'rgb(245, 243, 237)',
                borderColor: '#ffffff',
                borderAlpha: 0.5,
                shadow: 0.8,
              }}
            />
            <span className="relative z-10">Armar mi pedido</span>
            <ArrowRight
              size={14}
              className="relative z-10 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-cream/50 sm:flex-row sm:gap-5">
          <a
            href={`tel:+${SITE.whatsapp}`}
            className="inline-flex items-center gap-1.5 transition hover:text-cream"
          >
            <Phone size={10} aria-hidden="true" />
            {SITE.phoneDisplay}
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-cream/30 sm:block" aria-hidden="true" />
          <span>Retiro en el restaurante</span>
        </div>
      </div>
    </section>
  )
}
