import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import { Mail, Clock, MapPin, ArrowRight } from 'lucide-react'
import { FIRMA } from '@/lib/firma-config'
import KontaktForm from './KontaktForm'

export const metadata: Metadata = {
  title: 'Kontakt — Twyne Digitalagentur',
  description: 'So erreichen Sie Twyne. Adresse, E-Mail und Erreichbarkeit der Digitalagentur für Schweizer KMU.',
  alternates: {
    canonical: 'https://twyne.ch/kontakt',
  },
}

export default function KontaktPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Kontakt"
          title={<>So erreichen <span className="serif text-gradient">Sie uns</span></>}
          lead="Wir sind eine Digitalagentur mit Sitz in Rothrist — und arbeiten für Unternehmen in der ganzen Schweiz."
          crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Kontakt' }]}
        />

        <section className="section-tight section-paper tw-kontakt">
          <style>{`
            .tw-kontakt-info { display: grid; gap: 14px; }
            .tw-kontakt-item { display: flex; align-items: flex-start; gap: 18px; padding: 22px; }
            .tw-kontakt-item h2 { font-size: 18px; margin-bottom: 6px; }
            .tw-kontakt-item .copy-sm { color: #4A5165; }
            .tw-kontakt-link { display: inline-flex; align-items: center; min-height: 28px; font-size: 16px; font-weight: 700; color: #13328D; text-decoration: none; overflow-wrap: anywhere; }
            .tw-kontakt-link:hover { text-decoration: underline; text-underline-offset: 3px; }
            .tw-kontakt-note { font-size: 13.5px; color: #7A8299; margin: 4px 0 0; line-height: 1.5; }
            .tw-kontakt-formcard { padding: clamp(24px, 3.4vw, 48px); border-radius: 28px; box-shadow: 0 40px 80px -50px rgba(19, 50, 141, 0.45); }
            .tw-kontakt-formcard .copy a { color: #13328D; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
            .tw-kontakt-banner {
              margin-top: clamp(32px, 4vw, 56px); border-radius: clamp(24px, 3vw, 36px); padding: clamp(28px, 4.5vw, 64px);
              background: linear-gradient(135deg, #0B1230 0%, #13328D 55%, #2A52D8 120%);
              display: grid; gap: 28px; grid-template-columns: 1fr; align-items: center;
            }
            @media (min-width: 900px) { .tw-kontakt-banner { grid-template-columns: minmax(0, 1fr) auto; } }
            @media (max-width: 640px) { .tw-kontakt-banner .btn { width: 100%; } }
          `}</style>

          <div className="shell">
            <div className="split">
              {/* Contact details */}
              <div className="tw-kontakt-info">
                {/* Adresse */}
                <div className="card tw-kontakt-item animate-on-scroll">
                  <span className="icon-tile" aria-hidden="true"><MapPin size={22} /></span>
                  <div>
                    <h2 className="h-card">Adresse</h2>
                    <p className="copy-sm">
                      {FIRMA.name}<br />
                      {FIRMA.strasse}<br />
                      {FIRMA.plz} {FIRMA.ort}<br />
                      {FIRMA.land}
                    </p>
                  </div>
                </div>

                {/* E-Mail */}
                <div className="card tw-kontakt-item animate-on-scroll" data-delay="1">
                  <span className="icon-tile" aria-hidden="true"><Mail size={22} /></span>
                  <div>
                    <h2 className="h-card">E-Mail</h2>
                    <a href={`mailto:${FIRMA.email}`} className="tw-kontakt-link">
                      {FIRMA.email}
                    </a>
                    <p className="tw-kontakt-note">
                      Antwort in der Regel innerhalb von 24h.
                    </p>
                  </div>
                </div>

                {/* Erreichbarkeit */}
                <div className="card tw-kontakt-item animate-on-scroll" data-delay="2">
                  <span className="icon-tile" aria-hidden="true"><Clock size={22} /></span>
                  <div>
                    <h2 className="h-card">Erreichbarkeit</h2>
                    <p className="copy-sm">
                      Montag – Freitag<br />
                      08:00 – 18:00 Uhr
                    </p>
                    <p className="tw-kontakt-note">Schweizer Zeit (CET/CEST)</p>
                  </div>
                </div>

                {/* Instagram */}
                <div className="card tw-kontakt-item animate-on-scroll" data-delay="3">
                  <span className="icon-tile" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                  </span>
                  <div>
                    <h2 className="h-card">Instagram</h2>
                    <a
                      href="https://www.instagram.com/twyne.ch"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tw-kontakt-link"
                    >
                      @twyne.ch
                    </a>
                    <p className="tw-kontakt-note">
                      News, Projekte & Einblicke.
                    </p>
                  </div>
                </div>
              </div>

              {/* Simple contact form */}
              <div className="card tw-kontakt-formcard animate-on-scroll" data-delay="1">
                <h2 className="h-sub" style={{ marginBottom: '12px' }}>
                  Schreiben Sie uns
                </h2>
                <p className="copy" style={{ marginBottom: '28px' }}>
                  Für allgemeine Anfragen und Fragen — für Projektanfragen nutzen Sie bitte unser{' '}
                  <Link href="/anfrage">
                    Anfrageformular
                  </Link>.
                </p>
                <KontaktForm />
              </div>
            </div>

            {/* CTA banner */}
            <div className="dark-surface on-dark tw-kontakt-banner animate-on-scroll">
              <div className="fx fx-grid" />
              <div className="fx fx-grain" />
              <div>
                <span className="eyebrow" style={{ marginBottom: '16px' }}>
                  Projekt starten
                </span>
                <h2 className="h-section" style={{ fontSize: 'clamp(28px, 3.6vw, 46px)', marginBottom: '12px' }}>
                  Bereit für Ihr nächstes Projekt?
                </h2>
                <p className="lead">
                  Kostenlose Erstberatung — unverbindlich, Antwort innerhalb von 24h.
                </p>
              </div>
              <div>
                <Link href="/anfrage" className="btn btn-light">
                  Jetzt anfragen
                  <ArrowRight size={17} className="arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
