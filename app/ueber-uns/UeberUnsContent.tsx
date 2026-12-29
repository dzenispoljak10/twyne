import Image from 'next/image'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import CtaSection from '@/components/public/CtaSection'

const werte = [
  {
    titel: 'Präzision',
    text: 'Effizienz ohne Kompromisse. Jede Lösung ist zielgerichtet und auf den Punkt gebaut.',
  },
  {
    titel: 'Partnerschaft',
    text: 'Ich denke langfristig und handle als echter Partner, nicht als reiner Dienstleister.',
  },
  {
    titel: 'Resultate',
    text: 'Messbare Ergebnisse, die zählen. Keine leeren Versprechen, sondern nachweisbare Fakten.',
  },
]

export default function UeberUnsContent() {
  return (
    <>
      <Navbar />
      <main>
        <style>{`
          .tw-about-founder { display: grid; grid-template-columns: 1fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
          @media (min-width: 900px) { .tw-about-founder { grid-template-columns: 360px 1fr; } .tw-about-portrait { position: sticky; top: 110px; } }
          .tw-about-portrait { position: relative; width: 100%; max-width: 360px; padding: 0 20px 20px 0; }
          .tw-about-portrait::before { content: ''; position: absolute; inset: 20px 0 0 20px; border-radius: 28px; background: linear-gradient(135deg, #2A52D8 0%, #13328D 55%, #0B1230 100%); }
          .tw-about-photo { position: relative; width: 100%; max-width: 320px; aspect-ratio: 1 / 1; border-radius: 24px; overflow: hidden; box-shadow: 0 40px 80px -40px rgba(19,50,141,0.55); }
          .tw-about-bio { display: flex; flex-direction: column; gap: 18px; max-width: 680px; }
          .tw-about-bio .copy { font-size: 17px; line-height: 1.75; }

          .tw-about-values { display: grid; gap: 16px; grid-template-columns: 1fr; }
          @media (min-width: 860px) { .tw-about-values { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
          .tw-about-value { display: flex; flex-direction: column; height: 100%; }
          .tw-about-value-no { font-family: var(--font-serif); font-style: italic; font-size: clamp(44px, 5vw, 64px); line-height: 0.9; color: #C9D3F2; margin-bottom: clamp(28px, 4vw, 56px); transition: color 0.4s ease; }
          .tw-about-value:hover .tw-about-value-no { color: #13328D; }
          .tw-about-value:hover { transform: translateY(-5px); border-color: rgba(19,50,141,0.28); box-shadow: 0 30px 60px -30px rgba(19,50,141,0.35); }
        `}</style>

        <PageHero
          eyebrow="Das Team hinter Twyne"
          title={
            <>
              Persönlich. Präzise. <span className="serif text-gradient">Digital.</span>
            </>
          }
          lead="Twyne ist eine Schweizer Digitalagentur mit dem Fokus auf das Wesentliche: Lösungen, die wirklich funktionieren."
        />

        {/* Gründer */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div className="tw-about-founder">
              <div className="tw-about-portrait animate-on-scroll">
                <div className="tw-about-photo">
                  <Image
                    src="/images/dzenis.jpg"
                    alt="Dzenis Poljak — Gründer & Geschäftsführer, Twyne"
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="320px"
                    priority
                    unoptimized
                  />
                </div>
              </div>

              <div>
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>
                  Gründer & Geschäftsführer
                </span>
                <h2 className="h-section animate-on-scroll" data-delay="1" style={{ marginBottom: '28px' }}>
                  Dzenis <span className="serif text-navy">Poljak</span>
                </h2>
                <div className="tw-about-bio animate-on-scroll" data-delay="2">
                  <p className="lead">
                    Ich bin Dzenis Poljak, Gründer und Geschäftsführer von Twyne. Mit über 10 Jahren Erfahrung in der IT-Branche, von der Softwareentwicklung bis zur strategischen Beratung, begleite ich Unternehmen auf dem Weg zur digitalen Exzellenz.
                  </p>
                  <p className="copy">
                    Meine Überzeugung: Digitale Lösungen müssen nicht kompliziert sein. Sie müssen funktionieren, messbare Resultate liefern und zum Unternehmen passen. Nicht umgekehrt.
                  </p>
                  <p className="copy">
                    Mit Twyne habe ich eine Agentur aufgebaut die genau das liefert: präzise, persönlich und ohne Overhead.
                  </p>
                </div>

                <div className="animate-on-scroll" data-delay="3" style={{ marginTop: '36px' }}>
                  <a
                    href="https://www.linkedin.com/company/twynech/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Werte */}
        <section className="section section-paper">
          <div className="shell">
            <div style={{ maxWidth: '820px', marginBottom: 'clamp(40px, 5vw, 72px)' }}>
              <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>
                Unsere Werte
              </span>
              <h2 className="h-section animate-on-scroll" data-delay="1">
                Wofür wir <span className="serif text-navy">stehen</span>
              </h2>
            </div>
            <div className="tw-about-values">
              {werte.map((w, i) => (
                <div key={w.titel} className="animate-on-scroll" data-delay={String(i + 1)}>
                  <div className="card tw-about-value">
                    <div className="tw-about-value-no" aria-hidden="true">
                      0{i + 1}
                    </div>
                    <h3 className="h-sub" style={{ marginBottom: '12px' }}>
                      {w.titel}
                    </h3>
                    <p className="copy">{w.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
