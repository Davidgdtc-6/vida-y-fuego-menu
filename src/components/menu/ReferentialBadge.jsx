import { ImageOff } from 'lucide-react'

export default function ReferentialBadge({ dark = false, compact = false, iconOnly = false, className = '' }) {
  if (iconOnly) {
    return (
      <span
        className={`vf-glass-chip-dark grid h-6 w-6 place-items-center rounded-full ${dark ? 'text-cream' : 'text-cream/90'} ${className}`}
        title="Imagen referencial"
        aria-label="Imagen referencial"
      >
        <ImageOff size={10} aria-hidden="true" />
      </span>
    )
  }

  return (
    <span
      className={`vf-glass-chip-dark inline-flex items-center gap-1 rounded-full py-1 font-mono uppercase tracking-[0.14em] ${
        dark ? 'text-cream' : 'text-cream/90'
      } ${compact ? 'px-2 text-[6.5px]' : 'px-2.5 text-[8px] tracking-[0.16em]'} ${className}`}
    >
      <ImageOff size={compact ? 7 : 9} aria-hidden="true" />
      {compact ? 'Referencial' : 'Imagen referencial'}
    </span>
  )
}
