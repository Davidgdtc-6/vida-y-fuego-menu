import { useRef } from 'react'
import { CATEGORY_BY_ID, PRODUCTS_BY_CATEGORY, CATEGORIES } from '../../data/menu'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import SectionHeading from './SectionHeading'
import CategoryLayout from './CategoryLayout'
import { TONES } from './SectionHeading'

export default function MenuSection({ categoryId, index, onOpen, onConfigure }) {
  const ref = useRef(null)
  useSectionReveal(ref)
  const category = CATEGORY_BY_ID[categoryId]
  const products = PRODUCTS_BY_CATEGORY[categoryId] ?? []
  const tone = TONES[category.tone] ?? TONES.cream
  const titleId = `cat-${category.id}-title`

  return (
    <section
      ref={ref}
      id={`cat-${category.id}`}
      aria-labelledby={titleId}
      className={`relative scroll-mt-[13.5rem] overflow-hidden py-14 sm:py-16 lg:py-20 ${tone.section}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 top-16 select-none font-script text-[clamp(9rem,24vw,22rem)] leading-none opacity-[0.045] ${
          tone.dark ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading category={category} index={index} titleId={titleId} />
        <div className="mt-8 sm:mt-10">
          <CategoryLayout
            category={category}
            products={products}
            onOpen={onOpen}
            onConfigure={onConfigure}
          />
        </div>
        <div
          className={`mt-10 flex items-center justify-between border-t pt-4 font-mono text-[7.5px] uppercase tracking-[0.2em] ${tone.border} ${tone.muted}`}
        >
          <span>
            {String(index + 1).padStart(2, '0')} / {String(CATEGORIES.length).padStart(2, '0')}
          </span>
          <span className="hidden sm:inline">{category.intro}</span>
          <span>Vida &amp; Fuego</span>
        </div>
      </div>
    </section>
  )
}
