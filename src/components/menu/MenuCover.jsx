import { ArrowRight, Flame } from 'lucide-react'
import { CATEGORIES } from '../../data/menu'
import { assetUrl } from '../../lib/assets'

/**
 * Portada de la carta: la cubierta del menú interactivo.
 *
 * Es la primera pantalla de la web. Se presenta como la tapa de una carta
 * física —terracota, filete dorado y una foto de la cocina— con una única
 * acción clara: abrir la carta. El resto de la experiencia (categorías,
 * buscador, carrito) vive detrás de ese botón.
 */
export default function MenuCover() {
  const categoryCount = CATEGORIES.length

  return (
    <section
      aria-labelledby="cover-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-cream text-charcoal"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(198,166,106,0.22),transparent_64%)] sm:h-[46rem] sm:w-[46rem]" />
        <span className="absolute -left-10 top-20 select-none font-script text-[15rem] leading-none text-terracotta/[0.045] sm:left-0 sm:text-[23rem]">
          V&amp;F
        </span>
        <span className="absolute -bottom-16 -right-6 select-none font-script text-[13rem] leading-none text-forest/[0.05] sm:text-[19rem]">
          La carta
        </span>
        <span className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-terracotta/[0.07] sm:h-[38rem] sm:w-[38rem]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pb-9 pt-24 sm:px-6 sm:pb-6 sm:pt-24">
        <span className="cover-rise vf-glass-chip inline-flex h-7 items-center gap-2 rounded-full border px-3.5 font-mono text-[6.5px] uppercase tracking-[0.24em] text-charcoal/55">
          <Flame size={9} className="text-terracotta" aria-hidden="true" />
          Menú interactivo
        </span>

        <div className="cover-rise relative mt-4 w-full max-w-[21.5rem] [animation-delay:90ms] sm:max-w-[24.5rem]">
          <div
            aria-hidden="true"
            className="absolute inset-x-2.5 -bottom-2.5 top-1.5 rounded-[1.8rem] border border-charcoal/10 bg-ivory shadow-[0_30px_60px_-38px_rgba(23,22,20,0.5)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-5 -bottom-5 top-3.5 rounded-[1.7rem] border border-charcoal/[0.06] bg-ivory/75"
          />

          <article className="relative overflow-hidden rounded-[1.8rem] border border-terracotta-deep/50 bg-[linear-gradient(155deg,#812d1a_0%,#96351f_44%,#6e2515_100%)] text-cream shadow-[0_48px_100px_-40px_rgba(80,28,14,0.68),inset_0_1px_0_rgba(255,255,255,0.14)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_0%,rgba(198,166,106,0.3),transparent_56%),radial-gradient(circle_at_84%_100%,rgba(23,22,20,0.38),transparent_62%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[1.4rem] border border-gold/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-8 left-3 w-px bg-[linear-gradient(180deg,transparent,rgba(198,166,106,0.6),transparent)]"
            />

            <div className="relative px-5 py-5 text-center sm:px-7 sm:py-5">
              <span className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-cream/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] sm:h-11 sm:w-11">
                <img
                  src={assetUrl('brand/logo-web-flame.png')}
                  alt=""
                  width={173}
                  height={320}
                  className="flame-flicker h-6 w-auto sm:h-[1.65rem]"
                />
              </span>

              <p className="mt-2 font-script text-[2.15rem] leading-none text-cream sm:text-[2.35rem]">
                Vida &amp; Fuego
              </p>
              <p className="mt-1 pl-[0.5em] font-mono text-[6px] uppercase tracking-[0.5em] text-gold/80 sm:text-[6.5px]">
                Restóbar
              </p>

              <div className="mx-auto mt-3.5 flex w-full max-w-[12rem] items-center justify-center gap-2.5">
                <span className="h-px flex-1 bg-gold/25" aria-hidden="true" />
                <Flame size={10} className="text-gold/75" aria-hidden="true" />
                <span className="h-px flex-1 bg-gold/25" aria-hidden="true" />
              </div>

              <p className="mt-3 font-mono text-[6.5px] uppercase tracking-[0.34em] text-cream/55">
                Carta
              </p>
              <h1
                id="cover-title"
                className="mt-0.5 font-display text-[2.7rem] font-light italic leading-[0.9] tracking-[-0.02em] text-cream sm:text-[3rem]"
              >
                La carta
              </h1>
              <p className="mx-auto mt-1.5 max-w-[15rem] text-[11px] font-light leading-relaxed text-cream/65 sm:text-[11.5px]">
                Cocina a la parrilla, platos para compartir y bar.
              </p>

              <figure className="relative mt-3.5 overflow-hidden rounded-[1.05rem] border border-cream/15">
                <img
                  src={assetUrl('images/hero-shichirin-1800.webp')}
                  srcSet={`${assetUrl('images/hero-shichirin-900.webp')} 900w, ${assetUrl('images/hero-shichirin-1800.webp')} 1800w`}
                  sizes="(min-width: 640px) 22rem, 18rem"
                  alt="Shichirin al carbón con carnes y mariscos en Vida & Fuego"
                  width={1200}
                  height={1800}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-[5.75rem] w-full object-cover object-[50%_28%] sm:h-[5.5rem]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(0deg,rgba(23,22,20,0.78),rgba(23,22,20,0.06)_58%)]"
                />
                <figcaption className="absolute inset-x-3 bottom-2 flex items-end justify-between gap-2">
                  <span className="font-script text-[1.15rem] leading-none text-cream sm:text-[1.25rem]">
                    Shichirin al carbón
                  </span>
                  <span className="mb-0.5 hidden font-mono text-[5.5px] uppercase tracking-[0.18em] text-cream/55 min-[360px]:inline sm:text-[6px]">
                    Para compartir
                  </span>
                </figcaption>
              </figure>

              <a
                href="#/carta"
                className="vf-glass-tint group mt-3.5 inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-full bg-cream px-6 font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-charcoal transition-all duration-300 hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold active:scale-[0.99] sm:h-12 sm:text-[9.5px]"
              >
                Abrir la carta
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <p className="mt-2.5 font-mono text-[6px] uppercase tracking-[0.18em] text-cream/45 sm:text-[6.5px]">
                {categoryCount} categorías · Cocina &amp; bar
              </p>
            </div>
          </article>
        </div>

        <p className="cover-rise mt-4 max-w-sm text-center font-display text-[1.15rem] font-light italic leading-snug text-charcoal/60 [animation-delay:180ms] sm:mt-5 sm:text-[1.3rem]">
          El fuego reúne. El sabor permanece.
        </p>
        <p className="cover-rise mt-1 font-mono text-[6.5px] uppercase tracking-[0.22em] text-charcoal/35 [animation-delay:240ms]">
          Pedidos para llevar · Retiro en el restaurante
        </p>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-28 left-5 hidden flex-col items-center gap-3 xl:flex"
      >
        <span className="h-14 w-px bg-charcoal/10" />
        <span className="font-mono text-[6.5px] uppercase tracking-[0.4em] text-charcoal/25 [writing-mode:vertical-rl]">
          Carta interactiva
        </span>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-28 right-5 hidden flex-col items-center gap-3 xl:flex"
      >
        <span className="h-14 w-px bg-charcoal/10" />
        <span className="font-mono text-[6.5px] uppercase tracking-[0.4em] text-charcoal/25 [writing-mode:vertical-rl]">
          Vida &amp; Fuego · Restóbar
        </span>
      </div>
    </section>
  )
}
