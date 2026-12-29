import type { AudienceIcon } from './components/icons'
import type { PlatformFigure } from './components/platformFigures'

export const nav = {
  links: [
    { href: '#assets', label: 'Assets' },
    { href: '#platform', label: 'Platform' },
    { href: '#who', label: 'Who it’s for' },
    { href: '#example', label: 'Worked example' },
  ],
  cta: { href: '#contact', label: 'Speak to us' },
}

export const hero = {
  title: ['The truth engine for', 'asset-backed credit.'],
  body: 'We value the asset properly, tell you how much can be lent against it, and run the mechanism that keeps the loan safe.',
  primary: { href: '#contact', label: 'Request a valuation' },
  secondary: { href: '#platform', label: 'See the method' },
}

export type Partner = { name: string; src: string; mark?: boolean }

export const partners: Partner[] = [
  { name: 'Zerocard', src: '/partners/zerocard.svg' },
  { name: 'Wema Bank', src: '/partners/wema-bank.svg' },
  { name: 'First Securities Brokers', src: '/partners/first-securities.webp' },
  { name: 'cNGN', src: '/partners/cngn.png' },
  { name: 'Bayse', src: '/partners/bayse.svg' },
  { name: 'Tranched', src: '/partners/tranched-mark.png', mark: true },
  { name: 'Kulipa', src: '/partners/kulipa-mark.png', mark: true },
]

export const statement = {
  photo: { wide: '/photos/statement-wide.webp', tall: '/photos/statement-tall.webp' },
  lead: 'Every secured loan is a bet on one number: what the asset is worth.',
  rest: 'Caelum makes that number true, and keeps it true for the life of the loan.',
}

export const assets = {
  eyebrow: 'Assets',
  title: ['One method for every', 'asset you lend against.'],
  columns: { asset: 'Asset', valued: 'Valued from', haircut: 'Haircut driven by', marked: 'Re-marked' },
  other: {
    text: 'Lending against something not listed here? Tell us what it is and how it is bought and sold, and we will set out how we would value it.',
    cta: { href: '#contact', label: 'Ask about your asset' },
  },
  items: [
    {
      name: 'Listed securities',
      valued: 'Official exchange close, checked against a second source',
      haircut: 'How much the price moves and how much trades each day',
      marked: 'Every 5 minutes while the market is open',
    },
    {
      name: 'Digital assets',
      valued: 'Two trading venues, converted at the official FX rate',
      haircut: 'A year of daily moves. Too volatile means no lending value',
      marked: 'Every 5 minutes, around the clock',
    },
    {
      name: 'Real estate',
      valued: 'Independent appraisal and recent comparable sales',
      haircut: 'How long a sale would take and what it would cost',
      marked: 'On a schedule you set',
    },
    {
      name: 'Other assets',
      valued: 'Private shares, receivables, equipment and commodities, each from a named source',
      haircut: 'How reliable the source is and how easily the asset can be sold',
      marked: 'On a schedule you set',
    },
  ],
}

export const audience: {
  eyebrow: string
  title: [string, string]
  items: { name: string; icon: AudienceIcon; body: string }[]
} = {
  eyebrow: 'Who it’s for',
  title: ['Built for the people who', 'carry the credit risk.'],
  items: [
    {
      name: 'Banks and lenders',
      icon: 'bank',
      body: 'Run collateral checks for every secured loan book from one engine, with one record of what was decided and why.',
    },
    {
      name: 'Credit startups',
      icon: 'startup',
      body: 'Launch an asset-backed product without first building a valuation team and a risk desk.',
    },
    {
      name: 'Asset managers',
      icon: 'portfolio',
      body: 'Let clients borrow against the holdings you manage instead of redeeming them.',
    },
    {
      name: 'Enterprises',
      icon: 'enterprise',
      body: 'Put one traceable value on the assets you finance, lease or hold as security.',
    },
  ],
}

export type Module = {
  id: PlatformFigure
  name: string
  summary: string
  body: string
  facts: { label: string; value: string }[]
}

