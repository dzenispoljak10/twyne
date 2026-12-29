'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Check, CheckCircle } from 'lucide-react'
import { anfrageSchema, type AnfrageFormData } from '@/lib/validations'

const DIENSTLEISTUNGEN = [
  'Webseiten & Webdesign',
  'Webapplikationen',
  'Softwareentwicklung',
  'CMS-Lösungen',
  'KI-Beratung',
  'Digitale Transformation',
  'SEO & Suchmaschinenoptimierung',
]

const BUDGET_OPTIONS = [
  { value: 'unter_2k', label: "Unter CHF 2'000" },
  { value: '2k_5k', label: "CHF 2'000 – 5'000" },
  { value: '5k_15k', label: "CHF 5'000 – 15'000" },
  { value: '15k_50k', label: "CHF 15'000 – 50'000" },
  { value: 'ueber_50k', label: "Über CHF 50'000" },
  { value: 'offen', label: 'Offen / noch unklar' },
]

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<AnfrageFormData>({
    resolver: zodResolver(anfrageSchema),
    defaultValues: { dienstleistung: [] },
  })

  const selectedServices = watch('dienstleistung') || []

  function toggleService(service: string) {
    const current = selectedServices
    if (current.includes(service)) {
      setValue('dienstleistung', current.filter((s) => s !== service), { shouldValidate: true })
    } else {
      setValue('dienstleistung', [...current, service], { shouldValidate: true })
    }
  }

  async function onSubmit(data: AnfrageFormData) {
    setServerError('')
    try {
      const res = await fetch('/api/anfragen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || 'Fehler beim Senden')
      }
      setSubmitted(true)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.'
      setServerError(message)
    }
  }

  const styles = (
    <style>{`
      .tw-cform { display: grid; gap: 20px; }
      .tw-cform-row { display: grid; gap: 20px; grid-template-columns: 1fr; }
      @media (min-width: 720px) { .tw-cform-row { grid-template-columns: 1fr 1fr; } }
      .tw-cform .field[aria-invalid="true"] { border-color: #D92D20; background: #FFFBFA; }
      .tw-cform-err { margin: 6px 0 0; font-size: 13px; font-weight: 600; color: #B42318; }
      .tw-cform-options { display: grid; gap: 10px; grid-template-columns: 1fr; }
      @media (min-width: 640px) { .tw-cform-options { grid-template-columns: 1fr 1fr; } }
      .tw-cform-option {
        display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 10px 16px; border-radius: 14px;
        border: 1px solid #D5DAE8; background: #ffffff; font: inherit; font-size: 15px; font-weight: 600; color: #2B3147;
        text-align: left; cursor: pointer; transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
      }
      .tw-cform-option:hover { border-color: #13328D; }
      .tw-cform-option[aria-pressed="true"] { border-color: #13328D; background: #EEF2FF; color: #13328D; box-shadow: 0 0 0 1px #13328D inset; }
      .tw-cform-box { width: 22px; height: 22px; border-radius: 7px; border: 1.5px solid #B4BCD3; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; color: #ffffff; transition: background 0.2s ease, border-color 0.2s ease; }
      .tw-cform-option[aria-pressed="true"] .tw-cform-box { background: #13328D; border-color: #13328D; }
      .tw-cform-consent { display: flex; align-items: flex-start; gap: 12px; }
      .tw-cform-consent input { width: 22px; height: 22px; margin: 1px 0 0; flex-shrink: 0; accent-color: #13328D; cursor: pointer; }
      .tw-cform-consent label { font-size: 14.5px; line-height: 1.6; color: #4A5165; cursor: pointer; }
      .tw-cform-consent a { color: #13328D; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
      .tw-cform-server { padding: 14px 16px; border-radius: 14px; font-size: 14px; line-height: 1.5; color: #B42318; background: #FEF3F2; border: 1px solid #FECDCA; }
      .tw-cform .btn[type="submit"] { width: 100%; }
      .tw-cform .btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
      .tw-cform-done { display: flex; flex-direction: column; align-items: center; text-align: center; padding: clamp(40px, 6vw, 72px) 0; }
      .tw-cform-done-icon { width: 72px; height: 72px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #079455; background: #ECFDF3; border: 1px solid #ABEFC6; margin-bottom: 24px; }
    `}</style>
  )

  if (submitted) {
    return (
      <div className="tw-cform-done" role="status">
        {styles}
        <span className="tw-cform-done-icon" aria-hidden="true">
          <CheckCircle size={34} />
        </span>
        <h3 className="h-sub" style={{ marginBottom: '12px' }}>Vielen Dank!</h3>
        <p className="copy" style={{ maxWidth: '460px' }}>
          Ihre Anfrage wurde erfolgreich übermittelt. Wir melden uns in der Regel innerhalb von 1–2 Werktagen bei Ihnen.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="tw-cform">
      {styles}
      {/* Name row */}
      <div className="tw-cform-row">
        <div>
          <label htmlFor="vorname" className="field-label">Vorname *</label>
          <input id="vorname" className="field" placeholder="Max" aria-invalid={!!errors.vorname} {...register('vorname')} />
          {errors.vorname?.message && <p className="tw-cform-err">{errors.vorname.message}</p>}
        </div>
        <div>
          <label htmlFor="nachname" className="field-label">Nachname *</label>
          <input id="nachname" className="field" placeholder="Mustermann" aria-invalid={!!errors.nachname} {...register('nachname')} />
          {errors.nachname?.message && <p className="tw-cform-err">{errors.nachname.message}</p>}
        </div>
      </div>

      {/* Firma */}
      <div>
        <label htmlFor="firma" className="field-label">Firma *</label>
        <input id="firma" className="field" placeholder="Musterfirma AG" aria-invalid={!!errors.firma} {...register('firma')} />
        {errors.firma?.message && <p className="tw-cform-err">{errors.firma.message}</p>}
      </div>

      {/* Email + Telefon */}
      <div className="tw-cform-row">
        <div>
          <label htmlFor="email" className="field-label">E-Mail *</label>
          <input id="email" type="email" className="field" placeholder="max@firma.ch" aria-invalid={!!errors.email} {...register('email')} />
          {errors.email?.message && <p className="tw-cform-err">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="telefon" className="field-label">Telefon *</label>
          <input id="telefon" type="tel" className="field" placeholder="+41 79 123 45 67" aria-invalid={!!errors.telefon} {...register('telefon')} />
          {errors.telefon?.message && <p className="tw-cform-err">{errors.telefon.message}</p>}
        </div>
      </div>

      {/* Website */}
      <div>
        <label htmlFor="website" className="field-label">Website (optional)</label>
        <input id="website" className="field" placeholder="https://www.firma.ch" {...register('website')} />
      </div>

      {/* Dienstleistungen */}
      <div role="group" aria-labelledby="dienstleistung-label">
        <p id="dienstleistung-label" className="field-label">
          Gewünschte Dienstleistung *
        </p>
        <div className="tw-cform-options">
          {DIENSTLEISTUNGEN.map((service) => {
            const isSelected = selectedServices.includes(service)
            return (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                className="tw-cform-option"
                aria-pressed={isSelected}
              >
                <span className="tw-cform-box" aria-hidden="true">
                  {isSelected && <Check size={14} strokeWidth={3} />}
                </span>
                {service}
              </button>
            )
          })}
        </div>
        {errors.dienstleistung && (
          <p className="tw-cform-err">{errors.dienstleistung.message}</p>
        )}
      </div>

      {/* Budget */}
      <div>
        <label htmlFor="budget" className="field-label">
          Budget
        </label>
        <select id="budget" className="field" {...register('budget')}>
          <option value="">Budget wählen (optional)</option>
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Nachricht */}
      <div>
        <label htmlFor="nachricht" className="field-label">
          Ihre Nachricht *
        </label>
        <textarea
          id="nachricht"
          rows={5}
          placeholder="Beschreiben Sie kurz Ihr Projekt, Ihre Ziele und Ihre Anforderungen..."
          className="field"
          aria-invalid={!!errors.nachricht}
          {...register('nachricht')}
        />
        {errors.nachricht && (
          <p className="tw-cform-err">{errors.nachricht.message}</p>
        )}
      </div>

      {/* Datenschutz */}
      <div>
        <div className="tw-cform-consent">
          <input type="checkbox" id="datenschutz" {...register('datenschutz')} />
          <label htmlFor="datenschutz">
            Ich habe die{' '}
            <a href="/datenschutz">
              Datenschutzerklärung
            </a>{' '}
            gelesen und akzeptiert. *
          </label>
        </div>
        {errors.datenschutz && (
          <p className="tw-cform-err">{errors.datenschutz.message}</p>
        )}
      </div>

      {/* Server error */}
      {serverError && (
        <div className="tw-cform-server" role="alert">
          {serverError}
        </div>
      )}

      {/* Submit */}
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Anfrage senden…' : (
          <>Anfrage senden <ArrowRight size={17} className="arrow" aria-hidden="true" /></>
        )}
      </button>
    </form>
  )
}
