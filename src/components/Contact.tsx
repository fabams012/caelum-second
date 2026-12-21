import { contact } from '../content'
import { assetOf, naira, type Tried } from './TryIt'
import { Eyebrow } from './ui'

// The address opens an email already addressed and filled in with what the visitor last
// tried in the calculator.
export function Contact({ tried }: { tried: Tried }) {
  return (
    <section className="section frame contact" id="contact">
      <div className="tryit-contact">
        <div className="tryit-contact-head">
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h3>{contact.title}</h3>
          <p>{contact.body}</p>
        </div>

        <a className="contact-address" href={mailto(tried)}>
          {contact.to}
        </a>
      </div>
    </section>
  )
}

function mailto(tried: Tried) {
  const body = [
    'Hello Caelum,',
    '',
    'We would like to talk about valuing the assets we lend against.',
    '',
    'Company:',
    'What we lend against:',
    '',
    `On your site I tried ${naira(tried.amount)} of ${assetOf(tried.assetId).name}.`,
  ].join('\n')
  const query = { cc: contact.cc.join(','), subject: contact.subject, body }
  return `mailto:${contact.to}?${Object.entries(query)
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('&')}`
}
