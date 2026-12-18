import { useEffect, useState } from 'react'
import { assetUrl } from '../lib/assets'

const HOLD_MS = 460
const FADE_MS = 300

/**
 * Transición entre ventanas: desenfoca la página que entra y muestra la llama
 * de la marca mientras termina de montarse. Se monta con key={route.key} para
 * que aparezca en el mismo frame del cambio de ruta, sin un flash sin blur.
 */
export default function PageLoader({ tone = 'light' }) {
  const dark = tone === 'dark'
  const [leaving, setLeaving] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const holdTimer = window.setTimeout(() => setLeaving(true), HOLD_MS)
    const hideTimer = window.setTimeout(() => setHidden(true), HOLD_MS + FADE_MS)

    return () => {
      window.clearTimeout(holdTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  useEffect(() => {
    if (hidden) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [hidden])

  if (hidden) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[105] grid place-items-center px-6 transition-all duration-300 ease-out ${
        dark ? 'bg-terracotta/75' : 'bg-cream/55'
      } ${
        leaving ? 'pointer-events-none opacity-0 backdrop-blur-0' : 'opacity-100 backdrop-blur-[18px]'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative grid place-items-center">
          <span
            aria-hidden="true"
            className={`loader-halo absolute h-28 w-28 rounded-full blur-2xl ${dark ? 'bg-gold/25' : 'bg-terracotta/25'}`}
          />
          <span
            aria-hidden="true"
            className={`loader-ring absolute h-24 w-24 rounded-full border ${dark ? 'border-gold/35' : 'border-terracotta/25'}`}
          />
          <span className={`relative grid h-20 w-20 place-items-center rounded-full border shadow-[0_18px_45px_-22px_rgba(23,22,20,0.55),inset_0_1px_0_rgba(255,255,255,0.9)] ${
            dark ? 'border-white/30 bg-terracotta-deep/90' : 'border-white/80 bg-ivory/95'
          }`}>
            <img
              src={assetUrl('brand/logo-web-flame.png')}
              alt=""
              width={173}
              height={320}
              className="flame-flicker h-10 w-auto"
            />
          </span>
        </div>

        <p className={`mt-5 font-script text-[2rem] leading-none ${dark ? 'text-cream' : 'text-terracotta'}`}>
          Vida &amp; Fuego
        </p>
        <p className={`mt-2 font-mono text-[7px] uppercase tracking-[0.32em] ${dark ? 'text-cream/60' : 'text-charcoal/45'}`}>
          Encendiendo el fuego
        </p>

        <span
          aria-hidden="true"
          className={`mt-4 block h-px w-28 overflow-hidden rounded-full ${dark ? 'bg-cream/20' : 'bg-charcoal/10'}`}
        >
          <span className={`loader-progress block h-full w-full ${dark ? 'bg-gold' : 'bg-terracotta'}`} />
        </span>
      </div>

      <span className="sr-only">Cargando…</span>
    </div>
  )
}
