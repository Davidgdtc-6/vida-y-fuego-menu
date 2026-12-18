import { useRef } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, Flame } from 'lucide-react'
import {
  CATEGORIES,
  CATEGORY_BY_ID,
  PRODUCTS_BY_CATEGORY,
} from '../../data/menu'
import { CATEGORY_GROUPS } from '../../data/categoryGroups'
import { SITE } from '../../data/site'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { categoryHref } from '../../hooks/useHashRoute'
import SectionHeading, { TONES } from './SectionHeading'
import CategoryLayout from './CategoryLayout'
import MenuSearch from './MenuSearch'

export default function CategoryView({ categoryId, onOpen, onConfigure }) {
  const ref = useRef(null)
  useSectionReveal(ref)

  const category = CATEGORY_BY_ID[categoryId]
  if (!category) return null

  const index = CATEGORIES.findIndex((item) => item.id === category.id)
  const products = PRODUCTS_BY_CATEGORY[category.id] ?? []
  // Un mismo lienzo terracota para toda la carta: la identidad cambia en el contenido.
  const tone = TONES.terracotta
  const titleId = `category-${category.id}-title`
  const previous = CATEGORIES[(index - 1 + CATEGORIES.length) % CATEGORIES.length]
  const next = CATEGORIES[(index + 1) % CATEGORIES.length]
  const previousCount = PRODUCTS_BY_CATEGORY[previous.id]?.length ?? 0
  const nextCount = PRODUCTS_BY_CATEGORY[next.id]?.length ?? 0
  const selectId = `category-switcher-${category.id}`

  const changeCategory = (event) => {
    window.location.hash = categoryHref(event.target.value)
  }

  return (
    <div className="menu-canvas min-h-[100svh]">
      <div className="h-[5.5rem] md:h-[5.9rem]" aria-hidden="true" />

      <div className="vf-glass-bar-menu sticky top-[4.85rem] z-50 border-y border-cream/15 md:top-[5.15rem]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2 sm:px-5">
          <a
            href="#/carta"
            aria-label="Volver a todas las categorías"
            className="vf-glass-chip-menu inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-cream/20 px-3 text-cream/80 transition hover:border-cream/50 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span className="hidden font-sans text-[8px] font-semibold uppercase tracking-[0.12em] min-[420px]:inline">
              Categorías
            </span>
          </a>

          <div className="relative min-w-0 flex-1">
            <label htmlFor={selectId} className="sr-only">
              Cambiar de categoría
            </label>
            <select
              id={selectId}
              value={category.id}
              onChange={changeCategory}
              className="vf-glass-field-menu h-10 w-full appearance-none truncate rounded-full border border-cream/20 pl-3.5 pr-9 font-sans text-[8.5px] font-semibold uppercase tracking-[0.11em] text-cream outline-none transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {CATEGORY_GROUPS.map((group) => (
                <optgroup key={group.id} label={group.label}>
                  {group.ids.map((id) => {
                    const option = CATEGORY_BY_ID[id]
                    if (!option) return null
                    return (
                      <option key={option.id} value={option.id}>
                        {option.navLabel}
                      </option>
                    )
                  })}
                </optgroup>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gold/80"
              aria-hidden="true"
            />
          </div>

          <MenuSearch onOpenProduct={onOpen} variant="dark" />
        </div>
      </div>

      <section
        ref={ref}
        aria-labelledby={titleId}
        className="mx-auto max-w-7xl px-5 pb-28 pt-7 sm:px-8 sm:pb-20 sm:pt-9"
      >
        <SectionHeading category={category} index={index} titleId={titleId} />

        <div className="mt-7 sm:mt-9">
          <CategoryLayout
            category={category}
            products={products}
            onOpen={onOpen}
            onConfigure={onConfigure}
          />
        </div>

        <nav
          aria-label="Ir a la categoría anterior o siguiente"
          className={`mt-12 grid grid-cols-2 gap-3 border-t pt-5 sm:mt-14 ${tone.border}`}
        >
          <a
            href={categoryHref(previous.id)}
            className="vf-glass-card-menu group flex min-h-[4.5rem] flex-col justify-between rounded-2xl border border-cream/15 p-3.5 transition hover:-translate-y-0.5 hover:border-cream/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className={`inline-flex items-center gap-1 font-mono text-[6.5px] uppercase tracking-[0.16em] ${tone.cardMuted}`}>
              <ArrowLeft size={10} aria-hidden="true" />
              Anterior
            </span>
            <span className={`mt-2 font-display text-lg font-light italic leading-tight ${tone.cardText}`}>
              {previous.navLabel}
            </span>
            <span className={`mt-1 font-mono text-[6.5px] uppercase tracking-[0.1em] ${tone.cardMuted}`}>
              {previousCount} {previousCount === 1 ? 'plato' : 'platos'}
            </span>
          </a>

          <a
            href={categoryHref(next.id)}
            className="vf-glass-card-menu group flex min-h-[4.5rem] flex-col justify-between rounded-2xl border border-cream/15 p-3.5 text-right transition hover:-translate-y-0.5 hover:border-cream/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className={`inline-flex items-center justify-end gap-1 font-mono text-[6.5px] uppercase tracking-[0.16em] ${tone.cardMuted}`}>
              Siguiente
              <ArrowRight size={10} aria-hidden="true" />
            </span>
            <span className={`mt-2 font-display text-lg font-light italic leading-tight ${tone.cardText}`}>
              {next.navLabel}
            </span>
            <span className={`mt-1 font-mono text-[6.5px] uppercase tracking-[0.1em] ${tone.cardMuted}`}>
              {nextCount} {nextCount === 1 ? 'plato' : 'platos'}
            </span>
          </a>
        </nav>

        <div
          className={`mt-8 flex flex-col gap-2 border-t pt-4 font-mono text-[6.5px] uppercase leading-relaxed tracking-[0.08em] sm:flex-row sm:items-center sm:justify-between ${tone.border} ${tone.muted}`}
        >
          <p>{SITE.priceNotice}</p>
          <p className="inline-flex items-center gap-1.5">
            <Flame size={9} className="text-gold/85" aria-hidden="true" />
            Vida &amp; Fuego · {String(index + 1).padStart(2, '0')} /{' '}
            {String(CATEGORIES.length).padStart(2, '0')}
          </p>
        </div>
      </section>
    </div>
  )
}
