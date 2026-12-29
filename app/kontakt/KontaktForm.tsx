'use client'
import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function KontaktForm() {
  const [form, setForm] = useState({ name: '', email: '', nachricht: '' })
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      const res = await fetch('/api/kontakt-mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setSuccess(true)
    } catch {
      setError('Fehler beim Senden. Bitte schreiben Sie uns direkt an info@twyne.ch.')
    } finally {
      setSending(false)
    }
  }

  const styles = (
    <style>{`
      .tw-kform { display: grid; gap: 18px; }
      .tw-kform-row { display: grid; gap: 18px; grid-template-columns: 1fr; }
      @media (min-width: 640px) { .tw-kform-row { grid-template-columns: 1fr 1fr; } }
      .tw-kform .btn { width: 100%; margin-top: 4px; }
      .tw-kform .btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
      .tw-kform-error { margin: 0; padding: 12px 16px; border-radius: 14px; font-size: 14px; line-height: 1.5; color: #B42318; background: #FEF3F2; border: 1px solid #FECDCA; }
      .tw-kform-success { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; padding: clamp(28px, 4vw, 48px) 20px; border-radius: 20px; background: #ECFDF3; border: 1px solid #ABEFC6; }
      .tw-kform-success svg { color: #079455; margin-bottom: 8px; }
      .tw-kform-success strong { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; color: #054F31; }
      .tw-kform-success span { font-size: 15px; color: #067647; }
    `}</style>
  )

  if (success) {
    return (
      <div className="tw-kform-success" role="status">
        {styles}
        <CheckCircle2 size={40} aria-hidden="true" />
        <strong>Nachricht erhalten</strong>
        <span>Wir melden uns bald bei Ihnen.</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="tw-kform">
      {styles}
      <div className="tw-kform-row">
        <div>
          <label className="field-label" htmlFor="kontakt-name">Name *</label>
          <input
            id="kontakt-name"
            className="field"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            type="text"
            autoComplete="name"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="kontakt-email">E-Mail *</label>
          <input
            id="kontakt-email"
            className="field"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            type="email"
            autoComplete="email"
          />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="kontakt-nachricht">Nachricht *</label>
        <textarea
          id="kontakt-nachricht"
          className="field"
          required
          value={form.nachricht}
          onChange={(e) => setForm({ ...form, nachricht: e.target.value })}
          rows={6}
        />
      </div>
      {error && (
        <p className="tw-kform-error" role="alert">{error}</p>
      )}
      <button type="submit" disabled={sending} className="btn btn-primary">
        {sending ? 'Wird gesendet…' : (
          <>Nachricht senden <ArrowRight size={17} className="arrow" aria-hidden="true" /></>
        )}
      </button>
    </form>
  )
}
