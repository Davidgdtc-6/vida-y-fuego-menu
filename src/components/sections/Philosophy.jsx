import { useRef } from 'react'
import { ArrowUpRight, Flame } from 'lucide-react'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import ProductImage from '../ui/ProductImage'

const PILLARS = [
  {
    number: '01',
    title: 'Fuego',
    text: 'La parrilla como punto de partida: brasas, tiempo y gestos sencillos.',
  },
  {
    number: '02',
    title: 'Encuentro',
    text: 'Platos al centro y una mesa pensada para quedarse un poco más.',
  },
  {
    number: '03',
    title: 'Sabor',
    text: 'Recetas de casa, ingredientes frescos y una carta que celebra el compartir.',
  },
]

export default function Philosophy() {
  const ref = useRef(null)
  useSectionReveal(ref)

  return (
    <section
      ref={ref}
      id="nosotros"
      className="relative scroll-mt-28 overflow-hidden bg-cream py-16 sm:py-20 lg:py-28"
      aria-labelledby="philosophy-title"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div data-reveal="heading" className="relative">
          <div className="relative mx-auto w-full max-w-[26rem]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[10rem_10rem_2rem_2rem] bg-forest sm:rounded-arch">
              <ProductImage
                slug="table-spread"
                alt="Mesa de Vida & Fuego con platos para compartir"
                className="h-full w-full object-cover"
                sizes="(min-width:1024px) 38vw, (min-width:640px) 60vw, 100vw"
                large
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-cream/65">
                  Alrededor de la mesa
                </span>
                <p className="mt-1 font-script text-3xl leading-none text-cream sm:text-4xl">
                  El fuego se comparte
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-3 hidden w-32 overflow-hidden rounded-2xl border-4 border-cream bg-forest shadow-float sm:block lg:-right-8 lg:w-40">
              <div className="aspect-square">
                <ProductImage
                  slug="hero-picana"
                  alt="Corte a la parrilla"
                  className="h-full w-full object-cover"
                  sizes="160px"
                  large
                />
              </div>
            </div>

            <div className="vf-glass-chip absolute -left-4 top-10 hidden items-center gap-2 rounded-full border px-3 py-2 sm:flex lg:-left-6">
              <Flame size={13} className="text-terracotta" aria-hidden="true" />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-charcoal/55">
                Cocina a la parrilla
              </span>
            </div>
          </div>
        </div>

        <div>
          <div
            data-reveal="heading"
            className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-charcoal/45"
          >
            <span className="h-px w-8 bg-terracotta/40" aria-hidden="true" />
            Nuestra filosofía
          </div>

          <h2
            id="philosophy-title"
            className="mt-4 max-w-xl font-display text-[clamp(2.4rem,4.8vw,4.2rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
          >
            El fuego no solo cocina:
            <span className="font-script text-terracotta"> reúne.</span>
          </h2>

          <p className="mt-5 max-w-lg text-[12px] leading-relaxed text-charcoal/55">
            En Vida &amp; Fuego, el fuego es el punto de encuentro. Nos gusta la cocina que se
            comparte, los sabores que se recuerdan y las conversaciones que se alargan. Cada
            plato está pensado para pasar de mano en mano.
          </p>

          <div className="mt-7 space-y-0">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                data-reveal="item"
                className="group flex gap-4 border-t border-charcoal/10 py-4 last:border-b"
              >
                <span className="mt-0.5 font-mono text-[8px] tabular-nums text-terracotta/45">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-charcoal/50">
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#/carta"
            className="group mt-6 inline-flex items-center gap-2 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-terracotta transition hover:text-terracotta-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
          >
            Descubrir la carta
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
