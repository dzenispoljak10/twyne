import type { Metadata } from 'next'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import CtaSection from '@/components/public/CtaSection'

export const metadata: Metadata = {
  title: 'Datenschutzerklärung | Twyne',
  description: 'Datenschutzerklärung von Twyne gemäss Schweizer Datenschutzgesetz (DSG).',
}

export default function DatenschutzPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Rechtliches"
          title="Datenschutzerklärung"
          lead="Gemäss Schweizer Datenschutzgesetz (nDSG)"
          crumbs={[{ label: 'Startseite', href: '/' }, { label: 'Datenschutzerklärung' }]}
        />

        <section className="section-tight" style={{ background: '#fff' }}>
          <div className="shell shell-narrow prose-tw tw-legal">
            <style>{`
              .tw-legal > h2:first-of-type { margin-top: 0; }
              .tw-legal h2 { padding-bottom: 0.5em; border-bottom: 1px solid #E4E7F0; }
              .tw-legal-muted { font-size: 14px; color: #7A8299; }
            `}</style>
            <h2>1. Verantwortliche Stelle</h2>
            <p>
              Twyne<br />
              c/o Visiosign Poljak<br />
              Galliweg 3<br />
              4852 Rothrist<br />
              Schweiz<br />
              <a href="mailto:info@twyne.ch">info@twyne.ch</a>
            </p>

            <h2>2. Grundsätze der Datenverarbeitung</h2>
            <p>
              Wir verarbeiten Ihre personenbezogenen Daten nur, soweit dies zur Bereitstellung einer funktionsfähigen
              Website sowie unserer Inhalte und Leistungen erforderlich ist. Die Verarbeitung erfolgt nur mit Ihrer
              Einwilligung oder soweit gesetzlich erlaubt.
            </p>

            <h2>3. Kontaktformular</h2>
            <p>
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular
              inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall
              von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>

            <h2>4. Daten die wir erheben</h2>
            <ul>
              <li>Name und Kontaktdaten (bei Anfragen)</li>
              <li>E-Mail-Adresse (bei Newsletter/Kursanmeldung)</li>
              <li>IP-Adresse (technisch notwendig)</li>
              <li>Nutzungsdaten (Seitenaufrufe, anonymisiert)</li>
            </ul>

            <h2>5. Cookies</h2>
            <p>
              Unsere Website verwendet nur technisch notwendige Cookies. Wir setzen keine Tracking- oder
              Marketing-Cookies ein.
            </p>

            <h2>6. Hosting</h2>
            <p>
              Diese Website wird auf Servern von Vercel Inc. (USA) gehostet. Vercel ist nach dem EU-US Data
              Privacy Framework zertifiziert. Die Datenbank wird bei Neon Inc. in der EU (Frankfurt) betrieben.
            </p>

            <h2>7. Ihre Rechte</h2>
            <p>
              Sie haben jederzeit das Recht auf:
            </p>
            <ul>
              <li>Auskunft über Ihre gespeicherten Daten</li>
              <li>Berichtigung unrichtiger Daten</li>
              <li>Löschung Ihrer Daten</li>
              <li>Einschränkung der Verarbeitung</li>
            </ul>
            <p>
              Für Anfragen wenden Sie sich an:{' '}
              <a href="mailto:info@twyne.ch">info@twyne.ch</a>
            </p>

            <h2>8. Änderungen</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf anzupassen. Die aktuelle Version ist stets
              auf dieser Seite verfügbar.
            </p>
            <p className="tw-legal-muted">
              Stand: Januar 2025
            </p>
          </div>
        </section>
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
