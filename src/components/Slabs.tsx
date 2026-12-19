import { useEffect, useRef } from 'react'
import { SLAB, pose } from './slabMotion'

const TINTS = ['#c9a84c', '#a9c2a4', '#aeb9cc', '#c8b2d6', '#d3a9a2', '#b8c7b4']

type Props = { count?: number; height?: number }

// A ribbon of solid slabs. A slow wave rolls along the row and turns each slab in turn
// (see slabMotion.ts; the motion is checked so slabs never pass through each other).
// A patch of colour drifts through on its own, and slabs near the cursor rise and take colour.
export function Slabs({ count = 24, height = 170 }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const slabs = [...root.querySelectorAll<HTMLDivElement>('.slab')]
    const stage = root.querySelector<HTMLDivElement>('.slabs-stage')!
    const area = root.parentElement ?? root
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scale = () => Number(getComputedStyle(root).getPropertyValue('--slab-scale')) || 1
    const last = count - 1

    let pointer = -1
    const heat = slabs.map(() => 0)
    let frame = 0
    let visible = false
    let prev = 0

    const draw = (now: number) => {
      const t = reduced ? 0 : now / 1000
      const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0.016
      prev = now
      // Where the drifting colour patch is, sweeping left to right every ~30s
      const drift = ((t * 0.05) % 1.5) - 0.25

      slabs.forEach((slab, i) => {
        const x = i / last
        const near = pointer < 0 ? 0 : Math.exp(-((x - pointer) ** 2) / 0.004)
        const drifting = reduced ? 0 : Math.exp(-((x - drift) ** 2) / 0.006) * 0.85
        heat[i] += (Math.max(near, drifting) - heat[i]) * (1 - Math.exp(-dt * 5))

        const p = pose(i, count, t)
        // Rising is the only thing the cursor changes about position, so it cannot cause contact
        const lift = Math.sin(p.phase * 0.5 + 1.2) * 14 - heat[i] * 26
        slab.style.transform = `translate3d(${p.x}px, ${lift}px, ${p.z}px) rotateY(${p.angleDeg}deg)`
        slab.style.setProperty('--heat', heat[i].toFixed(3))
      })
      if (visible && !reduced) frame = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const centre = stage.getBoundingClientRect().left
      pointer = ((e.clientX - centre) / (SLAB.spacing * scale()) + last / 2) / last
      if (reduced) draw(0)
    }
    const onLeave = () => {
      pointer = -1
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      prev = 0
      if (visible) frame = requestAnimationFrame(draw)
    })

    io.observe(root)
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    draw(0)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
    }
  }, [count])

  const size = {
    ['--w' as string]: `${SLAB.width}px`,
    ['--d' as string]: `${SLAB.depth}px`,
    ['--h' as string]: `${height}px`,
  }

  return (
    <div className="slabs" ref={ref} aria-hidden="true">
      <div className="slabs-stage" style={size}>
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="slab" style={{ ['--tint' as string]: TINTS[(i * 5) % TINTS.length] }}>
            <span className="face front" />
            <span className="face back" />
            <span className="face side" />
            <span className="face side-b" />
            <span className="face top" />
          </div>
        ))}
      </div>
    </div>
  )
}
