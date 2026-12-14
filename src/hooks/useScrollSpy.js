import { useEffect, useState } from 'react'

export function useScrollSpy(ids, enabled = true) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    if (!enabled) return undefined
    let frame = 0

    const update = () => {
      frame = 0
      const offset = 210
      let current = ids[0] ?? ''
      for (const id of ids) {
        const element = document.getElementById(`cat-${id}`)
        if (!element) continue
        if (element.getBoundingClientRect().top <= offset) current = id
        else break
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120
      if (nearBottom) current = ids[ids.length - 1] ?? current
      setActive((previous) => (previous === current ? previous : current))
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids, enabled])

  return active
}
