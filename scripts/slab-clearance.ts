// Checks that the slab ribbon never lets two slabs pass through each other.
// Each slab, seen from above, is a SLAB.width x SLAB.depth rectangle; two rectangles do not
// touch when some axis separates them (separating axis theorem). Vertical lift cannot cause
// contact because every slab keeps its full height, so the top view is enough.
// Run: node scripts/slab-clearance.ts   (exits 1 if any gap falls below MIN_GAP)
import { SLAB, WAVE, pose } from '../src/components/slabMotion.ts'

const MIN_GAP = 2
const COUNTS = [24, 26]
const STEPS = 720

type Rect = { corners: [number, number][]; axes: [number, number][] }

function rect(x: number, z: number, angleDeg: number): Rect {
  const a = (angleDeg * Math.PI) / 180
  const u: [number, number] = [Math.cos(a), -Math.sin(a)]
  const v: [number, number] = [Math.sin(a), Math.cos(a)]
  const corners: [number, number][] = []
  for (const p of [-SLAB.width / 2, SLAB.width / 2]) {
    for (const q of [-SLAB.depth / 2, SLAB.depth / 2]) {
      corners.push([x + p * u[0] + q * v[0], z + p * u[1] + q * v[1]])
    }
  }
  return { corners, axes: [u, v] }
}

function gap(r1: Rect, r2: Rect): number {
  let best = -Infinity
  for (const [ax, az] of [...r1.axes, ...r2.axes]) {
    const p1 = r1.corners.map(([x, z]) => x * ax + z * az)
    const p2 = r2.corners.map(([x, z]) => x * ax + z * az)
    best = Math.max(best, Math.min(...p2) - Math.max(...p1), Math.min(...p1) - Math.max(...p2))
  }
  return best
}

const period = (2 * Math.PI) / WAVE.speed
let failed = false

for (const count of COUNTS) {
  let worst = Infinity
  let at = { t: 0, i: 0 }
  for (let s = 0; s < STEPS; s++) {
    const t = (period * s) / STEPS
    const rects = Array.from({ length: count }, (_, i) => {
      const p = pose(i, count, t)
      return rect(p.x, p.z, p.angleDeg)
    })
    for (let i = 0; i < count - 1; i++) {
      for (const j of [i + 1, i + 2]) {
        if (j >= count) continue
        const g = gap(rects[i], rects[j])
        if (g < worst) {
          worst = g
          at = { t, i }
        }
      }
    }
  }
  const ok = worst >= MIN_GAP
  failed ||= !ok
  console.log(
    `${count} slabs: smallest gap ${worst.toFixed(2)}px (slab ${at.i}, t=${at.t.toFixed(2)}s) ${ok ? 'ok' : 'OVERLAP'}`,
  )
}

process.exit(failed ? 1 : 0)
