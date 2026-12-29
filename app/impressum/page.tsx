import type { Metadata } from 'next'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import CtaSection from '@/components/public/CtaSection'
import { FIRMA } from '@/lib/firma-config'

export const metadata: Metadata = {
  title: 'Impressum | Twyne',
  description: 'Impressum der Twyne Digitalagentur Schweiz.',
}

export default function ImpressumPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Rechtliches"
          title="Impressum"
          lead="Angaben gemäss § 5 TMG / Art. 12 UWG"
          crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Impressum' }]}
        />

        <section className="section-tight" style={{ background: '#fff' }}>
          <div className="shell shell-narrow prose-tw tw-legal">
            <style>{`
              .tw-legal > h2:first-of-type { margin-top: 0; }
              .tw-legal h2 { padding-bottom: 0.5em; border-bottom: 1px solid #E4E7F0; }
              .tw-legal-muted { font-size: 14px; color: #7A8299; }
            `}</style>
            <h2>Unternehmensangaben</h2>
            <p>
              <strong>{FIRMA.name}</strong><br />
              <span className="tw-legal-muted">{FIRMA.zusatz}</span><br />
              {FIRMA.strasse}<br />
              {FIRMA.plz} {FIRMA.ort}<br />
              {FIRMA.land}
            </p>

            <h2>Handelsregister & UID</h2>
            <p>
              Handelsregisteramt des Kantons Aargau<br />
              <strong>HR-Nr.:</strong> {FIRMA.hr}<br />
              <strong>UID/MWST:</strong> {FIRMA.uid}
            </p>

            <h2>Kontakt</h2>
            <p>
              <strong>E-Mail:</strong>{' '}
              <a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a><br />
              <strong>Website:</strong>{' '}
              <a href={`https://${FIRMA.web}`}>{FIRMA.web}</a>
            </p>

            <h2>Haftungsausschluss</h2>

            <h3>Haftung für Inhalte</h3>
            <p>
              Die Inhalte unserer Seiten wurden mit grösster Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit
              und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
            </p>

            <h3>Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben.
              Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.
            </p>

            <h2>Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem Schweizer
              Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung ausserhalb
              der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </div>
        </section>
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
