// Geometry and motion of the slab ribbon, shared by the component and scripts/slab-clearance.ts.
// The slabs are solid: `node scripts/slab-clearance.ts` checks that no two of them ever overlap.
// Change a number here only if that script still passes afterwards.

export const SLAB = {
  width: 20,
  depth: 220,
  spacing: 50,
} as const

export const WAVE = {
  baseDeg: -15,
  amplitudeDeg: 45,
  step: 0.24,
  speed: 0.7,
  depthAmplitude: 24,
} as const

export type Pose = { x: number; z: number; angleDeg: number; phase: number }

// Where slab i of `count` sits at time t (seconds), seen from above
export function pose(i: number, count: number, t: number): Pose {
  const phase = i * WAVE.step - t * WAVE.speed
  return {
    x: (i - (count - 1) / 2) * SLAB.spacing,
    z: Math.cos(phase) * WAVE.depthAmplitude,
    angleDeg: WAVE.baseDeg + Math.sin(phase) * WAVE.amplitudeDeg,
    phase,
  }
}
