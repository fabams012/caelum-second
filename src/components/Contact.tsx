import { useState, type FormEvent } from 'react'
import { contact } from '../content'
import { drop, phase, present } from './anim'
import { AnimatedIso, type Box } from './iso'
import { assetOf, naira, type Tried } from './TryIt'
import { Caret, Eyebrow } from './ui'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xreoldre'

type Status = 'idle' | 'sending' | 'sent' | 'error'

// The request carries what the visitor last tried in the calculator
export function Contact({ tried }: { tried: Tried }) {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const payload = {
      ...Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()])),
      triedAsset: assetOf(tried.assetId).name,
      triedAmount: naira(tried.amount),
    }
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`)
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section className="section frame contact" id="contact">
      <div className="tryit-contact">
        <div className="tryit-contact-head">
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h3>{contact.title}</h3>
          <p>{contact.body}</p>
        </div>

        {status === 'sent' ? (
          <div role="status" className="tryit-sent">
            <AnimatedIso label="A record added to the stack" draw={filed} until={0.9} className="sent-mark" />
            <div>
              <h3>Your request is in.</h3>
              <p>We will reply to the work email you gave.</p>
            </div>
          </div>
        ) : (
          <form className="tryit-form" noValidate onSubmit={onSubmit}>
            <div className="tryit-fields">
              <Field label="Full name" name="name" autoComplete="name" />
              <Field label="Work email" name="email" type="email" autoComplete="email" />
              <Field label="Company" name="company" autoComplete="organization" />
            </div>
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              <span>{status === 'sending' ? 'Sending…' : contact.submit}</span>
              <Caret />
            </button>
            {status === 'error' && (
              <p className="form-error" role="alert">
                That didn’t send. Check your connection and try again.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  autoComplete,
}: {
  label: string
  name: string
  type?: string
  autoComplete?: string
}) {
  return (
    <label className="tryit-field">
      <span>{label}</span>
      <input name={name} type={type} autoComplete={autoComplete} required />
    </label>
  )
}

// A record dropping onto the stack: the request has been filed
const filed = (t: number): Box[] =>
  present([
    ...[0, 2.6, 5.2].map((z): Box => ({ at: [0, 0, z], size: [10, 10, 1.2] })),
    drop({ at: [0, 0, 7.8], size: [10, 10, 1.2] }, phase(t, 0.2, 0.6), 10),
  ])
