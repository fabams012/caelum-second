import { statement } from '../content'

export function Statement() {
  return (
    <section className="frame">
      <div className="statement">
      <picture>
        <source media="(max-width: 860px)" srcSet={statement.photo.tall} />
        <img src={statement.photo.wide} alt="" width={1440} height={560} loading="lazy" decoding="async" />
      </picture>
        <p className="statement-text">
          <span className="lead">{statement.lead}</span>
          <br />
          <span className="rest">{statement.rest}</span>
        </p>
      </div>
    </section>
  )
}
