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

export function Caret() {
  return (
    <svg className="caret" width="6" height="8" viewBox="0 0 6 8" aria-hidden="true">
      <path d="M0 0l6 4-6 4z" fill="currentColor" />
    </svg>
  )
}

export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size * (46 / 60)} viewBox="0 0 60 46" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <line x1="16" y1="23" x2="38" y2="23" />
        <line x1="38" y1="23" x2="55" y2="8" />
        <line x1="38" y1="23" x2="38" y2="40" />
      </g>
      <g fill="currentColor">
        <circle cx="38" cy="23" r="5.5" />
        <circle cx="16" cy="23" r="4" />
        <circle cx="55" cy="8" r="4" />
        <circle cx="38" cy="40" r="4" />
      </g>
    </svg>
  )
}

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Caelum home">
      <Mark />
      <span>caelum</span>
    </a>
  )
}
