import { useEffect, useState } from 'react'
import { Menu, Phone, ShoppingBag, X } from 'lucide-react'
import { NAV_LINKS, SITE } from '../data/site'
import { assetUrl } from '../lib/assets'
import { useCart } from '../context/CartContext'

const ACTIVE_BY_ROUTE = {
  home: 'menu',
  categories: 'menu',
  category: 'menu',
  about: 'nosotros',
  how: 'como-pedir',
}

export default function Navbar({ route }) {
  const cart = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const activeId = ACTIVE_BY_ROUTE[route?.name] ?? 'menu'
  const isHome = route?.name === 'home'
  const isMenu = route?.name === 'categories' || route?.name === 'category'
  const isDark = isHome || isMenu

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 28)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [route?.key])

  const cartLabel =
    cart.count === 0
      ? 'Abrir pedido, vacío'
      : `Abrir pedido, ${cart.count} ${cart.count === 1 ? 'producto' : 'productos'}`

  return (
    <header className="fixed inset-x-0 top-3 z-[70] px-3 sm:top-4 sm:px-5">
      <div
        className={`group/bar relative mx-auto max-w-6xl rounded-[1.75rem] border backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 sm:rounded-full ${
          isDark
            ? `shadow-[0_26px_70px_-30px_rgba(0,0,0,0.75)] ${
                scrolled ? 'border-cream/25 bg-charcoal/45' : 'border-cream/25 bg-charcoal/30'
              }`
            : `shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_24px_60px_-34px_rgba(23,22,20,0.38)] ${
                scrolled ? 'border-white/80 bg-ivory/65' : 'border-white/65 bg-ivory/40'
              }`
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <span
            className={`absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
              isDark ? 'via-white/55' : 'via-white/90'
            }`}
          />
          <span
            className={`absolute -top-16 left-[18%] h-28 w-[46%] rounded-full blur-2xl ${
              isDark ? 'bg-white/[0.09]' : 'bg-white/40'
            }`}
          />
          <span
            className={`absolute inset-0 bg-gradient-to-b ${
              isDark
                ? 'from-white/[0.07] via-transparent to-white/[0.025]'
                : 'from-white/25 via-transparent to-white/[0.08]'
            }`}
          />
        </div>

        <nav
          className="relative flex items-center justify-between gap-2 px-2.5 py-2 sm:px-3"
          aria-label="Navegación principal"
        >
          <a
            href="#/"
            className="group flex min-w-0 items-center gap-1.5 rounded-full py-1 pl-1 pr-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta sm:gap-3"
            aria-label="Vida & Fuego, ir al inicio"
          >
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-transform duration-500 group-hover:rotate-6 max-[339px]:hidden sm:h-10 sm:w-10 ${
                isDark
                  ? 'border-cream/25 bg-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]'
                  : 'border-charcoal/10 bg-ivory shadow-[0_2px_12px_rgba(23,22,20,0.12)]'
              }`}
            >
              <img
                src={assetUrl('brand/logo-web-flame.png')}
                alt=""
                width={173}
                height={320}
                className="h-4 w-auto sm:h-7"
              />
            </span>
            <span className="flex min-w-0 flex-col">
              <span
                className={`truncate font-script text-[1.15rem] leading-none max-[374px]:text-[1.04rem] sm:text-[1.7rem] ${
                  isDark ? 'text-cream' : 'text-terracotta'
                }`}
              >
                Vida &amp; Fuego
              </span>
              <span
                className={`mt-0.5 font-mono text-[7px] uppercase leading-none tracking-[0.42em] sm:text-[7.5px] ${
                  isDark ? 'text-cream/50' : 'text-charcoal/45'
                }`}
              >
                Restóbar
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((link) => {
              const active = link.id === activeId
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex h-9 items-center rounded-full px-3.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:px-4 ${
                      isDark
                        ? active
                          ? 'bg-cream/[0.14] text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                          : 'text-cream/60 hover:bg-white/[0.08] hover:text-cream'
                        : active
                          ? 'bg-white/75 text-terracotta shadow-[0_2px_10px_rgba(23,22,20,0.08)]'
                          : 'text-charcoal/60 hover:bg-white/50 hover:text-terracotta'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={`tel:+${SITE.whatsapp}`}
              className={`hidden h-10 items-center gap-2 rounded-full border px-3.5 font-mono text-[10px] tracking-[0.08em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold xl:flex ${
                isDark
                  ? 'border-cream/15 bg-white/[0.04] text-cream/65 hover:border-gold/40 hover:text-gold'
                  : 'border-charcoal/10 bg-white/35 text-charcoal/65 hover:border-terracotta/30 hover:text-terracotta'
              }`}
            >
              <Phone size={12} strokeWidth={1.8} aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => cart.openCart('cart')}
              className={`relative inline-flex h-10 items-center gap-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-4 ${
                isDark
                  ? 'bg-cream px-3.5 text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-gold'
                  : 'bg-charcoal px-3.5 text-cream shadow-[0_6px_18px_-10px_rgba(23,22,20,0.65)] hover:bg-terracotta'
              }`}
              aria-label={cartLabel}
              aria-haspopup="dialog"
            >
              <ShoppingBag size={15} strokeWidth={1.8} aria-hidden="true" />
              <span className="hidden font-sans text-[9px] font-semibold uppercase tracking-[0.18em] sm:inline">
                Pedido
              </span>
              <span
                className={`grid h-5 min-w-5 place-items-center rounded-full px-1 font-mono text-[9px] font-medium tabular-nums ${
                  cart.count > 0
                    ? isDark
                      ? 'bg-terracotta text-cream'
                      : 'bg-gold text-charcoal'
                    : isDark
                      ? 'bg-charcoal/10 text-charcoal/55'
                      : 'bg-cream/15 text-cream/80'
                }`}
                aria-hidden="true"
              >
                {cart.count}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className={`grid h-10 w-10 place-items-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden ${
                isDark
                  ? 'border-cream/15 bg-white/[0.04] text-cream hover:border-gold/40 hover:text-gold'
                  : 'border-charcoal/10 bg-white/35 text-charcoal hover:border-terracotta/30 hover:text-terracotta'
              }`}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-nav"
          className={`relative overflow-hidden transition-all duration-500 md:hidden ${
            open ? 'max-h-[26rem] opacity-100' : 'max-h-0 opacity-0'
          }`}
          aria-hidden={!open}
        >
          <div
            className={`border-t px-4 pb-4 pt-3 ${
              isDark ? 'border-cream/10' : 'border-charcoal/10'
            }`}
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => {
                const active = link.id === activeId
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      tabIndex={open ? 0 : -1}
                      aria-current={active ? 'page' : undefined}
                      className={`flex h-11 items-center rounded-2xl px-4 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] transition ${
                        isDark
                          ? active
                            ? 'bg-cream text-terracotta'
                            : 'bg-white/[0.06] text-cream/70 hover:bg-white/[0.1] hover:text-cream'
                          : active
                            ? 'bg-terracotta text-cream'
                            : 'bg-white/40 text-charcoal/70 hover:bg-white/60 hover:text-terracotta'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
            <div
              className={`mt-2 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${
                isDark
                  ? 'border-cream/10 bg-white/[0.06] text-cream'
                  : 'border-white/60 bg-white/35 text-charcoal'
              }`}
            >
              <div>
                <span
                  className={`block font-mono text-[7px] uppercase tracking-[0.28em] ${
                    isDark ? 'text-cream/45' : 'text-charcoal/45'
                  }`}
                >
                  Pedidos para llevar
                </span>
                <a
                  href={`tel:+${SITE.whatsapp}`}
                  tabIndex={open ? 0 : -1}
                  className="mt-0.5 block font-mono text-[13px] tracking-wide"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>
              <a
                href="#/carta"
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={`inline-flex h-9 items-center rounded-full px-4 font-sans text-[9px] font-semibold uppercase tracking-[0.16em] ${
                  isDark ? 'bg-cream text-forest' : 'bg-terracotta text-cream'
                }`}
              >
                Ver la carta
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
