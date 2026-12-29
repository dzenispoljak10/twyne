import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CtaSection() {
  return (
    <section style={{ background: '#fff', padding: '0 clamp(12px, 2vw, 24px) clamp(12px, 2vw, 24px)' }}>
      <style>{`
        .tw-cta { border-radius: clamp(24px, 3vw, 40px); padding: clamp(64px, 9vw, 136px) 0; text-align: center; background: linear-gradient(135deg, #0B1230 0%, #13328D 55%, #2A52D8 120%); }
        .tw-cta-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; }
        @media (max-width: 640px) { .tw-cta-actions .btn { width: 100%; } }
      `}</style>
      <div className="dark-surface on-dark tw-cta">
        <div className="fx fx-aurora" />
        <div className="fx fx-grid" />
        <div className="fx fx-grain" />

        <div className="shell shell-narrow">
          <span className="chip animate-on-scroll" style={{ marginBottom: '28px' }}>Jetzt starten</span>

          <h2 className="h-display animate-on-scroll" data-delay="1" style={{ fontSize: 'clamp(40px, 6.4vw, 88px)', marginBottom: '24px' }}>
            Bereit für Ihr <span className="serif text-gradient">nächstes</span> Projekt?
          </h2>

          <p className="lead animate-on-scroll" data-delay="2" style={{ marginBottom: '40px' }}>
            Kostenloses Erstgespräch — unverbindlich und in der Regel innerhalb von 24h.
          </p>

          <div className="tw-cta-actions animate-on-scroll" data-delay="3">
            <Link href="/anfrage" className="btn btn-light">
              Projekt anfragen <ArrowRight size={17} className="arrow" />
            </Link>
            <Link href="/projekte" className="btn btn-ghost-dark">
              Projekte ansehen
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
