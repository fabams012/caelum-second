// Small helpers for drawings that are functions of time (see useClock).
import type { Box } from './iso'

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// How far through a step that starts at `start` and lasts `dur` seconds, from 0 to 1
export const phase = (t: number, start: number, dur: number) => clamp01((t - start) / dur)

export const easeOut = (p: number) => 1 - (1 - p) ** 3
export const easeInOut = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2)

// A box growing up from its base; absent before it starts
export function grow(b: Box, p: number): Box | null {
  if (p <= 0) return null
  const [w, d, h] = b.size
  return { ...b, size: [w, d, h * easeOut(p)] }
}

// A box falling into place from `from` units above, fading in as it starts
export function drop(b: Box, p: number, from = 10): Box | null {
  if (p <= 0) return null
  const [x, y, z] = b.at
  return { ...b, at: [x, y, z + (1 - easeOut(p)) * from], alpha: Math.min(1, p * 3) }
}

// A box fading in where it stands
export function appear(b: Box, p: number): Box | null {
  return p <= 0 ? null : { ...b, alpha: p }
}

export const present = (boxes: (Box | null)[]): Box[] => boxes.filter((b): b is Box => b !== null)
