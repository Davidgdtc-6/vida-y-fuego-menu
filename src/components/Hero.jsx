import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Pause, Play, Shuffle } from 'lucide-react'
import { SITE } from '../data/site'
import { assetUrl } from '../lib/assets'
import { gsap, motionAllowed } from '../lib/gsap'
import GlassFinish from './liquid-glass/GlassFinish'

const SLIDES = [
  {
    id: 'shichirin',
    image: 'hero-shichirin',
    kicker: 'El centro de la mesa',
    title: 'Shichirin al carbón',
    price: 'Para 2 a 3 personas · $26',
    href: '#/carta/compartir',
    alt: 'Shichirin al carbón servido sobre brasas en Vida & Fuego',
  },
  {
    id: 'picana',
    image: 'hero-picana',
    kicker: 'Cortes a la parrilla',
    title: 'Picaña',
    price: '250 g · $19',
    href: '#/carta/carnes',
    alt: 'Picaña a la parrilla en tabla de madera',
  },
  {
    id: 'coctel',
    image: 'hero-cocktail',
    kicker: 'La noche empieza aquí',
    title: 'Cócteles de autor',
    price: 'Vida $7 · Fuego $10',
    href: '#/carta/cocteles',
    alt: 'Cóctel de autor con hielo y hierbas',
  },
]

