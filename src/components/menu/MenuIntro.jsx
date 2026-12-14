import { Flame, Info, ReceiptText, ShoppingBag } from 'lucide-react'
import { SITE } from '../../data/site'

const FACTS = [
  {
    icon: ShoppingBag,
    label: 'Para llevar',
    value: 'Retiro en el restaurante',
  },
  {
    icon: ReceiptText,
    label: 'Precios',
    value: 'IVA incluido · 10% de servicio no incluido',
  },
  {
    icon: Info,
    label: 'Fotografías',
    value: 'Las imágenes referenciales están señaladas',
  },
]

export default function MenuIntro() {
  return (
    <section
      id="menu"
      className="relative scroll-mt-24 overflow-hidden bg-cream px-5 pb-8 pt-20 sm:px-8 sm:pb-10 sm:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-charcoal/10"
      />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.32em] text-charcoal/50">
              <Flame size={12} className="text-terracotta" aria-hidden="true" />
              <span>La carta</span>
              <span className="h-px w-10 bg-charcoal/20" aria-hidden="true" />
              <span>Vida &amp; Fuego</span>
            </div>

            <div className="mt-5 flex items-end gap-5">
              <h2 className="font-script text-[clamp(4.5rem,9vw,8rem)] leading-[1] text-terracotta">
                Menú
              </h2>
              <span
                className="mb-4 hidden h-px flex-1 bg-charcoal/15 sm:block"
                aria-hidden="true"
              />
              <span className="mb-3 hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.24em] text-charcoal/35 sm:block">
                Fuego, encuentro
                <br />y sabor
              </span>
            </div>

            <p className="mt-7 max-w-xl font-display text-[1.65rem] font-light italic leading-[1.2] text-charcoal/80 sm:text-[2rem]">
              Elige tus platos, personaliza cada detalle y envía tu pedido para llevar.
            </p>
          </div>

          <div className="lg:pb-1">
            <p className="max-w-md text-[12px] leading-relaxed text-charcoal/55">
              Nuestra carta reúne entradas para comenzar, platos al centro, cortes a la
              parrilla, cócteles y un final dulce. Toca cualquier plato para ver sus detalles,
              opciones y precio.
            </p>

            <div className="mt-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {FACTS.map((fact) => {
                const Icon = fact.icon
                return (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-charcoal/10 bg-ivory/60 px-3.5 py-3"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.18em] text-terracotta/65">
                      <Icon size={10} strokeWidth={1.8} aria-hidden="true" />
                      {fact.label}
                    </div>
                    <p className="mt-1.5 text-[9.5px] leading-snug text-charcoal/55">
                      {fact.value}
                    </p>
                  </div>
                )
              })}
            </div>

            <p className="mt-3 font-mono text-[7px] uppercase leading-relaxed tracking-[0.08em] text-charcoal/35">
              {SITE.priceNotice}
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-hidden border-y border-charcoal/10 py-2.5">
          <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.26em] text-charcoal/35">
            {Array.from({ length: 2 }).map((_, group) => (
              <div key={group} className="flex items-center gap-8" aria-hidden={group === 1}>
                <span>El fuego reúne</span>
                <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
                <span>El sabor permanece</span>
                <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
                <span>Pedidos para llevar</span>
                <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
                <span>Retiro en el restaurante</span>
                <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
                <span>El fuego reúne</span>
                <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
                <span>El sabor permanece</span>
                <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
                <span>Pedidos para llevar</span>
                <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
                <span>Retiro en el restaurante</span>
                <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
