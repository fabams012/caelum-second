// One isometric drawing per platform module, in the language of the worked example:
// solid is what counts, dashed is what is taken away or not there yet. Each drawing acts
// out its idea when its tab opens, as a pure function of time (see useClock).
import { appear, clamp01, drop, easeInOut, easeOut, grow, phase, present } from './anim'
import { AnimatedIso, type Box, type Vec } from './iso'

const VIEW = 100
const COL = 7

// Valuation: equal weights settle onto both pans of a level balance
const balance: Box[] = [
  { at: [-1, -1, 0], size: [8, 8, 1.5] },
  { at: [2.4, 2.4, 1.5], size: [1.2, 1.2, 12] },
  { at: [-7, 2.4, 13.5], size: [18, 1.2, 1] },
  { at: [-9, 0.5, 14.5], size: [5, 5, 0.6] },
  { at: [9, 0.5, 14.5], size: [5, 5, 0.6] },
]
const valuation = (t: number) =>
  present([
    ...balance,
    drop({ at: [-8, 1.5, 15.1], size: [3, 3, 3] }, phase(t, 0.1, 0.6), 9),
    drop({ at: [10, 1.5, 15.1], size: [3, 3, 3] }, phase(t, 0.45, 0.6), 9),
  ])

// Haircuts: each column rises to its market value, then is cut to scale
// (MTNN 37.9%, Bitcoin 47.3%, Ether 67.8%) and the cut part stays dashed
const HAIRCUT_FULL = 22
const haircuts = (t: number) =>
  [0.379, 0.473, 0.678].flatMap((cut, i): Box[] => {
    const at: Vec = [i * 10, -i * 10, 0]
    const rise = easeOut(phase(t, i * 0.15, 0.7))
    const trim = easeInOut(phase(t, 1.1 + i * 0.15, 0.7))
    if (rise <= 0) return []
    const h = HAIRCUT_FULL * rise * (1 - cut * trim)
    const boxes: Box[] = [{ at, size: [COL, COL, h] }]
    if (trim > 0) boxes.push({ at: [at[0], at[1], h], size: [COL, COL, HAIRCUT_FULL - h], dashed: true, alpha: trim })
    return boxes
  })

// Credit lines: the line grows inside the lending value and stops with room to spare
const lines = (t: number) =>
  present([
    grow({ at: [1.5, 1.5, 0], size: [9, 9, 11] }, phase(t, 0.3, 1.1)),
    appear({ at: [0, 0, 0], size: [12, 12, 17], dashed: true }, phase(t, 0, 0.35)),
  ])

// Monitoring: a live bar chart; the marks keep moving and never cross the dashed line
const BAR_STEP = 4.5
const BARS = 7
const barHeight = (u: number) => 12 + 2.2 * Math.sin(0.9 * u) + 1.2 * Math.sin(2.3 * u + 1)
const monitoring = (t: number): Box[] => [
  ...Array.from({ length: BARS }, (_, i): Box => ({
    at: [i * BAR_STEP, 0, 0],
    size: [3, 3, barHeight(i * 0.8 - t * 1.2) * easeOut(phase(t, i * 0.06, 0.6)) || 0.01],
  })),
  { at: [-1, -0.5, 6], size: [BARS * BAR_STEP + 0.5, 4, 0], dashed: true },
]
const monitoringFrame: Box[] = [
  { at: [0, 0, 0], size: [(BARS - 1) * BAR_STEP + 3, 3, 15.5] },
  { at: [-1, -0.5, 6], size: [BARS * BAR_STEP + 0.5, 4, 0] },
]

// Enforcement: the two slices that are owed lift off, one at a time, and land beside the
// column; the dashed space they leave is what was sold, the rest stays where it was
const PILE: [number, number] = [11, -11]
const LIFT = 21
function carry(from: Vec, to: Vec, p: number): Vec {
  const up = easeInOut(clamp01(p / 0.3))
  const across = easeInOut(clamp01((p - 0.3) / 0.4))
  const down = easeInOut(clamp01((p - 0.7) / 0.3))
  const z = p < 0.7 ? from[2] + (LIFT - from[2]) * up : LIFT + (to[2] - LIFT) * down
  return [from[0] + (to[0] - from[0]) * across, from[1] + (to[1] - from[1]) * across, z]
}
const enforcement = (t: number): Box[] => {
  const slices: Box[] = [
    { at: carry([0, 0, 15.2], [PILE[0], PILE[1], 0], phase(t, 0.3, 1.2)), size: [COL, COL, 1.8] },
    { at: carry([0, 0, 13], [PILE[0], PILE[1], 2.2], phase(t, 1.6, 1.2)), size: [COL, COL, 1.8] },
  ]
  // Lower slices first, so a slice landing on another is drawn over it
  slices.sort((a, b) => a.at[2] - b.at[2])
  return [{ at: [0, 0, 0], size: [COL, COL, 13] }, { at: [0, 0, 13], size: [COL, COL, 4], dashed: true }, ...slices]
}
const enforcementFrame: Box[] = [
  { at: [0, 0, 0], size: [COL, COL, 17] },
  { at: [PILE[0], PILE[1], 0], size: [COL, COL, 4] },
]

// Ledger: records drop onto the stack; then the next one lands in its slot on top
const PLATE: Vec = [12, 12, 1.2]
const LEVELS = [0, 2.6, 5.2, 7.8, 10.4]
const ledger = (t: number) =>
  present([
    ...LEVELS.map((z, k) => drop({ at: [0, 0, z], size: PLATE }, phase(t, k * 0.14, 0.4), 6)),
    appear({ at: [0, 0, 13], size: PLATE, dashed: true }, phase(t, 0.9, 0.3) * (1 - phase(t, 1.9, 0.2))),
    drop({ at: [0, 0, 13], size: PLATE }, phase(t, 1.4, 0.6), 10),
    appear({ at: [0, 0, 15.6], size: PLATE, dashed: true }, phase(t, 2.2, 0.35)),
  ])

function figure(label: string, draw: (t: number) => Box[], until?: number, frame?: Box[]) {
  return () => (
    <AnimatedIso label={label} draw={draw} until={until} frame={frame} view={VIEW} className="platform-figure" />
  )
}

export const platformFigures = {
  valuation: figure('Equal weights settling on both pans of a balance', valuation, 1.2),
  haircuts: figure('Three columns cut down by their haircuts', haircuts, 2.2),
  lines: figure('A credit line growing inside the lending value', lines, 1.5),
  monitoring: figure('A live bar chart staying above a dashed line', monitoring, undefined, monitoringFrame),
  sales: figure('Two slices lifted off a column and set down beside it', enforcement, 2.9, enforcementFrame),
  ledger: figure('Records stacking up, the next one landing on top', ledger, 2.6),
} as const

export type PlatformFigure = keyof typeof platformFigures