export const platform = {
  eyebrow: 'Platform',
  title: ['One engine from', 'pledge to repayment.'],
  cta: { href: '#contact', label: 'Speak to us' },
  modules: [
    {
      id: 'valuation',
      name: 'Valuation',
      summary: 'Every value has a source.',
      body: 'Each asset is valued from sources you can name. When two sources disagree beyond tolerance, Caelum opens an incident instead of picking one quietly.',
      facts: [
        { label: 'Listed securities', value: 'Exchange close, cross-checked' },
        { label: 'Digital assets', value: 'Two venues, cross-checked' },
        { label: 'Real estate', value: 'Appraisal and comparables' },
      ],
    },
    {
      id: 'haircuts',
      name: 'Haircuts',
      summary: 'Every haircut has a reason.',
      body: 'A haircut reflects how much the asset moves and how long it takes to sell. Steadier, easier-to-sell assets lend more. An asset that cannot be valued safely cannot be pledged.',
      facts: [
        { label: 'MTN Nigeria shares', value: '37.9%' },
        { label: 'Bitcoin', value: '47.3%' },
        { label: 'Ether', value: '67.8%' },
      ],
    },
    {
      id: 'lines',
      name: 'Credit lines',
      summary: 'Sized to hold for the full term.',
      body: 'The line is sized so that, fully drawn and accruing interest for the whole term, it still fits inside the asset’s lending value. Interest runs only on what is drawn.',
      facts: [
        { label: 'Lending value', value: '₦6,210,000' },
        { label: 'Credit line', value: '₦4,600,480' },
        { label: 'Term', value: '12 months, revolving' },
      ],
    },
    {
      id: 'monitoring',
      name: 'Monitoring',
      summary: 'Re-marked as often as the asset trades.',
      body: 'Traded assets are re-marked every five minutes. Property and private assets are re-valued on a schedule you set. Decisions are taken at fixed points, so nobody is sold out on a momentary dip.',
      facts: [
        { label: 'Buffer at 10%', value: 'Borrower warned' },
        { label: 'Buffer at 5%', value: 'Urgent notice' },
        { label: 'Buffer at 2%', value: 'Unused credit cut' },
      ],
    },
    {
      id: 'sales',
      name: 'Enforcement',
      summary: 'Sell what is owed. Nothing more.',
      body: 'When a loan must come down, Caelum sells only what is owed, at a pace the market can take, and tracks the sale until the cash arrives.',
      facts: [
        { label: 'Listed securities', value: 'At most 20% of daily turnover' },
        { label: 'Limit-down sessions', value: 'No sale' },
        { label: 'Settlement', value: 'Tracked until the cash lands' },
      ],
    },
    {
      id: 'ledger',
      name: 'Ledger',
      summary: 'Nothing is overwritten.',
      body: 'Money is kept in whole minor units, never rounded floats. A corrected value lands beside the original, so any decision can be replayed exactly as it was made.',
      facts: [
        { label: 'Records', value: 'Append-only' },
        { label: 'Replays', value: 'Exact to the last unit' },
        { label: 'Audit', value: 'Any loan, any day' },
      ],
    },
  ] satisfies Module[],
}

export const example = {
  eyebrow: 'Worked example',
  title: ['One pledge,', 'start to finish.'],
  body: 'A borrower pledges ₦10 million of MTNN shares. These are the numbers Caelum works out, drawn to scale. Property or crypto runs through the same steps; only the inputs change.',
  steps: [
    {
      label: 'Market value',
      value: '₦10,000,000',
      amount: 10_000_000,
      note: 'The official exchange close, checked against a second source.',
      share: 1,
    },
    {
      label: 'Lending value',
      value: '₦6,210,000',
      amount: 6_210_000,
      note: 'After a 37.9% haircut, because MTNN moves 2.27% on a typical day.',
      share: 0.621,
      ghost: 1,
    },
    {
      label: 'Credit line',
      value: '₦4,600,480',
      amount: 4_600_480,
      note: 'Fully drawn for a year at 2.5% a month, it grows to exactly the lending value.',
      share: 0.46,
      ghost: 0.621,
    },
  ],
  buffer: {
    title: 'As the buffer falls',
    note: 'The buffer is how far the market value sits above what the loan could grow to. Checked at every official close; sales stop as soon as the line is safe again.',
    today: '37.9%',
    thresholds: [
      { at: '10%', action: 'Warn' },
      { at: '5%', action: 'Urgent' },
      { at: '2%', action: 'Cut credit' },
      { at: '0%', action: 'Sell what is owed' },
    ],
  },
}

export const getStarted = {
  eyebrow: 'Get started',
  title: ['Value it properly.', 'Then lend.'],
  primary: { href: '#contact', label: 'Speak to us' },
  secondary: { href: '#example', label: 'See the numbers' },
}

export const tryIt = {
  eyebrow: 'Try it',
  title: ['Run the method', 'on one asset.'],
  // Haircuts from the Caelum test oracle; they move with the market
  assets: [
    { id: 'mtnn', name: 'MTNN shares', haircut: 0.379 },
    { id: 'btc', name: 'Bitcoin', haircut: 0.473 },
    { id: 'eth', name: 'Ether', haircut: 0.678 },
  ],
  defaultAmount: 10_000_000,
  // Credit line = lending value ÷ this, so a fully drawn line grows into the lending value in a year
  lineFactor: 1.349859,
  source: 'Haircuts from our test oracle. They move with the market.',
}

export const contact = {
  eyebrow: 'Contact us',
  title: 'Talk to us about your book.',
  body: 'Property, private shares or anything else you lend against. Email us and we reply with the working.',
  to: 'business@caelum.africa',
  cc: ['dayo@caelum.africa', 'bayo@caelum.africa'],
  subject: 'Valuation request',
}

export const footer = {
  columns: [
    {
      title: 'Platform',
      links: platform.modules.map((m) => ({ label: m.name, href: `#platform` })),
    },
    {
      title: 'Company',
      links: [
        { label: 'Assets', href: '#assets' },
        { label: 'Partners', href: '#partners' },
        { label: 'Investors', href: 'https://investors.caelum.africa' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '#' },
        { label: 'Terms', href: '#' },
      ],
    },
  ],
  tagline: 'The truth engine for asset-backed credit',
  copyright: '© 2026 Caelum Technologies Ltd.',
}
