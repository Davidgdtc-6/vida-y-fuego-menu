import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronRight, Search, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../../data/menu'
import { describeCardPrice, normalizeText } from '../../lib/catalog'
import { useScrollSpy } from '../../hooks/useScrollSpy'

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

export default function CategoryNav({ onOpenProduct }) {
  const ids = useMemo(() => CATEGORIES.map((category) => category.id), [])
  const activeId = useScrollSpy(ids)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const scrollerRef = useRef(null)

  useEffect(() => {
    if (!searchOpen) return undefined
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120)
    return () => window.clearTimeout(timer)
  }, [searchOpen])

  useEffect(() => {
    if (!scrollerRef.current) return
    const chip = scrollerRef.current.querySelector(`[data-category="${activeId}"]`)
    if (!chip || !scrollerRef.current) return
    const scroller = scrollerRef.current
    const target = chip.offsetLeft - scroller.clientWidth / 2 + chip.clientWidth / 2
    scroller.scrollTo({ left: Math.max(0, target), behavior: 'smooth' })
  }, [activeId])

  const results = useMemo(() => {
    const clean = normalizeText(query)
    if (clean.length < 2) return []
    return SEARCH_INDEX.filter((entry) => entry.haystack.includes(clean))
      .slice(0, 8)
      .map((entry) => entry)
  }, [query])

  const closeSearch = () => {
    setQuery('')
    setSearchOpen(false)
  }

  const pickResult = (product) => {
    onOpenProduct(product)
    closeSearch()
  }

  const onSearchKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeSearch()
    }
    if (event.key === 'Enter' && results.length === 1) {
      event.preventDefault()
      pickResult(results[0].product)
    }
  }

  return (
    <div className="vf-glass-bar sticky top-[4.85rem] z-50 border-y border-charcoal/10 md:top-[5.15rem]">
      <div className="mx-auto max-w-7xl px-3 sm:px-5">
        <div className="flex items-center gap-2 py-2.5">
          <div
            ref={scrollerRef}
            className="pill-scroll flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-0.5"
            role="navigation"
            aria-label="Categorías del menú"
          >
            {CATEGORIES.map((category, index) => {
              const active = category.id === activeId
              return (
                <a
                  key={category.id}
                  href={`#/carta/${category.id}`}
                  data-category={category.id}
                  aria-current={active ? 'true' : undefined}
                  className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 font-sans text-[9px] font-semibold uppercase tracking-[0.1em] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
                    active
                      ? 'border-terracotta bg-terracotta text-cream shadow-sm'
                      : 'vf-glass-chip border-charcoal/10 text-charcoal/60 hover:border-terracotta/30 hover:text-terracotta'
                  }`}
                >
                  <span
                    className={`font-mono text-[7px] tabular-nums ${
                      active ? 'text-cream/55' : 'text-charcoal/30'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {category.navLabel}
                </a>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => (searchOpen ? closeSearch() : setSearchOpen(true))}
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
              searchOpen
                ? 'border-terracotta bg-terracotta text-cream'
                : 'vf-glass-chip border-charcoal/10 text-charcoal/65 hover:border-terracotta/30 hover:text-terracotta'
            }`}
            aria-label={searchOpen ? 'Cerrar búsqueda' : 'Buscar en el menú'}
            aria-expanded={searchOpen}
            aria-controls="menu-search"
          >
            {searchOpen ? (
              <X size={15} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Search size={15} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>

        {searchOpen && (
          <div id="menu-search" className="fade-in relative pb-3">
            <div className="vf-glass-field flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2">
              <Search size={14} className="shrink-0 text-terracotta" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onSearchKeyDown}
                placeholder="Buscar un plato, bebida o categoría…"
                className="h-8 w-full min-w-0 bg-transparent text-[12px] text-charcoal outline-none placeholder:text-charcoal/35"
                aria-label="Buscar en el menú"
                aria-describedby="menu-search-help"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-charcoal/40 transition hover:bg-cream hover:text-charcoal"
                  aria-label="Borrar búsqueda"
                >
                  <X size={12} aria-hidden="true" />
                </button>
              )}
            </div>
            <p id="menu-search-help" className="sr-only">
              Escribe al menos dos letras para ver resultados. Pulsa Esc para cerrar.
            </p>

            {normalizeText(query).length >= 2 && (
              <div className="vf-glass-panel absolute inset-x-0 top-full z-10 mx-0 overflow-hidden rounded-b-3xl border border-t-0 border-charcoal/10">
                {results.length ? (
                  <ul className="max-h-[24rem] overflow-y-auto p-2">
                    {results.map(({ product, category }) => (
                      <li key={product.id}>
                        <button
                          type="button"
                          onClick={() => pickResult(product)}
                          className="group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream font-script text-lg text-terracotta">
                            {product.name.charAt(0)}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-sans text-[12px] font-semibold uppercase tracking-[0.075em] text-charcoal">
                              {product.name}
                            </span>
                            <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.12em] text-charcoal/40">
                              {category?.name}
                              {product.subgroup ? ` · ${product.subgroup}` : ''}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[12.5px] font-semibold text-terracotta">
                            {describeCardPrice(product)}
                          </span>
                          <ChevronRight
                            size={13}
                            className="shrink-0 text-charcoal/25 transition group-hover:translate-x-0.5 group-hover:text-terracotta"
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-5 py-6 text-center">
                    <p className="font-display text-lg italic text-charcoal/70">
                      No encontramos “{query.trim()}”.
                    </p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-charcoal/40">
                      Prueba con otro plato o explora las categorías
                    </p>
                    <button
                      type="button"
                      onClick={closeSearch}
                      className="mt-3 inline-flex h-8 items-center rounded-full bg-terracotta px-4 font-sans text-[8px] font-semibold uppercase tracking-[0.16em] text-cream"
                    >
                      Ver el menú completo
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
