import { useId, useMemo, useRef, type Ref } from 'react'
import { useClock } from './useClock'

// Isometric drawing used by the audience icons and the worked example.
// A drawing is a list of boxes in one projection, so everything shares one angle and one line.
// Light falls from the upper right: tops stay paper, right faces take a light shade and a
// fine hatch, left faces the deepest shade. Dashed boxes mark what is not there: only their
// visible edges are drawn, each once.

export type Vec = [number, number, number]
// `alpha` fades a box, for things arriving or leaving in an animation
export type Box = { at: Vec; size: Vec; dashed?: boolean; alpha?: number }

const UNIT = 2.5
const COS = Math.cos(Math.PI / 6) * UNIT
const SIN = 0.5 * UNIT
const HATCH_STEP = 1
// Thin plates read cleaner without hatching
const HATCH_MIN_HEIGHT = 3
const SHADE_RIGHT = 'color-mix(in oklab, var(--ink) 7%, var(--paper))'
const SHADE_LEFT = 'color-mix(in oklab, var(--ink) 9%, var(--paper))'
// The shadow side is stippled: a dot matrix over a light shade, sized to the drawing
const DOTS_PER_VIEW = 70

const project = ([x, y, z]: Vec): [number, number] => [(x - y) * COS, (x + y) * SIN - z * UNIT]

function faces({ at: [x, y, z], size: [w, d, h] }: Box) {
  const top: Vec[] = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]
  const right: Vec[] = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]
  const left: Vec[] = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]
  return { top, right, left }
}

// The edges a viewer sees of a see-through box: its top, its three near uprights and its two
// near floor edges
function visibleEdges(b: Box): [Vec, Vec][] {
  const {
    at: [x, y, z],
    size: [w, d, h],
  } = b
  const t = faces(b).top
  const edges: [Vec, Vec][] = t.map((p, i) => [p, t[(i + 1) % 4]])
  if (h > 0) {
    for (const [px, py] of [[x + w, y], [x + w, y + d], [x, y + d]]) edges.push([[px, py, z], [px, py, z + h]])
    edges.push([[x + w, y, z], [x + w, y + d, z]], [[x, y + d, z], [x + w, y + d, z]])
  }
  return edges
}

function hatch({ at: [x, y, z], size: [w, d, h] }: Box): [Vec, Vec][] {
  const lines: [Vec, Vec][] = []
  if (h < HATCH_MIN_HEIGHT) return lines
  for (let k = HATCH_STEP; k < d; k += HATCH_STEP) lines.push([[x + w, y + k, z], [x + w, y + k, z + h]])
  return lines
}

type Props = {
  label: string
  boxes: Box[]
  // Size of the square drawing area, in drawing units
  view?: number
  // Boxes used only to centre the drawing, so drawings that share a frame line up
  frame?: Box[]
  className?: string
  svgRef?: Ref<SVGSVGElement>
}

export function Iso({ label, boxes, view = 64, frame, className = 'icon', svgRef }: Props) {
  const bounds = (frame ?? boxes).flatMap((b) => Object.values(faces(b)).flat().map(project))
  const xs = bounds.map(([px]) => px)
  const ys = bounds.map(([, py]) => py)
  const dx = (view - (Math.max(...xs) - Math.min(...xs))) / 2 - Math.min(...xs)
  const dy = (view - (Math.max(...ys) - Math.min(...ys))) / 2 - Math.min(...ys)
  const pts = (vs: Vec[]) => vs.map((v) => project(v).map((n) => n.toFixed(2)).join(',')).join(' ')
  const stipple = `dots-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const pitch = view / DOTS_PER_VIEW

  return (
    <svg ref={svgRef} className={`iso ${className}`} viewBox={`0 0 ${view} ${view}`} role="img" aria-label={label}>
      <defs>
        <pattern id={stipple} width={pitch} height={pitch} patternUnits="userSpaceOnUse">
          <rect width={pitch} height={pitch} fill={SHADE_LEFT} />
          <circle cx={pitch / 2} cy={pitch / 2} r={pitch * 0.26} fill="var(--ink)" />
        </pattern>
      </defs>
      <g
        transform={`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`}
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="1.1"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {boxes.map((b, i) => {
          const f = faces(b)
          if (b.dashed) {
            return (
              <g key={i} fill="none" strokeDasharray="2 3" opacity={b.alpha}>
                {visibleEdges(b).map(([a, c], j) => (
                  <polyline key={j} points={pts([a, c])} />
                ))}
              </g>
            )
          }
          return (
            <g key={i} opacity={b.alpha}>
              <polygon points={pts(f.left)} fill={`url(#${stipple})`} />
              <polygon points={pts(f.right)} fill={SHADE_RIGHT} />
              {hatch(b).map(([a, c], j) => (
                <polyline key={j} points={pts([a, c])} strokeWidth="0.6" />
              ))}
              <polygon points={pts(f.top)} />
            </g>
          )
        })}
      </g>
    </svg>
  )
}

type AnimatedProps = Omit<Props, 'boxes' | 'svgRef'> & {
  // The drawing at time t, in seconds since it came into view
  draw: (t: number) => Box[]
  until?: number
  replayOn?: string
}

// An isometric drawing that is a function of time. It is centred on its finished frame
// (or on `frame`), so it does not shift while boxes come and go.
export function AnimatedIso({ draw, until, replayOn, frame, ...rest }: AnimatedProps) {
  const ref = useRef<SVGSVGElement>(null)
  const t = useClock(ref, { until, replayOn })
  const settled = useMemo(() => frame ?? draw(until ?? 0), [frame, draw, until])
  return <Iso {...rest} boxes={draw(t)} frame={settled} svgRef={ref} />
}
