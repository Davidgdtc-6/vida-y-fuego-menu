import { assetUrl } from '../../lib/assets'

const SOURCES = {
  terracotta: 'brand/logo-terracotta.png',
  cream: 'brand/logo-cream.png',
  forest: 'brand/logo-forest.png',
}

export default function Logo({
  tone = 'terracotta',
  className = '',
  decorative = false,
  width = 705,
  height = 506,
}) {
  return (
    <img
      src={assetUrl(SOURCES[tone] ?? SOURCES.terracotta)}
      alt={decorative ? '' : 'Vida & Fuego Restóbar'}
      width={width}
      height={height}
      className={className}
      decoding="async"
    />
  )
}
