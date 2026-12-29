import type { Metadata } from 'next'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import AnfrageForm from './AnfrageForm'

export const metadata: Metadata = {
  title: 'Projekt anfragen — Kostenlose Erstberatung',
  description: 'Starten Sie Ihr Projekt mit Twyne. Kostenlose Erstberatung für Schweizer KMU — Antwort innerhalb von 24 Stunden. Webseiten, SEO, Apps und KI-Beratung.',
  alternates: {
    canonical: 'https://twyne.ch/anfrage',
  },
}

export default function AnfragePage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          align="center"
          eyebrow="Projekt anfragen"
          title={<>Erzählen Sie uns <span className="serif text-gradient">von Ihrer Idee</span></>}
          lead="Wir antworten innerhalb von 24 Stunden mit einem ersten Feedback — kostenlos und unverbindlich."
          crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Projekt anfragen' }]}
        >
          {['24h Antwortzeit', 'Kostenlos & unverbindlich', 'Schweizer Qualität'].map((badge) => (
            <span key={badge} className="chip">
              {badge}
            </span>
          ))}
        </PageHero>

        {/* Form section */}
        <section className="section-paper tw-anfrage-section">
          <style>{`
            .tw-pagehero:has(+ .tw-anfrage-section) { padding-top: calc(68px + clamp(28px, 4vw, 56px)); padding-bottom: clamp(96px, 9vw, 128px); }
            .tw-pagehero:has(+ .tw-anfrage-section) .tw-crumbs { margin-bottom: 18px; }
            .tw-pagehero:has(+ .tw-anfrage-section) .h-page { font-size: clamp(34px, 4.6vw, 60px); margin-bottom: 16px !important; }
            .tw-pagehero:has(+ .tw-anfrage-section) .tw-pagehero-actions { margin-top: 22px; gap: 8px; }
            @media (max-width: 640px) {
              .tw-pagehero:has(+ .tw-anfrage-section) { padding-top: calc(68px + 16px); padding-bottom: 84px; }
              .tw-pagehero:has(+ .tw-anfrage-section) .eyebrow { margin-bottom: 14px !important; }
              .tw-pagehero:has(+ .tw-anfrage-section) .h-page { font-size: 32px; margin-bottom: 12px !important; }
              .tw-pagehero:has(+ .tw-anfrage-section) .lead { font-size: 15.5px; line-height: 1.55; }
              .tw-pagehero:has(+ .tw-anfrage-section) .tw-pagehero-actions { margin-top: 16px; gap: 6px; }
              .tw-pagehero:has(+ .tw-anfrage-section) .chip { padding: 5px 11px; font-size: 12px; }
            }
            .tw-anfrage-section { position: relative; z-index: 3; display: flow-root; padding: 0 0 clamp(64px, 8vw, 112px); }
            .tw-anfrage-section > .shell { margin-top: clamp(-88px, -6vw, -56px); position: relative; }
          `}</style>
          <div className="shell shell-narrow">
            <AnfrageForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
