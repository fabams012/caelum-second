import { getStarted } from '../content'
import { Slabs } from './Slabs'
import { Button, Eyebrow } from './ui'

export function GetStarted() {
  return (
    <section className="get-started">
      <div className="frame get-started-head">
        <Eyebrow>{getStarted.eyebrow}</Eyebrow>
        <h2 className="h2">
          {getStarted.title[0]}
          <br />
          {getStarted.title[1]}
        </h2>
        <div className="actions">
          <Button href={getStarted.primary.href}>{getStarted.primary.label}</Button>
          <Button href={getStarted.secondary.href} variant="secondary">
            {getStarted.secondary.label}
          </Button>
        </div>
      </div>

      <div className="get-started-ribbon">
        <Slabs />
      </div>
    </section>
  )
}
