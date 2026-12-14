import { Minus, Plus } from 'lucide-react'

export default function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  tone = 'light',
  compact = false,
  label = 'Cantidad',
}) {
  const dark = tone === 'dark'
  const buttonClass = `grid place-items-center rounded-full border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-30 ${
    dark
      ? 'border-cream/20 text-cream hover:border-cream/50 hover:bg-cream/10'
      : 'border-charcoal/15 text-charcoal hover:border-terracotta/40 hover:bg-terracotta hover:text-cream'
  } ${compact ? 'h-6 w-6' : 'h-8 w-8'}`

  return (
    <div
      className={`inline-flex items-center rounded-full ${
        dark ? 'vf-glass-chip-dark' : 'vf-glass-inset'
      } ${compact ? 'gap-0.5 p-0.5' : 'gap-1 p-1'}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={value <= min ? `${label}: mínimo alcanzado` : 'Reducir cantidad'}
      >
        <Minus size={compact ? 10 : 12} strokeWidth={2} aria-hidden="true" />
      </button>
      <span
        className={`min-w-5 text-center font-mono tabular-nums ${
          compact ? 'text-[10px]' : 'text-[11px]'
        } ${dark ? 'text-cream' : 'text-charcoal'}`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Aumentar cantidad"
      >
        <Plus size={compact ? 10 : 12} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}
