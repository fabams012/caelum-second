import { useEffect, useState } from 'react'
import { platform } from '../content'
import { platformFigures } from './platformFigures'
import { Button, Eyebrow } from './ui'

// The tabs move on by themselves until someone picks one. The timing lives in CSS: the
// active tab's progress line is an animation, and when it ends the next tab opens.
// Hovering or focusing the panel pauses it; reduced motion turns it off.
export function Platform() {
  const modules = platform.modules
  const [index, setIndex] = useState(0)
  const [auto, setAuto] = useState(true)
  const active = modules[index]
  const Figure = platformFigures[active.id]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false)
  }, [])

  const choose = (i: number) => {
    setAuto(false)
    setIndex(i)
  }

  return (
    <section className="section frame" id="platform">
      <Eyebrow>{platform.eyebrow}</Eyebrow>
      <h2 className="h2">
        {platform.title[0]}
        <br />
        {platform.title[1]}
      </h2>

      <div className="platform" data-tone={index % 4} data-auto={auto}>
        <div className="platform-tabs" role="tablist" aria-label="Platform modules">
          {modules.map((m, i) => (
            <button
              key={m.id}
              role="tab"
              id={`tab-${m.id}`}
              aria-selected={i === index}
              aria-controls="platform-panel"
              onClick={() => choose(i)}
            >
              <span>{m.name}</span>
              <i aria-hidden="true" />
              {auto && i === index && (
                <b className="progress" onAnimationEnd={() => setIndex((index + 1) % modules.length)} />
              )}
            </button>
          ))}
        </div>

        <div className="platform-field" aria-hidden="true">
          <p className="platform-summary">{active.summary}</p>
        </div>

        <div className="platform-stage" key={active.id}>
          <Figure />
        </div>

        <article className="platform-card" role="tabpanel" id="platform-panel" aria-labelledby={`tab-${active.id}`}>
          <h3>
            <i aria-hidden="true" />
            {active.name}
          </h3>
          <p>{active.body}</p>
          <dl>
            {active.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <Button href={platform.cta.href}>{platform.cta.label}</Button>
        </article>
      </div>
    </section>
  )
}
