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
      className="vf-glass-card-menu group relative flex min-h-[10.75rem] flex-col overflow-hidden rounded-[1.4rem] border border-cream/15 p-3.5 text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-cream/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-[0.985] sm:min-h-[12.5rem] sm:rounded-[1.6rem] sm:p-4"
    >
      <div className="relative z-10 flex items-start justify-between gap-2">
        <span className="font-mono text-[9px] tabular-nums tracking-[0.12em] text-cream/45">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="line-clamp-1 max-w-[72%] text-right font-mono text-[7.5px] uppercase tracking-[0.08em] text-gold/80 sm:text-[8px] sm:tracking-[0.12em]">
          {category.kicker}
        </span>
      </div>

      <div className="relative z-0 flex flex-1 items-center justify-center py-1.5">
        <span
          aria-hidden="true"
          className="absolute h-[4.6rem] w-[4.6rem] rounded-full bg-cream/[0.06] transition-transform duration-500 group-hover:scale-110 sm:h-24 sm:w-24"
        />
        <CategoryGlyph
          type={category.id}
          className="relative h-[4.4rem] w-[4.4rem] text-cream/55 transition-all duration-500 group-hover:scale-[1.05] group-hover:text-gold sm:h-[5.7rem] sm:w-[5.7rem]"
        />
      </div>

      <div className="relative z-10 mt-auto">
        <h3 className="font-display text-[1.3rem] font-light leading-[1] tracking-[-0.01em] text-cream sm:text-[1.55rem]">
          {category.name}
        </h3>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.11em] text-cream/65 sm:text-[9px]">
            {count} {count === 1 ? 'plato' : 'platos'}
          </span>
          <span className="vf-glass-chip-menu grid h-7 w-7 place-items-center rounded-full border border-cream/20 text-cream transition-colors duration-300 group-hover:border-cream group-hover:bg-cream group-hover:bg-none group-hover:text-terracotta">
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
      className="menu-canvas relative min-h-[100svh] overflow-hidden pb-24 pt-[6.5rem] sm:pb-16 sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-24 select-none font-script text-[13rem] leading-none text-cream/[0.055] sm:text-[20rem]"
      >
        V&amp;F
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-cream/55">
            <Flame size={10} className="text-gold" aria-hidden="true" />
            Menú interactivo · {CATEGORIES.length} categorías
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/40">
            Toca una categoría
          </span>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4 sm:mt-8">
          <div className="min-w-0">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-gold/85">
              Elige por dónde empezar
            </span>
            <h1
              id="category-index-title"
              className="mt-3 font-script text-[clamp(2.9rem,9vw,6rem)] leading-[1] text-cream"
            >
              La carta
            </h1>
          </div>
          <MenuSearch
            onOpenProduct={onOpenProduct}
            variant="dark"
            showLabel
            className="mb-2 shrink-0 sm:mb-3"
          />
        </div>

        <div className="mt-5 flex flex-col gap-3 border-b border-cream/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md font-display text-[0.95rem] italic leading-snug text-cream/75 sm:text-[1.05rem]">
            Elige una categoría para ver sus platos.
          </p>
          <p className="max-w-[15rem] font-mono text-[7.5px] uppercase leading-relaxed tracking-[0.1em] text-cream/50">
            Precios con IVA. 10% de servicio no incluido.
          </p>
        </div>

        <div className="mt-8 space-y-10 sm:mt-10 sm:space-y-12">
          {groupData.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <div className="mb-4 flex items-end justify-between gap-4 border-b border-cream/15 pb-2">
                <div>
                  <h2
                    id={`group-${group.id}`}
                    className="font-script text-3xl leading-none text-cream sm:text-4xl"
                  >
                    {group.label}
                  </h2>
                  <p className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.14em] text-cream/50">
                    {group.note}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[8.5px] tabular-nums text-cream/45">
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
