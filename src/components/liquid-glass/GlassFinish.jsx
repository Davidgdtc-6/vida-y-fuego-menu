import { Suspense, lazy, useEffect, useState } from 'react'

/**
 * Lazy, guarded entry point for the official Liquid Glass layer.
 *
 * The menu keeps its CSS glass look on every device. This adds the real refraction
 * only when the browser can carry it (WebGL2, no reduced motion, no data saver,
 * enough CPU), and loads the engine after the first paint so the menu is never
 * blocked by the shader bundle. All instances share the library's single engine.
 */
const LazyGlassLayer = lazy(() =>
  import('./glass-layer').then((module) => ({ default: module.GlassLayer })),
)

let supported = null

function canRenderGlass() {
  if (typeof window === 'undefined') return false
  if (supported !== null) return supported

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (reducedMotion.matches) return (supported = false)

  const connection = navigator.connection
  if (connection?.saveData) return (supported = false)

  if (
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency > 0 &&
    navigator.hardwareConcurrency < 4
  ) {
    return (supported = false)
  }

  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false })
    if (!gl) return (supported = false)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    return (supported = false)
  }

  return (supported = true)
}

export default function GlassFinish(props) {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!canRenderGlass()) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let started = false
    let idleId = 0
    let timeoutId = 0

    const sync = () => setEnabled(started && !reducedMotion.matches)

    const start = () => {
      started = true
      sync()
    }

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(start, { timeout: 1400 })
    } else {
      timeoutId = window.setTimeout(start, 280)
    }

    reducedMotion.addEventListener('change', sync)

    return () => {
      reducedMotion.removeEventListener('change', sync)
      if (idleId) window.cancelIdleCallback(idleId)
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [])

  if (!enabled) return null

  return (
    <Suspense fallback={null}>
      <LazyGlassLayer {...props} />
    </Suspense>
  )
}