export default function Hero() {
  const root = useRef(null)
  const swipe = useRef(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const reduceMotion = useMemo(() => (typeof window === 'undefined' ? false : !motionAllowed()), [])

  const goTo = useCallback((next) => {
    setIndex((current) => {
      const total = SLIDES.length
      return ((next % total) + total) % total
    })
  }, [])

  const shuffle = useCallback(() => {
    setIndex((current) => {
      if (SLIDES.length < 2) return current
      let next = current
      while (next === current) next = Math.floor(Math.random() * SLIDES.length)
      return next
    })
  }, [])

  const startSwipe = useCallback((event) => {
    if (event.target.closest('a, button, input, select, textarea')) return
    const touch = event.touches[0]
    swipe.current = { x: touch.clientX, y: touch.clientY }
  }, [])

  const endSwipe = useCallback((event) => {
    const start = swipe.current
    swipe.current = null
    if (!start) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 64 || Math.abs(dy) > 48) return
    window.location.hash = '#/carta'
  }, [])

  useEffect(() => {
    if (reduceMotion || !playing) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length)
    }, 7200)
    return () => window.clearInterval(timer)
  }, [playing, reduceMotion])

  useEffect(() => {
    SLIDES.slice(1).forEach((slide) => {
      const image = new Image()
      image.src = assetUrl(`images/${slide.image}-1800.webp`)
    })
  }, [])

  useEffect(() => {
    if (!root.current || !motionAllowed()) return undefined
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
      timeline
        .from('[data-hero="eyebrow"]', { y: 18, opacity: 0, duration: 0.8, delay: 0.15 })
        .from(
          '[data-hero="script"]',
          { y: 44, opacity: 0, duration: 1.2 },
          '-=0.45',
        )
        .from(
          '[data-hero="headline"]',
          { y: 36, opacity: 0, duration: 1 },
          '-=0.9',
        )
        .from(
          '[data-hero="copy"]',
          { y: 24, opacity: 0, duration: 0.85 },
          '-=0.7',
        )
        .from(
          '[data-hero="actions"]',
          { y: 20, opacity: 0, duration: 0.8 },
          '-=0.6',
        )
        .from(
          '[data-hero="dish"]',
          { y: 26, opacity: 0, duration: 0.9 },
          '-=0.7',
        )

      gsap.to('[data-hero="media"]', {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  const slide = SLIDES[index]

  return (
    <section
      ref={root}
      id="inicio"
      onTouchStart={startSwipe}
      onTouchEnd={endSwipe}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-charcoal text-cream"
    >
      <div data-hero="media" className="absolute inset-0 -z-10 scale-[1.03]">
        {SLIDES.map((item, slideIndex) => (
          <img
            key={item.id}
            src={assetUrl(`images/${item.image}-1800.webp`)}
            srcSet={`${assetUrl(`images/${item.image}-900.webp`)} 900w, ${assetUrl(`images/${item.image}-1800.webp`)} 1800w`}
            sizes="100vw"
            alt={slideIndex === index ? item.alt : ''}
            aria-hidden={slideIndex === index ? undefined : 'true'}
            width={1800}
            height={900}
            loading={slideIndex === 0 ? 'eager' : 'lazy'}
            fetchPriority={slideIndex === 0 ? 'high' : 'auto'}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
              slideIndex === index
                ? 'scale-100 opacity-100'
                : 'scale-[1.045] opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,22,20,0.82)_0%,rgba(23,22,20,0.52)_46%,rgba(23,22,20,0.18)_78%,rgba(23,22,20,0.4)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(23,22,20,0.9)_0%,rgba(23,22,20,0.12)_45%,rgba(23,22,20,0.3)_100%)]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-24 pt-32 sm:px-8 sm:pb-12 lg:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="max-w-3xl">
            <div
              data-hero="eyebrow"
              className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.34em] text-cream/70"
            >
              <span className="grid h-1.5 w-1.5 place-items-center rounded-full bg-gold">
                <span className="h-1 w-1 rounded-full bg-gold" />
              </span>
              <span>Restóbar</span>
              <span className="h-px w-8 bg-cream/30" aria-hidden="true" />
              <span>Cocina a la parrilla</span>
            </div>

            <p
              data-hero="script"
              className="mt-6 font-script text-[clamp(2.9rem,6.5vw,6rem)] leading-[1.02] text-cream text-shadow-sm sm:mt-8"
            >
              El fuego reúne.
            </p>
            <h1
              data-hero="headline"
              className="mt-3 max-w-2xl font-display text-[clamp(2.1rem,4.4vw,4rem)] font-light italic leading-[1.02] tracking-[-0.02em] text-cream sm:mt-4"
            >
              El sabor permanece.
            </h1>

            <p
              data-hero="copy"
              className="mt-6 max-w-lg text-[13px] font-light leading-relaxed text-cream/75 sm:text-sm"
            >
              Cortes a la parrilla, platos para compartir y cócteles de autor. Una mesa
              encendida, una conversación sin prisa.
            </p>

            <div data-hero="actions" className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#/carta"
                data-glass-host=""
                className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-full bg-cream px-6 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal transition-all duration-300 hover:scale-[1.03] hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-14 sm:w-auto sm:px-8"
              >
                <GlassFinish
                  material="tinted"
                  pull={false}
                  optics={{ shadow: 0.75 }}
                />
                <span className="relative z-10">Explorar el menú</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[7.5px] uppercase tracking-[0.16em] text-cream/55 sm:hidden">
              o desliza para ver la carta
              <ArrowRight size={10} aria-hidden="true" />
            </p>

            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[8px] uppercase tracking-[0.18em] text-cream/45">
              <span>Pedidos para llevar</span>
              <span className="h-1 w-1 rounded-full bg-cream/30" aria-hidden="true" />
              <span>Retiro en el restaurante</span>
              <span className="h-1 w-1 rounded-full bg-cream/30" aria-hidden="true" />
              <a
                href={`tel:+${SITE.whatsapp}`}
                className="transition-colors hover:text-cream"
              >
                {SITE.phoneDisplay}
              </a>
            </p>
          </div>

          <div data-hero="dish" className="w-full lg:pb-1">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[8px] uppercase tracking-[0.28em] text-cream/50">
                Hoy en la mesa
              </span>
              <div className="flex items-center gap-1">
                {SLIDES.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(dotIndex)}
                    aria-label={`Ver ${item.title}`}
                    aria-current={dotIndex === index ? 'true' : undefined}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      dotIndex === index ? 'w-6 bg-gold' : 'w-2 bg-cream/30 hover:bg-cream/60'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div
              className="vf-glass-card-dark mt-3 rounded-[1.5rem] border p-4 sm:p-5"
              aria-live="polite"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="block font-mono text-[8px] uppercase tracking-[0.22em] text-gold/85">
                    {slide.kicker}
                  </span>
                  <a
                    href={slide.href}
                    className="mt-1.5 inline-flex items-start gap-1 font-display text-2xl font-light italic leading-tight text-cream transition-colors hover:text-gold"
                  >
                    {slide.title}
                    <ArrowUpRight
                      size={14}
                      className="mt-1 shrink-0 opacity-60"
                      aria-hidden="true"
                    />
                  </a>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.1em] text-cream/55">
                    {slide.price}
                  </span>
                </div>
                <span className="font-mono text-[9px] tabular-nums text-cream/40">
                  0{index + 1}/0{SLIDES.length}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={shuffle}
                  className="vf-glass-chip-dark inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-full border border-cream/20 font-sans text-[8px] font-semibold uppercase tracking-[0.18em] text-cream/85 transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Shuffle size={12} strokeWidth={1.8} aria-hidden="true" />
                  Sorpréndeme
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((value) => !value)}
                  className="vf-glass-chip-dark grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream/70 transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  aria-label={playing ? 'Pausar cambio automático' : 'Reanudar cambio automático'}
                  aria-pressed={playing}
                >
                  {playing ? (
                    <Pause size={11} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Play size={11} strokeWidth={2} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 hidden items-center justify-between border-t border-cream/15 pt-4 sm:flex">
          <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.24em] text-cream/40">
            <span className="h-px w-10 bg-cream/20" aria-hidden="true" />
            {SITE.claim}
          </div>
          <a
            href="#/carta"
            className="group flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.24em] text-cream/45 transition hover:text-cream"
          >
            Desliza para ver la carta
            <span className="grid h-7 w-7 place-items-center rounded-full border border-cream/20 transition group-hover:border-cream/50">
              <ArrowRight size={11} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
