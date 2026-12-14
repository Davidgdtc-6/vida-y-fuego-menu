import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function InfoWindow({ children }) {
  return (
    <div className="min-h-[100svh] bg-cream">
      <div className="mx-auto max-w-7xl px-5 pt-[6.25rem] sm:px-8 sm:pt-28">
        <a
          href="#/carta"
          className="vf-glass-chip inline-flex h-9 items-center gap-1.5 rounded-full border px-3 font-mono text-[7.5px] uppercase tracking-[0.16em] text-charcoal/50 transition hover:border-terracotta/30 hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
        >
          <ArrowLeft size={12} aria-hidden="true" />
          La carta
        </a>
      </div>

      {children}

      <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 px-5 pb-10 pt-2 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[7px] uppercase leading-relaxed tracking-[0.1em] text-charcoal/35">
          El fuego reúne. El sabor permanece.
        </p>
        <a
          href="#/carta"
          className="vf-glass-tint group inline-flex h-10 items-center gap-2 rounded-full bg-charcoal px-5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.16em] text-cream transition hover:bg-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Explorar la carta
          <ArrowRight
            size={12}
            className="transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  )
}
