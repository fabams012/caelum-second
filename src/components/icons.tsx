// Audience icons, built from the same slabs as the hero ribbon (drawn with iso.tsx).
// Each builds itself when it comes into view and again when its card is hovered.
import { appear, drop, grow, phase, present } from './anim'
import { AnimatedIso, type Box } from './iso'

const UNTIL = 1.6
const REPLAY = 'li'

// Banks and lenders: a loan book, every loan the same shape and checked the same way
const lender = (t: number) =>
  present(
    [0, 2.5, 5, 7.5, 10].map((z, k): Box | null =>
      drop({ at: [0, 0, z], size: [9, 9, 1] }, phase(t, k * 0.16, 0.45), 6),
    ),
  )

// Credit startups: one product standing on ground nobody had to build first
const startup = (t: number) =>
  present([
    appear({ at: [0, 0, 0], size: [10, 10, 0], dashed: true }, phase(t, 0, 0.3)),
    grow({ at: [4, 1, 0], size: [2, 8, 12] }, phase(t, 0.25, 0.9)),
  ])

// Asset managers: a book of holdings, each a different size
const holdingBlocks: Box[] = [
  [0, 0, 7],
  [0, 5.5, 4],
  [5.5, 0, 10],
  [5.5, 5.5, 5],
].map(([x, y, h]) => ({ at: [x, y, 0], size: [4, 4, h] }))

const holdings = (t: number) => present(holdingBlocks.map((b, i) => grow(b, phase(t, i * 0.15, 0.7))))

// Enterprises: different assets resting on one shared base of value
const enterpriseAssets: Box[] = [
  { at: [2, 2, 1], size: [2, 6, 10] },
  { at: [7, 2, 1], size: [3, 3, 3] },
  { at: [6, 7, 1], size: [5, 3, 2] },
]

const enterprise = (t: number) =>
  present([
    drop({ at: [0, 0, 0], size: [12, 12, 1] }, phase(t, 0, 0.4), 4),
    ...enterpriseAssets.map((b, i) => grow(b, phase(t, 0.35 + i * 0.15, 0.6))),
  ])

function icon(label: string, draw: (t: number) => Box[]) {
  return () => <AnimatedIso label={label} draw={draw} until={UNTIL} replayOn={REPLAY} />
}

export const audienceIcons = {
  bank: icon('A stack of loans', lender),
  startup: icon('A single product on open ground', startup),
  portfolio: icon('A grid of holdings', holdings),
  enterprise: icon('Different assets on one base', enterprise),
} as const

export type AudienceIcon = keyof typeof audienceIcons
