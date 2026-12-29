'use client'
import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle, ArrowRight, Loader2 } from 'lucide-react'

const schema = z.object({
  firma: z.string().min(2, 'Bitte Firma eingeben'),
  ansprechperson: z.string().min(2, 'Bitte Namen eingeben'),
  email: z.string().email('Ungültige E-Mail-Adresse'),
  telefon: z.string().optional(),
  nachricht: z.string().optional(),
})

type FormData = z.infer<typeof schema>

interface Props {
  quelle: 'PRODUKT_DEMO' | 'DIENSTLEISTUNG' | 'KONTAKTFORMULAR'
  produkt?: 'CLUB' | 'TABLE' | 'DESK' | 'FLOW'
  dienstleistung?: 'WEBSEITEN' | 'WEBAPPLIKATIONEN' | 'SOFTWARE' | 'CMS' | 'KI_BERATUNG' | 'DIGITALE_TRANSFORMATION' | 'SEO'
  titel?: string
}

const formCss = `
  .tw-demoform { width: 100%; display: grid; gap: 18px; }
  .tw-demoform-row { display: grid; gap: 18px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); }
  .tw-demoform-error { font-size: 13px; font-weight: 600; color: #C62828; margin: 6px 0 0; }
  .tw-demoform .field[aria-invalid="true"] { border-color: #C62828; }
  .tw-demoform textarea.field { min-height: 110px; }
  .tw-demoform-submit { width: 100%; margin-top: 4px; }
  .tw-demoform-submit:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
  .tw-demoform-done { text-align: center; padding: clamp(32px, 5vw, 56px) clamp(16px, 3vw, 32px); }
  .tw-demoform-done-icon { width: 72px; height: 72px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #13328D; background: linear-gradient(135deg, #EEF2FF 0%, #DCE5FF 100%); margin-bottom: 20px; }
`

export default function DemoAnfrageForm({ quelle, produkt, dienstleistung, titel }: Props) {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState(false)
  const uid = useId()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setServerError(false)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, quelle, produkt, dienstleistung }),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setServerError(true)
      }
    } catch {
      setServerError(true)
    }
  }

  if (submitted) {
    return (
      <div className="tw-demoform-done" role="status">
        <style>{formCss}</style>
        <span className="tw-demoform-done-icon" aria-hidden="true">
          <CheckCircle size={34} />
        </span>
        <h3 className="h-sub" style={{ marginBottom: '12px' }}>
          Anfrage erhalten!
        </h3>
        <p className="copy" style={{ maxWidth: '380px', margin: '0 auto' }}>
          Wir melden uns innerhalb von 24h bei Ihnen. Schauen Sie auch in Ihren Spam-Ordner.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="tw-demoform">
      <style>{formCss}</style>
      {titel && (
        <h3 className="h-card" style={{ fontSize: '22px', marginBottom: '6px' }}>
          {titel}
        </h3>
      )}

      <div className="tw-demoform-row">
        <div>
          <label className="field-label" htmlFor={`${uid}-firma`}>Firma *</label>
          <input
            {...register('firma')}
            id={`${uid}-firma`}
            className="field"
            placeholder="Muster AG"
            autoComplete="organization"
            aria-invalid={errors.firma ? 'true' : undefined}
          />
          {errors.firma && <p className="tw-demoform-error" role="alert">{errors.firma.message}</p>}
        </div>
        <div>
          <label className="field-label" htmlFor={`${uid}-name`}>Ihr Name *</label>
          <input
            {...register('ansprechperson')}
            id={`${uid}-name`}
            className="field"
            placeholder="Max Muster"
            autoComplete="name"
            aria-invalid={errors.ansprechperson ? 'true' : undefined}
          />
          {errors.ansprechperson && <p className="tw-demoform-error" role="alert">{errors.ansprechperson.message}</p>}
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor={`${uid}-email`}>E-Mail *</label>
        <input
          {...register('email')}
          id={`${uid}-email`}
          type="email"
          className="field"
          placeholder="max@muster.ch"
          autoComplete="email"
          aria-invalid={errors.email ? 'true' : undefined}
        />
        {errors.email && <p className="tw-demoform-error" role="alert">{errors.email.message}</p>}
      </div>

      <div>
        <label className="field-label" htmlFor={`${uid}-telefon`}>Telefon</label>
        <input
          {...register('telefon')}
          id={`${uid}-telefon`}
          type="tel"
          className="field"
          placeholder="+41 79 123 45 67"
          autoComplete="tel"
        />
      </div>

      <div>
        <label className="field-label" htmlFor={`${uid}-nachricht`}>Nachricht (optional)</label>
        <textarea
          {...register('nachricht')}
          id={`${uid}-nachricht`}
          rows={3}
          className="field"
          placeholder="Was möchten Sie umsetzen?"
        />
      </div>

      {serverError && (
        <p className="tw-demoform-error" role="alert" style={{ fontSize: '14px', margin: 0 }}>
          Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an info@twyne.ch.
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn btn-primary tw-demoform-submit">
        {isSubmitting ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
            Wird gesendet...
          </>
        ) : (
          <>
            Anfrage senden <ArrowRight size={17} className="arrow" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  )
}
