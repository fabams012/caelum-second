import { useRef, type CSSProperties } from 'react'
import { example } from '../content'
import { easeInOut, easeOut, phase } from './anim'
import { Iso, type Box } from './iso'
import { Eyebrow, Figure } from './ui'
import { useClock } from './useClock'

// Every column is drawn to scale against the market value. When the steps come into view,
// each column rises to the value it starts from, then is cut to its own value, leaving the
// part taken away dashed, while its figure counts up. All columns share one frame so their
// bases line up.
const FULL = 20
const SIDE = 7
const frame: Box[] = [{ at: [0, 0, 0], size: [SIDE, SIDE, FULL] }]
const UNTIL = 2.8

const timing = (i: number) => ({ rise: [i * 0.25, 0.8], cut: [1.2 + i * 0.25, 0.7] }) as const

function column(t: number, i: number, share: number, ghost = share): Box[] {
  const { rise, cut } = timing(i)
  const up = easeOut(phase(t, ...rise))
  if (up <= 0) return []
  const trim = easeInOut(phase(t, ...cut))
  const h = FULL * up * (ghost - (ghost - share) * trim)
  const boxes: Box[] = [{ at: [0, 0, 0], size: [SIDE, SIDE, h] }]
  if (ghost > share && trim > 0) {
    boxes.push({ at: [0, 0, h], size: [SIDE, SIDE, FULL * ghost - h], dashed: true, alpha: trim })
  }
  return boxes
}

const naira = (n: number) => `₦${Math.round(n).toLocaleString('en-US')}`

export function Example() {
  const stepsRef = useRef<HTMLOListElement>(null)
  const scaleRef = useRef<HTMLOListElement>(null)
  const t = useClock(stepsRef, { until: UNTIL })
  const drawn = useClock(scaleRef, { until: 1.2 })

  return (
    <section className="section frame example" id="example">
      <div className="example-head">
        <div>
          <Eyebrow>{example.eyebrow}</Eyebrow>
          <h2 className="h2">
            {example.title[0]}
            <br />
            {example.title[1]}
          </h2>
        </div>
        <p className="example-body">{example.body}</p>
      </div>

      <ol className="example-steps" ref={stepsRef}>
        {example.steps.map((s, i) => {
          const { rise, cut } = timing(i)
          const counted = phase(t, rise[0], cut[0] + cut[1] - rise[0])
          return (
            <li key={s.label} className="dash-cell">
              <span className="index">{String(i + 1).padStart(3, '0')}</span>
              <Iso
                label=""
                boxes={column(t, i, s.share, s.ghost)}
                frame={frame}
                view={72}
                className="example-figure"
              />
              <h3>{s.label}</h3>
              <p className="value">
                <Figure value={counted >= 1 ? s.value : naira(s.amount * easeOut(counted))} fit={s.value} />
              </p>
              <p className="note">{s.note}</p>
            </li>
          )
        })}
      </ol>

      <div className="buffer">
        <div className="buffer-head">
          <h3>{example.buffer.title}</h3>
          <p>{example.buffer.note}</p>
        </div>
        <ol className="buffer-scale" ref={scaleRef} style={{ '--drawn': easeOut(drawn / 1.2) } as CSSProperties}>
          <li className="today">
            <span className="at">
              <Figure value={example.buffer.today} />
            </span>
            <span className="action">
              Today
              <span className="safe">
                <i aria-hidden="true" />
                Safe
              </span>
            </span>
          </li>
          {example.buffer.thresholds.map((t) => (
            <li key={t.at}>
              <span className="at">{t.at}</span>
              <span className="action">{t.action}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
