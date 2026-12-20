import { CaelumLogo } from './brand'
import { footer } from '../content'

export function Footer() {
  return (
    <footer className="footer">
      <div className="frame">
        <div className="footer-columns">
          {footer.columns.map((c) => (
            <div key={c.title}>
              <p className="footer-head">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <CaelumLogo className="wordmark" title="Caelum" />
        <div className="footer-base">
          <span>{footer.tagline}</span>
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  )
}
