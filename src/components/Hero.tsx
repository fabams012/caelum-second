import { hero, partners } from '../content'
import { Slabs } from './Slabs'
import { Button } from './ui'

// Light streaks that travel along the hero grid lines; offsets are multiples of the 64px grid
const pulses = [
  { axis: 'x', offset: 128, duration: 12, delay: 0 },
  { axis: 'x', offset: 384, duration: 14, delay: 6 },
  { axis: 'y', offset: 320, duration: 11, delay: 3 },
  { axis: 'y', offset: 1088, duration: 13, delay: 8 },
] as const

export function Hero() {
  return (
    <section className="hero frame" id="top">
      <div className="hero-top">
        <div className="hero-grid" aria-hidden="true">
          {pulses.map((p) => (
            <span
              key={`${p.axis}-${p.offset}`}
              className={`pulse pulse-${p.axis}`}
              style={{
                [p.axis === 'x' ? 'top' : 'left']: p.offset,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>

        <h1 className="display">
          {hero.title[0]}
          <br />
          {hero.title[1]}
        </h1>

        <div className="hero-intro">
          <p>{hero.body}</p>
          <div className="actions">
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Button>
          </div>
        </div>
      </div>

      <div className="hero-field">
        <Slabs count={26} height={230} />
      </div>

      {/* One row on wide screens. Where seven logos can't fit, the row runs as a marquee: the
          second copy closes the loop and is hidden from screen readers. */}
      <div className="logo-wall" id="partners">
        <PartnerRow />
        <PartnerRow copy />
      </div>
    </section>
  )
}

function PartnerRow({ copy = false }: { copy?: boolean }) {
  return (
    <ul className={copy ? 'logo-row logo-row-copy' : 'logo-row'} aria-label={copy ? undefined : 'Partners'} aria-hidden={copy || undefined}>
      {partners.map((p) => (
        <li key={p.name} className={p.mark ? 'with-mark' : undefined}>
          <img src={p.src} alt={p.mark || copy ? '' : p.name} />
          {p.mark && <span>{p.name}</span>}
        </li>
      ))}
    </ul>
  )
}
