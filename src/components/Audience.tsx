import { audience } from '../content'
import { audienceIcons } from './icons'
import { Eyebrow } from './ui'

export function Audience() {
  return (
    <section className="section frame" id="who">
      <Eyebrow>{audience.eyebrow}</Eyebrow>
      <h2 className="h2">
        {audience.title[0]}
        <br />
        {audience.title[1]}
      </h2>
      <ol className="audience">
        {audience.items.map((a, i) => {
          const Icon = audienceIcons[a.icon]
          return (
          <li key={a.name} className="dash-cell">
            <span className="index">{String(i + 1).padStart(3, '0')}</span>
            <Icon />
            <h3>{a.name}</h3>
            <p>{a.body}</p>
          </li>
          )
        })}
      </ol>
    </section>
  )
}
