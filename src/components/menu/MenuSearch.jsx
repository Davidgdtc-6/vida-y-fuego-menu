import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronRight, Search, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../../data/menu'
import { describeCardPrice, normalizeText } from '../../lib/catalog'

const SEARCH_INDEX = PRODUCTS.map((product) => {
  const category = CATEGORIES.find((item) => item.id === product.category)
  return {
    product,
    category,
    haystack: normalizeText(
      [
        product.name,
        product.description,
        product.subgroup,
        product.cutGroup,
        category?.name,
      ]
        .filter(Boolean)
        .join(' '),
    ),
  }
})

const QUICK_CATEGORY_IDS = ['entradas', 'carnes', 'compartir', 'postres', 'bar', 'cocteles']

export default function MenuSearch({
  onOpenProduct,
  variant = 'light',
  showLabel = false,
  className = '',
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const titleId = useId()
  const dialogId = useId()

  const results = useMemo(() => {
    const clean = normalizeText(query)
    if (clean.length < 2) return []
    return SEARCH_INDEX.filter((entry) => entry.haystack.includes(clean)).slice(0, 10)
  }, [query])

  const quickCategories = useMemo(
    () =>
      QUICK_CATEGORY_IDS.map((id) => CATEGORIES.find((category) => category.id === id)).filter(
        Boolean,
      ),
    [],
  )

  const close = () => {
    setOpen(false)
    setQuery('')
  }

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const pickProduct = (product) => {
    close()
    onOpenProduct(product)
  }

  const triggerClass =
    variant === 'dark'
      ? 'vf-glass-chip-menu border-cream/25 text-cream hover:border-gold hover:text-gold'
      : 'vf-glass-chip border-charcoal/10 text-charcoal/70 hover:border-terracotta/30 hover:text-terracotta'

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buscar en el menú"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
          showLabel ? 'px-4' : 'w-10'
        } ${triggerClass} ${className}`}
      >
        <Search size={15} strokeWidth={1.8} aria-hidden="true" />
        {showLabel && (
          <span className="font-sans text-[8.5px] font-semibold uppercase tracking-[0.14em]">
            Buscar
          </span>
        )}
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[95] flex items-start justify-center px-4 pb-8 pt-[max(5.5rem,env(safe-area-inset-top))] sm:pt-28">
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar búsqueda"
              className="absolute inset-0 cursor-default bg-charcoal/55 backdrop-blur-sm"
            />

            <div
              id={dialogId}
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="vf-glass-panel-menu menu-theme modal-in relative flex max-h-[78svh] w-full max-w-xl flex-col overflow-hidden rounded-[1.75rem] border border-cream/25 text-cream"
            >
              <h2 id={titleId} className="sr-only">
                Buscar en el menú
              </h2>

              <div className="flex items-center gap-2 border-b border-cream/15 px-3 py-3 sm:px-4">
                <Search size={17} className="shrink-0 text-gold" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar un plato, bebida o categoría…"
                  className="h-9 w-full min-w-0 bg-transparent text-[13px] text-cream outline-none placeholder:text-cream/40"
                  aria-label="Buscar en el menú"
                  autoComplete="off"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Cerrar búsqueda"
                  className="vf-glass-chip-menu grid h-8 w-8 shrink-0 place-items-center rounded-full border border-cream/20 text-cream/70 transition hover:border-cream/50 hover:text-gold"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                {normalizeText(query).length < 2 ? (
                  <div className="p-4 sm:p-5">
                    <p className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-cream/50">
                      Escribe al menos dos letras
                    </p>
                    <p className="mt-2 font-display text-xl font-light italic leading-snug text-cream/85">
                      ¿Qué se te antoja hoy?
                    </p>
                    <div className="mt-4">
                      <span className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-gold/85">
                        Ir directo a una categoría
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {quickCategories.map((category) => (
                          <a
                            key={category.id}
                            href={`#/carta/${category.id}`}
                            onClick={close}
                            className="vf-glass-chip-menu inline-flex h-8 items-center rounded-full border border-cream/20 px-3 font-sans text-[8px] font-semibold uppercase tracking-[0.1em] text-cream/75 transition hover:border-cream/50 hover:text-gold"
                          >
                            {category.navLabel}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : results.length ? (
                  <ul className="p-2">
                    {results.map(({ product, category }) => (
                      <li key={product.id}>
                        <button
                          type="button"
                          onClick={() => pickProduct(product)}
                          className="group flex w-full items-center gap-3 rounded-2xl px-2.5 py-2.5 text-left transition hover:bg-cream/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream/10 font-script text-lg text-gold">
                            {product.name.charAt(0)}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-sans text-[11.5px] font-semibold uppercase tracking-[0.065em] text-cream">
                              {product.name}
                            </span>
                            <span className="mt-0.5 block font-mono text-[7.5px] uppercase tracking-[0.1em] text-cream/50">
                              {category?.name}
                              {product.subgroup ? ` · ${product.subgroup}` : ''}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[12.5px] font-semibold text-cream">
                            {describeCardPrice(product)}
                          </span>
                          <ChevronRight
                            size={13}
                            className="shrink-0 text-cream/35 transition group-hover:translate-x-0.5 group-hover:text-gold"
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-5 py-8 text-center">
                    <p className="font-display text-xl italic text-cream/80">
                      No encontramos “{query.trim()}”.
                    </p>
                    <p className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.14em] text-cream/50">
                      Prueba con otro plato o explora las categorías
                    </p>
                    <a
                      href="#/carta"
                      onClick={close}
                      className="vf-glass-tint mt-4 inline-flex h-9 items-center rounded-full bg-cream px-4 font-sans text-[8px] font-semibold uppercase tracking-[0.16em] text-terracotta transition hover:bg-gold hover:text-charcoal"
                    >
                      Ver todas las categorías
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
