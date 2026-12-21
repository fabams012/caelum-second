import { CaelumLogo } from './brand'
import type { ReactNode } from 'react'

// Section label: a two-by-two dot mark, then the name
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <svg className="eyebrow-mark" viewBox="0 0 10 10" aria-hidden="true" fill="currentColor">
        <circle cx="2" cy="2" r="1.4" />
        <circle cx="8" cy="2" r="1.4" />
        <circle cx="2" cy="8" r="1.4" />
        <circle cx="8" cy="8" r="1.4" />
      </svg>
      {children}
    </p>
  )
}

export function Button({
  href,
  children,
  variant = 'primary',
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
}) {
  return (
    <a href={href} className={`btn btn-${variant}`}>
      <span>{children}</span>
      <Caret />
    </a>
  )
}

// A Caelum figure (brand book, number display): a solid plate cut tight to the figure, the
// decimal point as its one red, and ₦ and % small and high. `fit` is the figure's final
// value: it sizes the plate, so a figure that counts up never moves the layout.
export function Figure({ value, fit }: { value: string; fit?: string }) {
  return (
    <span className="fig">
      {fit && fit !== value && (
        <span className="fig-fit" aria-hidden="true">
          {figureParts(fit)}
        </span>
      )}
      <span>{figureParts(value)}</span>
    </span>
  )
}

function figureParts(value: string): ReactNode[] {
  return value
    .split(/([₦%.])/)
    .filter(Boolean)
    .map((part, i) => {
      if (part === '.') return <span key={i} className="fig-pt">.</span>
      if (part === '₦' || part === '%') return <sup key={i}>{part}</sup>
      return part
    })
}

export function Caret() {
  return (
    <svg className="caret" width="6" height="8" viewBox="0 0 6 8" aria-hidden="true">
      <path d="M0 0l6 4-6 4z" fill="currentColor" />
    </svg>
  )
}

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Caelum home">
      <CaelumLogo className="logo-svg" title="Caelum" />
    </a>
  )
}
