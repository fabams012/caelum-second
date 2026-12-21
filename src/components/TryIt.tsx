import { useEffect, useRef, useState } from 'react'
import { tryIt } from '../content'
import { Iso, type Box } from './iso'
import { Eyebrow, Figure } from './ui'

export type Tried = { assetId: string; amount: number }

export const naira = (n: number) => `₦${Math.round(n).toLocaleString('en-US')}`
const percent = (n: number) => `${(n * 100).toFixed(1)}%`

export const assetOf = (id: string) => tryIt.assets.find((a) => a.id === id) ?? tryIt.assets[0]

// Moves a shown number smoothly towards its target, at a rate independent of frame rate
function useGlide(target: number) {
  const [value, setValue] = useState(target)
  const current = useRef(target)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = target
      setValue(target)
      return
    }
    let frame = 0
    let prev = 0
    const step = (now: number) => {
      const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0.016
      prev = now
      current.current += (target - current.current) * (1 - Math.exp(-dt * 7))
      if (Math.abs(target - current.current) < 1e-4) current.current = target
      setValue(current.current)
      if (current.current !== target) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return value
}

// Three columns drawn to market value: the market value, what it counts for after the
// haircut, and the credit line inside that. Dashed is what each step takes away.
const FULL = 20
const COL = 7
function columns(haircut: number): Box[] {
  const lending = FULL * (1 - haircut)
  const line = lending / tryIt.lineFactor
  const at = (i: number): [number, number, number] => [i * 10, -i * 10, 0]
  return [
    { at: at(0), size: [COL, COL, FULL] },
    { at: at(1), size: [COL, COL, lending] },
    { at: [10, -10, lending], size: [COL, COL, FULL - lending], dashed: true },
    { at: at(2), size: [COL, COL, line] },
    { at: [20, -20, line], size: [COL, COL, lending - line], dashed: true },
  ]
}
const columnsFrame: Box[] = [
  { at: [0, 0, 0], size: [COL, COL, FULL] },
  { at: [20, -20, 0], size: [COL, COL, FULL] },
]

// A working calculator: the visitor sees the method on their own asset.
// The page holds what they tried, so the contact form can send it along.
export function TryIt({ tried, onChange }: { tried: Tried; onChange: (next: Tried) => void }) {
  const asset = assetOf(tried.assetId)
  const haircut = useGlide(asset.haircut)
  const lending = tried.amount * (1 - haircut)
  const line = lending / tryIt.lineFactor
  const settled = haircut === asset.haircut

  const rows = [
    { label: 'Haircut', value: `− ${percent(settled ? asset.haircut : haircut)}` },
    { label: 'Lending value', value: naira(lending) },
    { label: 'Credit line', value: naira(line), figure: true, strong: true },
  ]

  return (
    <section className="section frame" id="try">
      <Eyebrow>{tryIt.eyebrow}</Eyebrow>
      <h2 className="h2">
        {tryIt.title[0]}
        <br />
        {tryIt.title[1]}
      </h2>

      <div className="tryit">
        <div className="tryit-controls">
          <div className="tryit-assets" role="radiogroup" aria-label="Asset">
            {tryIt.assets.map((a) => (
              <button
                key={a.id}
                type="button"
                role="radio"
                aria-checked={a.id === asset.id}
                onClick={() => onChange({ ...tried, assetId: a.id })}
              >
                {a.name}
              </button>
            ))}
          </div>

          <label className="tryit-amount">
            <span>Amount pledged</span>
            <input
              inputMode="numeric"
              value={naira(tried.amount)}
              onChange={(e) =>
                onChange({ ...tried, amount: Math.min(1e13, Number(e.target.value.replace(/\D/g, '')) || 0) })
              }
            />
          </label>

          <dl className="tryit-result" aria-live="polite">
            {rows.map((r) => (
              <div key={r.label} className={r.strong ? 'strong' : undefined}>
                <dt>{r.label}</dt>
                <dd>{r.figure ? <Figure value={r.value} /> : r.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="tryit-stage" aria-hidden="true">
          <Iso label="" boxes={columns(haircut)} frame={columnsFrame} view={124} className="tryit-figure" />
          <ol className="tryit-legend">
            <li>Market value</li>
            <li>Lending value</li>
            <li>Credit line</li>
          </ol>
          <p className="tryit-source">{tryIt.source}</p>
        </div>
      </div>
    </section>
  )
}
