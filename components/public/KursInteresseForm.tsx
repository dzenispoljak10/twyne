'use client'
import { useState } from 'react'
import { CheckCircle, Loader2, ArrowRight } from 'lucide-react'

const formCss = `
  .tw-kursform { width: 100%; max-width: 560px; scroll-margin-top: 120px; }
  .tw-kursform form { display: flex; flex-wrap: wrap; gap: 10px; padding: 8px; border-radius: 30px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.16); backdrop-filter: blur(10px); transition: border-color 0.2s ease, box-shadow 0.2s ease; }
  .tw-kursform form:focus-within { border-color: rgba(143,176,255,0.7); box-shadow: 0 0 0 4px rgba(61,107,255,0.22); }
  .tw-kursform-input { flex: 1 1 220px; min-width: 0; min-height: 50px; padding: 0 18px; border: 0; border-radius: 999px; background: transparent; color: #fff; font: inherit; font-size: 16px; }
  .tw-kursform-input::placeholder { color: rgba(226,232,255,0.55); }
  .tw-kursform-input:focus { outline: none; }
  .tw-kursform .btn { flex: 1 0 auto; }
  .tw-kursform .btn:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
  .tw-kursform-error { font-size: 14px; font-weight: 600; color: #FFB4B4; margin: 12px 0 0; padding-inline: 18px; }
  .tw-kursform-note { font-size: 13px; color: rgba(226,232,255,0.6); margin: 12px 0 0; padding-inline: 18px; }
  .tw-kursform-done { display: inline-flex; align-items: center; gap: 12px; padding: 16px 22px; border-radius: 20px; background: rgba(52,211,153,0.1); border: 1px solid rgba(52,211,153,0.35); font-size: 16px; font-weight: 700; color: #fff; text-align: left; }
  .tw-kursform-done svg { color: #34D399; flex-shrink: 0; }
`

export default function KursInteresseForm({ id = 'kurs-form' }: { id?: string }) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/kurs-interesse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Fehler')
      }
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ein Fehler ist aufgetreten.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div id={id} className="tw-kursform" role="status">
        <style>{formCss}</style>
        <div className="tw-kursform-done">
          <CheckCircle size={22} aria-hidden="true" />
          <span>Perfekt — wir melden uns beim Launch!</span>
        </div>
      </div>
    )
  }

  return (
    <div id={id} className="tw-kursform">
      <style>{formCss}</style>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Ihre E-Mail-Adresse"
          aria-label="Ihre E-Mail-Adresse"
          autoComplete="email"
          required
          className="tw-kursform-input"
        />
        <button type="submit" disabled={loading} className="btn btn-light">
          {loading ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
          Vormerken lassen
          {!loading && <ArrowRight size={16} className="arrow" aria-hidden="true" />}
        </button>
      </form>
      {error && (
        <p className="tw-kursform-error" role="alert">{error}</p>
      )}
      <p className="tw-kursform-note">
        Kein Spam. Nur eine E-Mail wenn die Kurse live gehen.
      </p>
    </div>
  )
}
