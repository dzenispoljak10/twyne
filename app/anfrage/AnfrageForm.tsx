'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react'

// ─── Data ──────────────────────────────────────────────────────────────────────

const interesseOptionen = [
  {
    gruppe: 'Webprojekte',
    optionen: [
      { value: 'Webseiten', label: 'Webseite & Design' },
      { value: 'Webapplikationen', label: 'Webapplikation' },
      { value: 'CMS', label: 'CMS-Lösung' },
    ],
  },
  {
    gruppe: 'Technologie',
    optionen: [
      { value: 'Software', label: 'Softwareentwicklung' },
      { value: 'KI-Beratung', label: 'KI-Beratung & Automatisierung' },
      { value: 'Digitale Transformation', label: 'Digitale Transformation' },
    ],
  },
  {
    gruppe: 'Marketing & SEO',
    optionen: [
      { value: 'SEO', label: 'SEO & Sichtbarkeit' },
      { value: 'Lokales SEO', label: 'Lokales SEO' },
      { value: 'SEO Audit', label: 'SEO Audit' },
      { value: 'E-Mail Marketing', label: 'E-Mail Marketing' },
      { value: 'Google Ads', label: 'Google Ads' },
      { value: 'Social Media', label: 'Social Media Marketing' },
      { value: 'Content Marketing', label: 'Content Marketing' },
    ],
  },
  {
    gruppe: 'Sonstiges',
    optionen: [{ value: 'Anderes', label: 'Anderes / Ich bin unsicher' }],
  },
]

const budgetOptionen = [
  { value: '', label: 'Budget (optional)' },
  { value: 'unter 5000', label: "Unter CHF 5'000" },
  { value: '5000–15000', label: "CHF 5'000 – 15'000" },
  { value: '15000–50000', label: "CHF 15'000 – 50'000" },
  { value: 'über 50000', label: "Über CHF 50'000" },
  { value: 'noch offen', label: 'Noch offen / unklar' },
]

const startOptionen = [
  { value: '', label: 'Gewünschter Start (optional)' },
  { value: 'so bald wie möglich', label: 'So bald wie möglich' },
  { value: 'in 1–3 Monaten', label: 'In 1–3 Monaten' },
  { value: 'in 3–6 Monaten', label: 'In 3–6 Monaten' },
  { value: 'in 6+ Monaten', label: 'In mehr als 6 Monaten' },
  { value: 'noch offen', label: 'Noch offen' },
]

// ─── Types ─────────────────────────────────────────────────────────────────────

interface FormValues {
  vorname: string
  nachname: string
  firma: string
  email: string
  telefon: string
  interesse: string
  budget: string
  start: string
  nachricht: string
  datenschutz: boolean
}

const empty: FormValues = {
  vorname: '', nachname: '', firma: '', email: '', telefon: '',
  interesse: '', budget: '', start: '', nachricht: '', datenschutz: false,
}

// ─── Validation ────────────────────────────────────────────────────────────────

function validateStep(step: number, v: FormValues): Record<string, string> {
  const e: Record<string, string> = {}
  if (step === 1) {
    if (v.vorname.trim().length < 2) e.vorname = 'Zu kurz'
    if (v.nachname.trim().length < 2) e.nachname = 'Zu kurz'
    if (v.firma.trim().length < 2) e.firma = 'Zu kurz'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Ungültige E-Mail'
    if (v.telefon.trim().length < 8) e.telefon = 'Zu kurz'
  }
  if (step === 2) {
    if (!v.interesse) e.interesse = 'Bitte wählen'
    if (v.nachricht.trim().length < 20) e.nachricht = 'Mindestens 20 Zeichen'
  }
  if (step === 3) {
    if (!v.datenschutz) e.datenschutz = 'Bitte akzeptieren'
  }
  return e
}

// ─── Step Indicator ────────────────────────────────────────────────────────────

