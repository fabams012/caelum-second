import { nav } from '../content'
import { Logo } from './ui'

export function Nav() {
  return (
    <header className="nav">
      <div className="frame nav-inner">
        <Logo />
        <ul className="nav-links">
          {nav.links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href={nav.cta.href} className="nav-cta">
          {nav.cta.label}
        </a>
      </div>
    </header>
  )
}
