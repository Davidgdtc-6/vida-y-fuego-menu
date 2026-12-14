import { ArrowUp, Flame, Instagram, Phone, ShoppingBag } from 'lucide-react'
import { CATEGORIES } from '../data/menu'
import { FOOTER_LINKS, SITE } from '../data/site'
import Logo from './ui/Logo'

const MENU_LINKS = ['entradas', 'compartir', 'carnes', 'postres', 'bebidas', 'bar']

export default function Footer() {
  const menuLinks = MENU_LINKS.map((id) => CATEGORIES.find((category) => category.id === id)).filter(
    Boolean,
  )
  const year = new Date().getFullYear()

  return (
    <footer id="contacto" className="relative overflow-hidden bg-charcoal text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-10 select-none font-script text-[17rem] leading-none text-cream/[0.025]"
      >
        V&amp;F
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-28 pt-14 sm:px-8 sm:pt-16 lg:pb-16">
        <div className="grid gap-10 border-b border-cream/10 pb-10 lg:grid-cols-[1.15fr_0.55fr_0.55fr_0.75fr] lg:gap-8">
          <div>
            <a
              href="#/"
              className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              aria-label="Vida & Fuego, volver al inicio"
            >
              <Logo tone="cream" className="h-auto w-20 sm:w-24" decorative width={705} height={506} />
              <span className="flex flex-col">
                <span className="font-script text-3xl leading-none text-cream">Vida &amp; Fuego</span>
                <span className="mt-1 font-mono text-[7px] uppercase tracking-[0.4em] text-cream/45">
                  Restóbar
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs font-display text-lg font-light italic leading-snug text-cream/60">
              {SITE.tagline}. El fuego reúne, el sabor permanece.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-cream/15 px-3.5 font-mono text-[8px] uppercase tracking-[0.1em] text-cream/65 transition hover:border-gold/50 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Instagram size={11} aria-hidden="true" />
                {SITE.instagram}
              </a>
              <a
                href={SITE.instagramSecondaryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-cream/15 px-3.5 font-mono text-[8px] uppercase tracking-[0.1em] text-cream/65 transition hover:border-gold/50 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Instagram size={11} aria-hidden="true" />
                {SITE.instagramSecondary}
              </a>
            </div>
          </div>

          <nav aria-label="Enlaces del sitio">
            <h3 className="font-mono text-[8px] uppercase tracking-[0.24em] text-cream/35">
              Explora
            </h3>
            <ul className="mt-3.5 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-[10.5px] text-cream/60 transition hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Categorías destacadas">
            <h3 className="font-mono text-[8px] uppercase tracking-[0.24em] text-cream/35">
              La carta
            </h3>
            <ul className="mt-3.5 space-y-2">
              {menuLinks.map((category) => (
                <li key={category.id}>
                  <a
                    href={`#/carta/${category.id}`}
                    className="text-[10.5px] text-cream/60 transition hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-[8px] uppercase tracking-[0.24em] text-cream/35">
              Pedidos &amp; contacto
            </h3>
            <a
              href={`tel:+${SITE.whatsapp}`}
              className="mt-3.5 inline-flex items-center gap-2 text-[12px] text-cream/75 transition hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Phone size={12} aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
            <p className="mt-2.5 max-w-[15rem] text-[10px] leading-relaxed text-cream/45">
              Pedidos para llevar con retiro en el restaurante. La confirmación se realiza por
              WhatsApp.
            </p>
            <a
              href="#/carta"
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-cream px-4 font-sans text-[8.5px] font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ShoppingBag size={12} aria-hidden="true" />
              Armar mi pedido
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-1.5">
            <p className="font-mono text-[7px] uppercase leading-relaxed tracking-[0.08em] text-cream/30">
              {SITE.priceNotice}
            </p>
            <p className="font-mono text-[7px] uppercase leading-relaxed tracking-[0.08em] text-cream/30">
              Las fotografías referenciales están señaladas. La disponibilidad de los platos se
              confirma al recibir el pedido.
            </p>
            <p className="pt-1 font-mono text-[7px] uppercase tracking-[0.08em] text-cream/25">
              © {year} Vida &amp; Fuego Restóbar. Todos los derechos reservados.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.16em] text-cream/25 sm:flex">
              <Flame size={10} aria-hidden="true" /> El fuego reúne
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex h-10 items-center gap-2 rounded-full border border-cream/15 px-4 font-mono text-[7.5px] uppercase tracking-[0.14em] text-cream/50 transition hover:border-cream/40 hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Volver arriba
              <ArrowUp
                size={11}
                className="transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
