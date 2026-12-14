import { useEffect } from 'react'
import { gsap, motionAllowed } from '../lib/gsap'

/**
 * One context per menu section. The section itself decides when its contents
 * enter; nothing is multiplied by React re-renders.
 */
export function useSectionReveal(ref) {
  useEffect(() => {
    if (!ref.current || !motionAllowed()) return undefined
    const ctx = gsap.context(() => {
      gsap.from('[data-reveal="heading"]', {
        y: 34,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('[data-reveal="item"]', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [ref])
}
