export const TONES = {
  cream: {
    section: 'bg-cream text-charcoal',
    heading: 'text-charcoal',
    script: 'text-terracotta',
    kicker: 'text-charcoal/55',
    intro: 'text-charcoal/65',
    line: 'bg-charcoal/20',
    border: 'border-charcoal/10',
    muted: 'text-charcoal/55',
    card: 'bg-ivory',
    cardBorder: 'border-charcoal/10',
    cardText: 'text-charcoal',
    cardMuted: 'text-charcoal/60',
    dark: false,
  },
  ivory: {
    section: 'bg-ivory text-charcoal',
    heading: 'text-charcoal',
    script: 'text-terracotta',
    kicker: 'text-charcoal/55',
    intro: 'text-charcoal/65',
    line: 'bg-charcoal/20',
    border: 'border-charcoal/10',
    muted: 'text-charcoal/55',
    card: 'bg-cream',
    cardBorder: 'border-charcoal/10',
    cardText: 'text-charcoal',
    cardMuted: 'text-charcoal/60',
    dark: false,
  },
  forest: {
    section: 'bg-forest text-cream',
    heading: 'text-cream',
    script: 'text-cream',
    kicker: 'text-cream/60',
    intro: 'text-cream/70',
    line: 'bg-cream/25',
    border: 'border-cream/15',
    muted: 'text-cream/60',
    card: 'bg-forest/60',
    cardBorder: 'border-cream/15',
    cardText: 'text-cream',
    cardMuted: 'text-cream/65',
    dark: true,
  },
  charcoal: {
    section: 'bg-charcoal text-cream',
    heading: 'text-cream',
    script: 'text-cream',
    kicker: 'text-cream/55',
    intro: 'text-cream/65',
    line: 'bg-gold/40',
    border: 'border-cream/12',
    muted: 'text-cream/55',
    card: 'bg-cream/[0.045]',
    cardBorder: 'border-cream/12',
    cardText: 'text-cream',
    cardMuted: 'text-cream/60',
    dark: true,
  },
  terracotta: {
    section: 'bg-terracotta text-cream',
    heading: 'text-cream',
    script: 'text-cream',
    kicker: 'text-cream/65',
    intro: 'text-cream/75',
    line: 'bg-cream/30',
    border: 'border-cream/20',
    muted: 'text-cream/65',
    card: 'bg-cream/[0.06]',
    cardBorder: 'border-cream/15',
    cardText: 'text-cream',
    cardMuted: 'text-cream/70',
    dark: true,
  },
  'terracotta-deep': {
    section: 'bg-terracotta-deep text-cream',
    heading: 'text-cream',
    script: 'text-cream',
    kicker: 'text-cream/60',
    intro: 'text-cream/70',
    line: 'bg-gold/45',
    border: 'border-cream/15',
    muted: 'text-cream/60',
    card: 'bg-cream/[0.05]',
    cardBorder: 'border-cream/15',
    cardText: 'text-cream',
    cardMuted: 'text-cream/65',
    dark: true,
  },
}

export default function SectionHeading({ category, index, className = '', titleId }) {
  // La carta completa comparte el lienzo terracota con tipografía crema.
  const tone = TONES.terracotta
  const number = String(index + 1).padStart(2, '0')

  return (
    <header data-reveal="heading" className={`max-w-4xl ${className}`}>
      <div
        className={`flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.32em] ${tone.kicker}`}
      >
        <span className="opacity-70">{number}</span>
        <span className={`h-px w-8 ${tone.line}`} aria-hidden="true" />
        <span>{category.kicker}</span>
        {category.titleNote && (
          <>
            <span className={`h-px w-8 ${tone.line}`} aria-hidden="true" />
            <span>{category.titleNote}</span>
          </>
        )}
      </div>

      <div className="mt-5 flex items-end gap-4">
        <h2
          id={titleId}
          className={`font-script text-[clamp(2.9rem,7vw,6rem)] font-normal leading-[1.02] tracking-[-0.015em] ${tone.script}`}
        >
          {category.script}
        </h2>
        <span className={`mb-3 hidden h-px flex-1 sm:block ${tone.line}`} aria-hidden="true" />
      </div>

      {category.intro && (
        <p className={`mt-4 max-w-md font-display text-xl font-light italic leading-snug md:text-2xl ${tone.intro}`}>
          {category.intro}
        </p>
      )}
    </header>
  )
}
