import { Flame } from 'lucide-react'
import { describeCardPrice, formatPrice } from '../../lib/catalog'
import ProductImage from '../ui/ProductImage'
import AddToOrder from '../ui/AddToOrder'
import ReferentialBadge from './ReferentialBadge'

function TypographicPanel({ product, portrait = false }) {
  const initial = product.name.trim().charAt(0).toUpperCase()
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-forest text-cream ${
        portrait ? 'min-h-[12rem]' : ''
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(198,166,106,0.22),transparent_58%)]" />
      <span
        aria-hidden="true"
        className="absolute -bottom-8 -right-2 font-script text-[9rem] leading-none text-cream/[0.08]"
      >
        {initial}
      </span>
      <div className="absolute left-3 top-3 flex items-center gap-1.5 font-mono text-[6.5px] uppercase tracking-[0.2em] text-cream/60">
        <Flame size={9} strokeWidth={1.5} aria-hidden="true" /> De la casa
      </div>
      <div className="absolute bottom-3 left-3 right-3">
        <span className="block h-px w-7 bg-gold/70" aria-hidden="true" />
        <p className="mt-2 line-clamp-2 font-display text-[1.05rem] font-light italic leading-tight text-cream/85">
          {product.name}
        </p>
      </div>
    </div>
  )
}

function Price({ product, className = '' }) {
  const priceLabel = describeCardPrice(product)
  const hasChoices = product.priceOptions?.length > 1 || product.variants?.length > 1
  return (
    <div className={`min-w-0 ${className}`}>
      <span className="block whitespace-nowrap font-mono text-[14px] font-semibold tracking-tight text-cream">
        {priceLabel}
      </span>
      {hasChoices && (
        <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.08em] text-cream/50">
          Elige opción
        </span>
      )}
    </div>
  )
}

function Tile({ product, onOpen, onConfigure, className = '' }) {
  const priceLabel = describeCardPrice(product)
  const hasImage = Boolean(product.image)
  const meta = product.meta || product.weight

  return (
    <article
      className={`vf-glass-card-menu group relative flex min-h-[5.5rem] overflow-hidden rounded-2xl border border-cream/15 text-cream transition-all duration-300 active:scale-[0.99] ${className}`}
    >
      {hasImage ? (
        <button
          type="button"
          onClick={() => onOpen(product)}
          tabIndex={-1}
          aria-hidden="true"
          className="relative w-[5rem] shrink-0 overflow-hidden bg-warm/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold sm:w-[5.5rem]"
        >
          <ProductImage
            slug={product.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(min-width:1024px) 20vw, (min-width:640px) 18vw, 22vw"
          />
          {product.referential && (
            <ReferentialBadge iconOnly className="absolute left-1.5 top-1.5" />
          )}
        </button>
      ) : (
        <div
          aria-hidden="true"
          className="relative w-9 shrink-0 overflow-hidden bg-cream/[0.06] text-cream/40"
        >
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center">
            <Flame size={12} strokeWidth={1.4} className="mx-auto" />
          </span>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col p-2.5">
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="line-clamp-2 text-left font-sans text-[11.5px] font-semibold uppercase leading-[1.3] tracking-[0.05em] text-cream transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {product.name}
        </button>

        {meta && (
          <span className="mt-0.5 truncate font-mono text-[6.5px] uppercase tracking-[0.1em] text-cream/55">
            {meta}
          </span>
        )}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-1 gap-y-1 pt-1.5">
          <div className="min-w-0">
            <span className="block whitespace-nowrap font-mono text-[13.5px] font-semibold tracking-tight text-cream">
              {priceLabel}
            </span>
            {(product.priceOptions?.length > 1 || product.variants?.length > 1) && (
              <span className="block font-mono text-[6.5px] uppercase tracking-[0.06em] text-cream/50">
                Según opción
              </span>
            )}
          </div>
          <AddToOrder
            product={product}
            onConfigure={onConfigure}
            compact
            iconOnly
            dark
            className="shrink-0"
          />
        </div>
      </div>
    </article>
  )
}

export default function ProductCard({
  product,
  onOpen,
  onConfigure,
  variant = 'grid',
  className = '',
}) {
  if (!product) return null
  if (variant === 'tile') {
    return <Tile product={product} onOpen={onOpen} onConfigure={onConfigure} className={className} />
  }

  const typographic = !product.image
  const meta = product.meta || product.weight

  return (
    <article
      className={`vf-glass-card-menu group relative flex flex-col overflow-hidden rounded-[1.35rem] border border-cream/15 text-cream transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.995] ${className}`}
    >
      <div
        className={`relative aspect-[4/3] overflow-hidden ${
          typographic ? 'bg-forest' : 'bg-warm/20'
        }`}
      >
        {product.image ? (
          <button
            type="button"
            onClick={() => onOpen(product)}
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 block h-full w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold"
          >
            <ProductImage
              slug={product.image}
              alt=""
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.035]"
              sizes="(min-width:1024px) 23vw, (min-width:640px) 31vw, 46vw"
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onOpen(product)}
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 block h-full w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold"
          >
            <TypographicPanel product={product} />
          </button>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-charcoal/25 to-transparent" />

        {product.referential && (
          <ReferentialBadge compact className="absolute left-2 top-2 z-10" />
        )}

        {meta && (
          <span className="vf-glass-chip-dark absolute bottom-2 left-2 z-10 max-w-[calc(100%-1rem)] truncate rounded-full px-2 py-0.5 font-mono text-[6.5px] uppercase tracking-[0.1em] text-cream/90">
            {meta}
          </span>
        )}

        {product.available === false && (
          <span className="absolute right-2 top-2 z-10 rounded-full bg-charcoal/80 px-2 py-0.5 font-mono text-[6.5px] uppercase tracking-[0.1em] text-cream">
            No disponible
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2">
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="line-clamp-2 min-h-[2.2rem] text-left font-sans text-[11.5px] font-semibold uppercase leading-[1.3] tracking-[0.055em] text-cream transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {product.name}
        </button>

        {product.description ? (
          <p className="mt-1 line-clamp-2 text-[9px] leading-[1.45] text-cream/65">
            {product.description}
          </p>
        ) : (
          <span className="mt-1 block h-[1.35rem]" aria-hidden="true" />
        )}

        <div className="mt-auto flex items-end justify-between gap-1.5 pt-2">
          <Price product={product} />
          <AddToOrder
            product={product}
            onConfigure={onConfigure}
            compact
            iconOnly
            dark
            className="shrink-0"
          />
        </div>
      </div>
    </article>
  )
}

export function SimplePrice({ value }) {
  return <span className="font-mono text-[13px] text-cream">{formatPrice(value)}</span>
}
