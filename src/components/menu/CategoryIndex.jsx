import { ArrowUpRight, Flame } from 'lucide-react'
import { CATEGORIES, PRODUCTS_BY_CATEGORY } from '../../data/menu'
import { CATEGORY_GROUPS } from '../../data/categoryGroups'
import { categoryHref } from '../../hooks/useHashRoute'
import CategoryGlyph from './CategoryGlyph'
import MenuSearch from './MenuSearch'

function CategoryTile({ category, index }) {
  const count = PRODUCTS_BY_CATEGORY[category.id]?.length ?? 0

  return (
    <a
      href={categoryHref(category.id)}
      aria-label={`Abrir la categoría ${category.name}`}
      className="vf-glass-card group relative flex min-h-[10.75rem] flex-col overflow-hidden rounded-[1.4rem] border p-3.5 text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta active:scale-[0.99] sm:min-h-[12.5rem] sm:rounded-[1.6rem] sm:p-4"
    >
      <div className="relative z-10 flex items-start justify-between gap-2">
        <span className="font-mono text-[8px] tabular-nums tracking-[0.12em] text-charcoal/30">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="line-clamp-1 max-w-[72%] text-right font-mono text-[6px] uppercase tracking-[0.08em] text-terracotta/45 sm:text-[6.5px] sm:tracking-[0.12em]">
          {category.kicker}
        </span>
      </div>

      <div className="relative z-0 flex flex-1 items-center justify-center py-1.5">
        <span
          aria-hidden="true"
          className="absolute h-[4.6rem] w-[4.6rem] rounded-full bg-terracotta/[0.045] transition-transform duration-500 group-hover:scale-110 sm:h-24 sm:w-24"
        />
        <CategoryGlyph
          type={category.id}
          className="relative h-[4.4rem] w-[4.4rem] text-terracotta/50 transition-all duration-500 group-hover:scale-[1.05] group-hover:text-terracotta/70 sm:h-[5.7rem] sm:w-[5.7rem]"
        />
      </div>

      <div className="relative z-10 mt-auto">
        <h3 className="font-display text-[1.2rem] font-light leading-[1] tracking-[-0.01em] text-charcoal sm:text-[1.45rem]">
          {category.name}
        </h3>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[6.5px] uppercase tracking-[0.13em] text-charcoal/40 sm:text-[7px]">
            {count} {count === 1 ? 'plato' : 'platos'}
          </span>
          <span className="vf-glass-chip grid h-7 w-7 place-items-center rounded-full border text-terracotta transition-colors duration-300 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-cream">
            <ArrowUpRight size={12} aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  )
}

export default function CategoryIndex({ onOpenProduct }) {
  const groupData = CATEGORY_GROUPS.map((group) => ({
    ...group,
    categories: group.ids
      .map((id) => CATEGORIES.find((category) => category.id === id))
      .filter(Boolean),
  }))

  const indexOf = (id) => CATEGORIES.findIndex((category) => category.id === id)

  return (
    <section
      aria-labelledby="category-index-title"
      className="relative min-h-[100svh] overflow-hidden bg-cream pb-24 pt-[6.5rem] text-charcoal sm:pb-16 sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-24 select-none font-script text-[13rem] leading-none text-terracotta/[0.035] sm:text-[20rem]"
      >
        V&amp;F
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.18em] text-charcoal/35">
            <Flame size={10} className="text-terracotta/60" aria-hidden="true" />
            Menú interactivo · {CATEGORIES.length} categorías
          </span>
          <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-charcoal/30">
            Toca una categoría
          </span>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4 sm:mt-8">
          <div className="min-w-0">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.26em] text-terracotta/65">
              Elige por dónde empezar
            </span>
            <h1
              id="category-index-title"
              className="mt-3 font-script text-[clamp(2.9rem,9vw,6rem)] leading-[1] text-terracotta"
            >
              La carta
            </h1>
          </div>
          <MenuSearch
            onOpenProduct={onOpenProduct}
            showLabel
            className="mb-2 shrink-0 sm:mb-3"
          />
        </div>

        <div className="mt-5 flex flex-col gap-3 border-b border-charcoal/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl font-display text-[1.3rem] font-light italic leading-snug text-charcoal/70 sm:text-[1.5rem]">
            Toca una categoría para abrir su carta. Cocina a la parrilla, platos para compartir y
            bar, cada uno en su propia ventana.
          </p>
          <p className="max-w-[15rem] font-mono text-[6.5px] uppercase leading-relaxed tracking-[0.1em] text-charcoal/35">
            Precios con IVA. 10% de servicio no incluido.
          </p>
        </div>

        <div className="mt-8 space-y-10 sm:mt-10 sm:space-y-12">
          {groupData.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <div className="mb-4 flex items-end justify-between gap-4 border-b border-charcoal/10 pb-2">
                <div>
                  <h2
                    id={`group-${group.id}`}
                    className="font-script text-3xl leading-none text-charcoal sm:text-4xl"
                  >
                    {group.label}
                  </h2>
                  <p className="mt-1 font-mono text-[6.5px] uppercase tracking-[0.14em] text-charcoal/35">
                    {group.note}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[7.5px] tabular-nums text-charcoal/30">
                  {String(group.categories.length).padStart(2, '0')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {group.categories.map((category) => (
                  <CategoryTile key={category.id} category={category} index={indexOf(category.id)} />
                ))}
              </div>
            </section>
          ))}
        </div>

      </div>
    </section>
  )
}
