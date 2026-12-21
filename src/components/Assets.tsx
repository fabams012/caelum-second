import { assets } from '../content'
import { Button, Eyebrow } from './ui'

// A schedule rather than cards: every asset class runs down the same columns, which is the
// point of the section (one method, only the inputs change).
export function Assets() {
  const c = assets.columns
  return (
    <section className="section frame" id="assets">
      <Eyebrow>{assets.eyebrow}</Eyebrow>
      <h2 className="h2">
        {assets.title[0]}
        <br />
        {assets.title[1]}
      </h2>
      <table className="asset-table">
        <colgroup>
          <col className="col-asset" />
          <col />
          <col />
          <col className="col-marked" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">{c.asset}</th>
            <th scope="col">{c.valued}</th>
            <th scope="col">{c.haircut}</th>
            <th scope="col">{c.marked}</th>
          </tr>
        </thead>
        <tbody>
          {assets.items.map((a, i) => (
            <tr key={a.name}>
              <th scope="row">
                <span className="index">{String(i + 1).padStart(3, '0')}</span>
                {a.name}
              </th>
              <td data-label={c.valued}>{a.valued}</td>
              <td data-label={c.haircut}>{a.haircut}</td>
              <td data-label={c.marked}>{a.marked}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="asset-other">
        <p>{assets.other.text}</p>
        <Button href={assets.other.cta.href} variant="secondary">
          {assets.other.cta.label}
        </Button>
      </div>
    </section>
  )
}
