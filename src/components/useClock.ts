import { useEffect, useState, type RefObject } from 'react'

type Options = {
  // Seconds after which the clock stops; leave out for a clock that runs while visible
  until?: number
  // Selector of an ancestor whose pointerenter restarts the clock from zero
  replayOn?: string
}

// Seconds since an element first came into view. Every animated drawing on the page is a
// pure function of this number, so any frame can be reproduced by passing a time.
// The clock ticks only while the element is visible and stops at `until`, so a finished
// drawing costs nothing. With reduced motion it reads `until` (the finished frame) at once.
export function useClock(ref: RefObject<Element | null>, { until = Infinity, replayOn }: Options = {}) {
  const [t, setT] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setT(Number.isFinite(until) ? until : 0)
      return
    }

    let elapsed = 0
    let start = -1
    let frame = 0
    let visible = false

    const tick = (now: number) => {
      if (start < 0) start = now - elapsed * 1000
      elapsed = (now - start) / 1000
      setT(Math.min(elapsed, until))
      if (visible && elapsed < until) frame = requestAnimationFrame(tick)
    }
    const run = () => {
      cancelAnimationFrame(frame)
      start = -1
      frame = requestAnimationFrame(tick)
    }
    const replay = () => {
      elapsed = 0
      run()
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) run()
        else cancelAnimationFrame(frame)
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    const host = replayOn ? el.closest(replayOn) : null
    host?.addEventListener('pointerenter', replay)

    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      host?.removeEventListener('pointerenter', replay)
    }
  }, [ref, until, replayOn])

  return t
}
