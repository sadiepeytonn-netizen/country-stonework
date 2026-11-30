import { useState } from 'react'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { Icon } from './ui.jsx'

// Sends to George's inbox through FormSubmit (no server needed). The very first
// submission sends a one-time "activate this form" email to business.formEmail;
// click it once and every lead after that arrives.
const ENDPOINT = `https://formsubmit.co/ajax/${business.formEmail}`

export default function ContactForm({ compact = false, source = 'Contact page', defaultService = '' }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (data._honey) return
    setStatus('sending'); setError('')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          _subject: `New masonry request from ${data.name || 'website'} (${source})`,
          _template: 'table',
          _captcha: 'false',
          'Lead source': source,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || json.success === 'false') throw new Error(json.message || 'Send failed')
      setStatus('sent'); form.reset()
      try { sessionStorage.setItem('csw_lead', '1') } catch {}
    } catch (err) {
      setStatus('error'); setError('Something went wrong sending your message. Please call or text us instead.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon"><Icon name="check" /></span>
        <h3>Thank you, we got it.</h3>
        <p>George will get back to you soon. Want to talk now? Call <a href={business.phoneHref}>{business.phone}</a>.</p>
      </div>
    )
  }

  return (
    <form className={`form ${compact ? 'form--compact' : ''}`} onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form__row">
        <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" placeholder="(215) 555-0123" /></label>
      </div>
      {!compact && (
        <div className="form__row">
          <label>Email <em>(optional)</em><input name="email" type="email" autoComplete="email" placeholder="you@email.com" /></label>
          <label>Town<input name="location" placeholder="e.g. New Hope, PA" /></label>
        </div>
      )}
      <label>Type of project
        <select name="service" defaultValue={defaultService}>
          <option value="">Choose one…</option>
          {services.map(s => <option key={s.slug} value={s.name}>{s.name}</option>)}
          <option value="Something else">Something else</option>
        </select>
      </label>
      {!compact && (
        <label>Tell us about the project<textarea name="message" rows="4" placeholder="What needs building or fixing, roughly how big, how old the house is…" /></label>
      )}
      <button className="btn btn--accent btn--block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : compact ? 'Have George call me' : 'Request an estimate'}
      </button>
      {status === 'error' && <p className="form__error" role="alert">{error}</p>}
      <p className="form__note">Prefer to talk? Call or text <a href={business.phoneHref}>{business.phone}</a> · {business.hoursText}</p>
    </form>
  )
}
