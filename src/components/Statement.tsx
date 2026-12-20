import { useEffect, useRef } from 'react'
import { statement } from '../content'

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const words = [...el.querySelectorAll<HTMLSpanElement>('.rest span')]
    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - rect.top) / (rect.height + window.innerHeight * 0.35)))
      const lit = Math.round(progress * words.length)
      words.forEach((w, i) => w.classList.toggle('lit', i < lit))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="statement frame">
      <p ref={ref}>
        <span className="lead">{statement.lead}</span>{' '}
        <span className="rest">
          {statement.rest.split(' ').map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </span>
      </p>
    </section>
  )
}