function StepIndicator({ step }: { step: number }) {
  const steps = ['Kontakt', 'Projekt', 'Absenden']
  return (
    <ol className="tw-anf-steps" aria-label="Fortschritt">
      {steps.map((label, i) => {
        const n = i + 1
        const done = n < step
        const active = n === step
        return (
          <li
            key={n}
            className="tw-anf-step"
            data-state={done ? 'done' : active ? 'active' : 'todo'}
            aria-current={active ? 'step' : undefined}
          >
            <span className="tw-anf-step-dot" aria-hidden="true">
              {done ? <Check size={16} strokeWidth={3} /> : n}
            </span>
            <span className="tw-anf-step-label">{label}</span>
            {i < steps.length - 1 && <span className="tw-anf-step-line" aria-hidden="true" />}
          </li>
        )
      })}
    </ol>
  )
}

// ─── Field wrapper ─────────────────────────────────────────────────────────────

const fieldId = (field: string) => `anfrage-${field}`

function Field({ label, error, shake = false, htmlFor, children }: {
  label: string; error?: string; shake?: boolean; htmlFor?: string; children: React.ReactNode
}) {
  return (
    <div className="tw-anf-field" data-shake={shake}>
      <label className="field-label" htmlFor={htmlFor}>{label}</label>
      {children}
      {error && <p className="tw-anf-error" role="alert">{error}</p>}
    </div>
  )
}

function Input({ field, values, errors, onChange, type = 'text', placeholder, autoComplete }: {
  field: keyof FormValues
  values: FormValues
  errors: Record<string, string>
  onChange: (f: keyof FormValues) => React.ChangeEventHandler<HTMLInputElement>
  type?: string
  placeholder?: string
  autoComplete?: string
}) {
  const err = !!errors[field]
  return (
    <input
      id={fieldId(field)}
      className="field"
      type={type}
      value={values[field] as string}
      onChange={onChange(field)}
      placeholder={placeholder}
      autoComplete={autoComplete}
      aria-invalid={err}
    />
  )
}

function Select({ field, values, errors, onChange, children }: {
  field: keyof FormValues
  values: FormValues
  errors: Record<string, string>
  onChange: (f: keyof FormValues) => React.ChangeEventHandler<HTMLSelectElement>
  children: React.ReactNode
}) {
  const err = !!errors[field]
  return (
    <select
      id={fieldId(field)}
      className="field"
      value={values[field] as string}
      onChange={onChange(field) as React.ChangeEventHandler<HTMLSelectElement>}
      aria-invalid={err}
    >
      {children}
    </select>
  )
}

// ─── Steps ─────────────────────────────────────────────────────────────────────

type StepProps = {
  values: FormValues
  errors: Record<string, string>
  shakeSet: Set<string>
  onChange: (f: keyof FormValues) => React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
}

function StepHead({ title, text }: { title: string; text: string }) {
  return (
    <div className="tw-anf-head">
      <h2 className="h-sub">{title}</h2>
      <p className="copy">{text}</p>
    </div>
  )
}

function Step1({ values, errors, shakeSet, onChange }: StepProps) {
  return (
    <div className="tw-anf-stack">
      <StepHead title="Wer sind Sie?" text="Damit wir Ihre Anfrage persönlich beantworten können." />
      <div className="tw-anf-two">
        <Field label="Vorname *" htmlFor={fieldId('vorname')} error={errors.vorname} shake={shakeSet.has('vorname')}>
          <Input field="vorname" values={values} errors={errors} onChange={onChange as never} autoComplete="given-name" />
        </Field>
        <Field label="Nachname *" htmlFor={fieldId('nachname')} error={errors.nachname} shake={shakeSet.has('nachname')}>
          <Input field="nachname" values={values} errors={errors} onChange={onChange as never} autoComplete="family-name" />
        </Field>
      </div>
      <Field label="Firma *" htmlFor={fieldId('firma')} error={errors.firma} shake={shakeSet.has('firma')}>
        <Input field="firma" values={values} errors={errors} onChange={onChange as never} autoComplete="organization" />
      </Field>
      <div className="tw-anf-two">
        <Field label="E-Mail *" htmlFor={fieldId('email')} error={errors.email} shake={shakeSet.has('email')}>
          <Input field="email" values={values} errors={errors} onChange={onChange as never} type="email" autoComplete="email" />
        </Field>
        <Field label="Telefon *" htmlFor={fieldId('telefon')} error={errors.telefon} shake={shakeSet.has('telefon')}>
          <Input field="telefon" values={values} errors={errors} onChange={onChange as never} type="tel" placeholder="+41 ..." autoComplete="tel" />
        </Field>
      </div>
    </div>
  )
}

