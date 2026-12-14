import { assetUrl } from '../../lib/assets'

export default function ProductImage({
  slug,
  alt,
  className = '',
  sizes = '(min-width: 1024px) 33vw, 100vw',
  large = false,
  eager = false,
  objectPosition = 'center',
}) {
  if (!slug) return null
  const big = large ? 1800 : 1200
  const small = large ? 900 : 640
  const base = assetUrl(`images/${slug}`)

  return (
    <img
      src={`${base}-${big}.webp`}
      srcSet={`${base}-${small}.webp ${small}w, ${base}-${big}.webp ${big}w`}
      sizes={sizes}
      alt={alt}
      width={big}
      height={Math.round(big * 1.2)}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={className}
      style={{ objectPosition }}
    />
  )
}