function Step2({ values, errors, shakeSet, onChange }: StepProps) {
  const nachrichtLen = values.nachricht.length
  return (
    <div className="tw-anf-stack">
      <StepHead title="Was brauchen Sie?" text="Helfen Sie uns, das Richtige für Sie zu finden." />

      {/* Interesse — one choice, shown as selectable cards */}
      <div
        className="tw-anf-field"
        data-shake={shakeSet.has('interesse')}
        role="radiogroup"
        aria-labelledby="anfrage-interesse-label"
        aria-invalid={!!errors.interesse}
      >
        <p className="field-label" id="anfrage-interesse-label">Ich interessiere mich für *</p>
        <div className="tw-anf-groups">
          {interesseOptionen.map((g) => (
            <div key={g.gruppe}>
              <p className="tw-anf-group-label">{g.gruppe}</p>
              <div className="tw-anf-tiles">
                {g.optionen.map((o) => (
                  <label key={o.value} className="tw-anf-tile">
                    <input
                      type="radio"
                      name="interesse"
                      value={o.value}
                      checked={values.interesse === o.value}
                      onChange={onChange('interesse') as React.ChangeEventHandler<HTMLInputElement>}
                    />
                    <span className="tw-anf-tile-mark" aria-hidden="true"><Check size={13} strokeWidth={3.2} /></span>
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        {errors.interesse && <p className="tw-anf-error" role="alert">{errors.interesse}</p>}
      </div>

      <div className="tw-anf-two">
        <Field label="Budget" htmlFor={fieldId('budget')}>
          <Select field="budget" values={values} errors={errors} onChange={onChange as never}>
            {budgetOptionen.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </Select>
        </Field>
        <Field label="Gewünschter Start" htmlFor={fieldId('start')}>
          <Select field="start" values={values} errors={errors} onChange={onChange as never}>
            {startOptionen.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </Select>
        </Field>
      </div>
      <Field label={`Projektbeschreibung * · ${nachrichtLen}/1000`} htmlFor={fieldId('nachricht')} error={errors.nachricht} shake={shakeSet.has('nachricht')}>
        <textarea
          id={fieldId('nachricht')}
          className="field"
          value={values.nachricht}
          onChange={onChange('nachricht') as React.ChangeEventHandler<HTMLTextAreaElement>}
          rows={4}
          maxLength={1000}
          placeholder="Beschreiben Sie kurz Ihr Projekt, Ihre Ziele und was Sie sich wünschen…"
          aria-invalid={!!errors.nachricht}
        />
      </Field>
    </div>
  )
}

function Step3({ values, errors, shakeSet, onChange, serverError }: StepProps & { serverError: string }) {
  const interesseLabel = interesseOptionen.flatMap(g => g.optionen).find(o => o.value === values.interesse)?.label ?? values.interesse
  const budgetLabel = budgetOptionen.find(o => o.value === values.budget)?.label ?? '—'

  return (
    <div className="tw-anf-stack">
      <StepHead title="Fast fertig!" text="Überprüfen Sie Ihre Angaben und senden Sie die Anfrage ab." />

      {/* Summary */}
      <div className="card card-paper tw-anf-summary">
        <p className="tw-anf-group-label">Ihre Angaben</p>
        <dl className="tw-anf-two tw-anf-summary-grid">
          {[
            { label: 'Name', value: `${values.vorname} ${values.nachname}` },
            { label: 'Firma', value: values.firma },
            { label: 'E-Mail', value: values.email },
            { label: 'Telefon', value: values.telefon },
            { label: 'Interesse', value: interesseLabel },
            { label: 'Budget', value: values.budget ? budgetLabel : '—' },
          ].map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value || '—'}</dd>
            </div>
          ))}
        </dl>
        {values.nachricht && (
          <div className="tw-anf-summary-text">
            <p className="tw-anf-summary-dt">Beschreibung</p>
            <p className="copy-sm">{values.nachricht.slice(0, 120)}{values.nachricht.length > 120 ? '…' : ''}</p>
          </div>
        )}
      </div>

      {/* Datenschutz */}
      <div className="tw-anf-field" data-shake={shakeSet.has('datenschutz')}>
        <div className="tw-anf-consent" data-err={!!errors.datenschutz}>
          <input
            id="datenschutz"
            type="checkbox"
            checked={values.datenschutz}
            onChange={onChange('datenschutz') as React.ChangeEventHandler<HTMLInputElement>}
          />
          <label htmlFor="datenschutz">
            Ich habe die{' '}
            <a href="/datenschutz" target="_blank" rel="noopener">
              Datenschutzerklärung
            </a>{' '}
            gelesen und stimme der Verarbeitung meiner Daten zu. *
          </label>
        </div>
        {errors.datenschutz && <p className="tw-anf-error" role="alert">{errors.datenschutz}</p>}
      </div>

      {serverError && (
        <p className="tw-anf-server" role="alert">
          {serverError}
        </p>
      )}
    </div>
  )
}

// ─── Success Screen ─────────────────────────────────────────────────────────────

function SuccessScreen({ vorname, onReset }: { vorname: string; onReset: () => void }) {
  return (
    <div className="tw-anf-success" role="status">
      {/* Animated checkmark */}
      <svg width="88" height="88" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <circle
          cx="40" cy="40" r="36"
          stroke="#079455" strokeWidth="3" fill="none"
          strokeDasharray="226" strokeDashoffset="226"
          className="tw-anf-draw-circle"
        />
        <polyline
          points="22,40 34,52 58,28"
          stroke="#079455" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray="55" strokeDashoffset="55"
          className="tw-anf-draw-check"
        />
      </svg>
      <h2 className="h-sub">
        Anfrage erhalten! 🎉
      </h2>
      <p className="copy">
        Wir melden uns in der Regel innerhalb von 24 Stunden bei Ihnen. Schauen Sie auch in Ihren Spam-Ordner.
      </p>
      <p className="tw-anf-success-thanks">
        Danke, {vorname}! Wir freuen uns auf das Gespräch.
      </p>
      <div className="tw-anf-success-actions">
        <Link href="/" className="btn btn-primary">
          Zur Startseite
        </Link>
        <button type="button" onClick={onReset} className="btn btn-ghost">
          Weitere Anfrage
        </button>
      </div>
    </div>
  )
}

// ─── Main Component ─────────────────────────────────────────────────────────────

export default function AnfrageForm() {
  const [step, setStep] = useState(1)
  const [animClass, setAnimClass] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [values, setValues] = useState<FormValues>(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [shakeSet, setShakeSet] = useState<Set<string>>(new Set())
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const onChange = (field: keyof FormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const val = (e.target as HTMLInputElement).type === 'checkbox'
      ? (e.target as HTMLInputElement).checked
      : e.target.value
    setValues(v => ({ ...v, [field]: val }))
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
  }

  const transition = (nextStep: number, forward: boolean) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setAnimClass(forward ? 'anim-exit-left' : 'anim-exit-right')
    setTimeout(() => {
      setStep(nextStep)
      setAnimClass(forward ? 'anim-enter-right' : 'anim-enter-left')
      setTimeout(() => {
        setAnimClass('')
        setIsTransitioning(false)
      }, 360)
    }, 300)
  }

  const goNext = () => {
    const errs = validateStep(step, values)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      setShakeSet(new Set(Object.keys(errs)))
      setTimeout(() => setShakeSet(new Set()), 500)
      return
    }
    setErrors({})
    transition(step + 1, true)
  }

  const goBack = () => transition(step - 1, false)

  const handleSubmit = async () => {
    const errs = validateStep(3, values)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      setShakeSet(new Set(Object.keys(errs)))
      setTimeout(() => setShakeSet(new Set()), 500)
      return
    }
    setSubmitting(true)
    setServerError('')
    try {
      const startHinweis = values.start ? `Gewünschter Start: ${values.start}\n\n` : ''
      const res = await fetch('/api/anfragen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vorname: values.vorname,
          nachname: values.nachname,
          firma: values.firma,
          email: values.email,
          telefon: values.telefon,
          budget: values.budget || undefined,
          dienstleistung: [values.interesse],
          nachricht: startHinweis + values.nachricht,
          datenschutz: values.datenschutz,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || 'Fehler beim Senden. Bitte versuchen Sie es erneut.')
      }
      setSubmitted(true)
    } catch (e) {
      setServerError(e instanceof Error ? e.message : 'Unbekannter Fehler.')
    } finally {
      setSubmitting(false)
    }
  }

  const reset = () => {
    setValues(empty)
    setStep(1)
    setSubmitted(false)
    setErrors({})
    setAnimClass('')
  }

  return (
    <div className="card tw-anf">
      <style>{`
        .tw-anf { padding: clamp(22px, 4vw, 48px); border-radius: 28px; box-shadow: 0 50px 100px -60px rgba(19, 50, 141, 0.55); }

        /* Progress */
        .tw-anf-steps { list-style: none; margin: 0 0 clamp(28px, 4vw, 40px); padding: 0 0 clamp(22px, 3vw, 30px); display: flex; align-items: center; border-bottom: 1px solid #E4E7F0; }
        .tw-anf-step { display: flex; align-items: center; gap: 12px; flex: 1 1 auto; min-width: 0; }
        .tw-anf-step:last-child { flex: 0 0 auto; }
        .tw-anf-step-dot {
          width: 40px; height: 40px; border-radius: 50%; flex-shrink: 0;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 15px; font-weight: 800; font-variant-numeric: tabular-nums;
          color: #7A8299; background: #ffffff; border: 1.5px solid #D5DAE8;
          transition: background 0.3s ease, border-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
        }
        .tw-anf-step-label { font-size: 15px; font-weight: 700; letter-spacing: -0.01em; color: #7A8299; white-space: nowrap; transition: color 0.3s ease; }
        .tw-anf-step-line { flex: 1; height: 3px; min-width: 16px; margin: 0 14px 0 2px; border-radius: 3px; background: #E4E7F0; position: relative; overflow: hidden; }
        .tw-anf-step-line::after { content: ''; position: absolute; inset: 0; border-radius: 3px; background: linear-gradient(90deg, #13328D, #3D6BFF); transform: scaleX(0); transform-origin: left; transition: transform 0.45s cubic-bezier(.2,.7,.2,1); }
        .tw-anf-step[data-state="done"] .tw-anf-step-line::after { transform: scaleX(1); }
        .tw-anf-step[data-state="done"] .tw-anf-step-dot { background: #13328D; border-color: #13328D; color: #ffffff; }
        .tw-anf-step[data-state="done"] .tw-anf-step-label { color: #2B3147; }
        .tw-anf-step[data-state="active"] .tw-anf-step-dot { background: linear-gradient(135deg, #2A52D8 0%, #13328D 100%); border-color: #13328D; color: #ffffff; box-shadow: 0 0 0 5px rgba(61, 107, 255, 0.18); }
        .tw-anf-step[data-state="active"] .tw-anf-step-label { color: #060A1C; }

        /* Step body */
        .tw-anf-body { min-height: 280px; }
        .tw-anf-stack { display: grid; gap: 20px; }
        .tw-anf-head .h-sub { margin-bottom: 6px; }
        .tw-anf-two { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .tw-anf-field { min-width: 0; }
        .tw-anf-field[data-shake="true"] { animation: tw-anf-shake 0.35s ease; }
        .tw-anf .field[aria-invalid="true"] { border-color: #D92D20; background: #FFFBFA; }
        .tw-anf .field[aria-invalid="true"]:focus { box-shadow: 0 0 0 4px rgba(217, 45, 32, 0.14); }
        .tw-anf select.field { cursor: pointer; }
        .tw-anf-error { margin: 6px 0 0; font-size: 13px; font-weight: 600; color: #B42318; }

        /* Option tiles */
        .tw-anf-groups { display: grid; gap: 16px; }
        .tw-anf-group-label { margin: 0 0 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #7A8299; }
        .tw-anf-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
        .tw-anf-tile {
          position: relative; display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 10px 14px;
          border-radius: 16px; border: 1px solid #D5DAE8; background: #ffffff; cursor: pointer;
          font-size: 14.5px; font-weight: 600; line-height: 1.3; letter-spacing: -0.005em; color: #2B3147;
          transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease, transform 0.25s cubic-bezier(.2,.7,.2,1);
        }
        .tw-anf-tile:hover { border-color: #13328D; transform: translateY(-2px); box-shadow: 0 14px 28px -18px rgba(19, 50, 141, 0.5); }
        .tw-anf-tile input { position: absolute; opacity: 0; width: 1px; height: 1px; margin: 0; pointer-events: none; }
        .tw-anf-tile-mark { width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; border: 1.5px solid #B4BCD3; color: transparent; background: #ffffff; transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
        .tw-anf-tile:has(input:checked) { border-color: #13328D; background: #EEF2FF; color: #13328D; box-shadow: 0 0 0 1px #13328D inset, 0 14px 28px -18px rgba(19, 50, 141, 0.5); }
        .tw-anf-tile:has(input:checked) .tw-anf-tile-mark { background: #13328D; border-color: #13328D; color: #ffffff; }
        .tw-anf-tile:has(input:focus-visible) { outline: 2px solid #3D6BFF; outline-offset: 3px; }
        [aria-invalid="true"] > .tw-anf-groups .tw-anf-tile:not(:has(input:checked)) { border-color: #F3B3AD; }

        /* Summary */
        .tw-anf-summary { padding: clamp(18px, 2.4vw, 26px); border-radius: 20px; }
        .tw-anf-summary-grid { margin: 0; gap: 14px 24px; }
        .tw-anf-summary-grid > div { min-width: 0; }
        .tw-anf-summary dt, .tw-anf-summary-dt { margin: 0 0 2px; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #7A8299; }
        .tw-anf-summary dd { margin: 0; font-size: 15px; font-weight: 600; color: #060A1C; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .tw-anf-summary-text { margin-top: 16px; padding-top: 16px; border-top: 1px solid #E4E7F0; }
        .tw-anf-summary-text .copy-sm { color: #3A4157; overflow-wrap: anywhere; }

        /* Consent */
        .tw-anf-consent { display: flex; align-items: flex-start; gap: 12px; padding: 14px 16px; border-radius: 16px; border: 1px solid #D5DAE8; background: #ffffff; transition: border-color 0.2s ease, background 0.2s ease; }
        .tw-anf-consent:has(input:checked) { border-color: #13328D; background: #EEF2FF; }
        .tw-anf-consent[data-err="true"] { border-color: #D92D20; background: #FFFBFA; }
        .tw-anf-consent input { width: 22px; height: 22px; margin: 1px 0 0; flex-shrink: 0; accent-color: #13328D; cursor: pointer; }
        .tw-anf-consent label { font-size: 14.5px; line-height: 1.6; color: #3A4157; cursor: pointer; }
        .tw-anf-consent a { color: #13328D; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
        .tw-anf-server { margin: 0; padding: 14px 16px; border-radius: 14px; font-size: 14px; line-height: 1.5; color: #B42318; background: #FEF3F2; border: 1px solid #FECDCA; }

        /* Actions */
        .tw-anf-actions { display: flex; gap: 12px; margin-top: clamp(24px, 3vw, 36px); }
        .tw-anf-actions .btn { min-height: 54px; }
        .tw-anf-actions .btn-primary { flex: 1; }
        .tw-anf .btn:disabled { cursor: not-allowed; transform: none; }
        .tw-anf .btn-primary:disabled[data-busy="true"] { opacity: 0.65; }
        .tw-anf-spin { animation: tw-anf-spin 1s linear infinite; }
        .tw-anf-foot { margin: 18px 0 0; text-align: center; font-size: 13px; line-height: 1.5; color: #7A8299; }

        /* Success */
        .tw-anf-success { display: flex; flex-direction: column; align-items: center; text-align: center; padding: clamp(12px, 3vw, 32px) 0 8px; animation: tw-anf-fade-up 0.4s ease; }
        .tw-anf-success svg { margin-bottom: 24px; }
        .tw-anf-success .h-sub { margin-bottom: 12px; }
        .tw-anf-success .copy { max-width: 420px; margin-bottom: 12px; }
        .tw-anf-success-thanks { margin: 0 0 28px; font-size: 16px; font-weight: 700; color: #13328D; }
        .tw-anf-success-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        .tw-anf-draw-circle { animation: tw-anf-draw 0.6s ease forwards; }
        .tw-anf-draw-check { animation: tw-anf-draw 0.4s ease 0.4s forwards; }

        @keyframes tw-anf-shake {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        @keyframes tw-anf-out-left { from { transform: translateX(0); opacity: 1; } to { transform: translateX(-32px); opacity: 0; } }
        @keyframes tw-anf-in-right { from { transform: translateX(32px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes tw-anf-out-right { from { transform: translateX(0); opacity: 1; } to { transform: translateX(32px); opacity: 0; } }
        @keyframes tw-anf-in-left { from { transform: translateX(-32px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes tw-anf-fade-up { from { transform: translateY(12px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes tw-anf-draw { to { stroke-dashoffset: 0; } }
        @keyframes tw-anf-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .tw-anf-body.anim-exit-left  { animation: tw-anf-out-left  0.3s ease forwards; }
        .tw-anf-body.anim-enter-right { animation: tw-anf-in-right 0.36s ease forwards; }
        .tw-anf-body.anim-exit-right { animation: tw-anf-out-right 0.3s ease forwards; }
        .tw-anf-body.anim-enter-left { animation: tw-anf-in-left   0.36s ease forwards; }

        @media (max-width: 860px) { .tw-anf-tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 640px) {
          .tw-anf-two { grid-template-columns: 1fr; }
          .tw-anf-step { gap: 8px; }
          .tw-anf-step-label { font-size: 13.5px; }
          .tw-anf-step:not([data-state="active"]) .tw-anf-step-label { display: none; }
          .tw-anf-step-line { margin: 0 8px 0 0; }
          .tw-anf-success-actions .btn { width: 100%; }
        }
        @media (max-width: 520px) {
          .tw-anf-tiles { grid-template-columns: 1fr; gap: 8px; }
          .tw-anf-tile { min-height: 50px; }
        }
      `}</style>

      <StepIndicator step={step} />

      <div
        className={`tw-anf-body ${animClass}`}
        style={{ minHeight: submitted ? 'auto' : undefined }}
      >
        {submitted ? (
          <SuccessScreen vorname={values.vorname} onReset={reset} />
        ) : step === 1 ? (
          <Step1 values={values} errors={errors} shakeSet={shakeSet} onChange={onChange} />
        ) : step === 2 ? (
          <Step2 values={values} errors={errors} shakeSet={shakeSet} onChange={onChange} />
        ) : (
          <Step3 values={values} errors={errors} shakeSet={shakeSet} onChange={onChange} serverError={serverError} />
        )}
      </div>

      {!submitted && (
        <div className="tw-anf-actions">
          {step > 1 && (
            <button
              type="button"
              onClick={goBack}
              disabled={isTransitioning}
              className="btn btn-ghost"
            >
              <ArrowLeft size={17} aria-hidden="true" />
              Zurück
            </button>
          )}
          {step < 3 ? (
            <button
              type="button"
              onClick={goNext}
              disabled={isTransitioning}
              className="btn btn-primary"
            >
              Weiter
              <ArrowRight size={17} className="arrow" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              data-busy={submitting}
              className="btn btn-primary"
            >
              {submitting ? (
                <>
                  <Loader2 size={17} className="tw-anf-spin" aria-hidden="true" />
                  Wird gesendet…
                </>
              ) : (
                <>
                  Anfrage absenden
                  <ArrowRight size={17} className="arrow" aria-hidden="true" />
                </>
              )}
            </button>
          )}
        </div>
      )}

      {!submitted && (
        <p className="tw-anf-foot">
          Schritt {step} von 3 · * Pflichtfelder · Ihre Daten werden vertraulich behandelt
        </p>
      )}
    </div>
  )
}
