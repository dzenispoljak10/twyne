import Link from 'next/link'
import { ArrowRight, Code2, Brain, LineChart, Route } from 'lucide-react'

const features = [
  {
    id: 1,
    icon: Code2,
    tag: 'Webentwicklung',
    h3: 'Websites & Webapplikationen die begeistern',
    text: 'Eine professionelle Website ist heute mehr als eine digitale Visitenkarte — sie ist Ihr wichtigster Verkäufer. Twyne entwickelt Websites und Webapplikationen die schnell laden, auf allen Geräten perfekt aussehen und bei Google gefunden werden. Wir kombinieren durchdachtes Design mit technischer Exzellenz — damit Besucher zu Kunden werden.',
    checks: ['Mobile-First Design — perfekt auf Smartphone, Tablet & Desktop', 'Blitzschnell — Lighthouse Score über 90, Core Web Vitals bestanden', 'SEO-optimiert von Anfang an — nicht als Nachgedanke'],
    link: '/leistungen/webseiten',
    linkText: 'Mehr über Webentwicklung',
  },
  {
    id: 2,
    icon: Brain,
    tag: 'KI-Beratung',
    h3: 'KI-Integration die wirklich funktioniert',
    text: 'Künstliche Intelligenz ist kein Zukunftsthema mehr — sie ist heute einsetzbar und bringt konkreten Nutzen für Schweizer KMU. Twyne hilft Ihnen dabei, KI pragmatisch in Ihre bestehenden Prozesse zu integrieren. Kein Marketing-Hype, keine leeren Versprechen — sondern messbare Zeitersparnis und neue Möglichkeiten.',
    checks: ['ChatGPT & Claude Integration in bestehende Systeme', 'Automatisierung repetitiver Prozesse', 'DSGVO-konform — auf Wunsch mit lokalen KI-Modellen'],
    link: '/leistungen/ki-beratung',
    linkText: 'Mehr über KI-Beratung',
  },
  {
    id: 3,
    icon: LineChart,
    tag: 'SEO',
    h3: 'SEO der Sie auf Google Seite 1 bringt',
    text: '91% aller Schweizer suchen Dienstleistungen zuerst bei Google. Wer auf Seite 1 steht gewinnt — wer auf Seite 2 steht wird kaum gefunden. Twyne entwickelt nachhaltige SEO-Strategien für Schweizer KMU: technisch einwandfrei, inhaltlich überzeugend, lokal relevant. Keine kurzfristigen Tricks — Sichtbarkeit die bleibt.',
    checks: ['Technisches SEO & Core Web Vitals Optimierung', 'Keyword-Strategie speziell für den Schweizer Markt', 'Monatliche Reports — transparent & verständlich'],
    link: '/leistungen/seo',
    linkText: 'Mehr über SEO',
  },
  {
    id: 4,
    icon: Route,
    tag: 'Digitale Transformation',
    h3: 'Digitale Transformation die Ihr Team mitnimmt',
    text: 'Digitalisierung scheitert selten an der Technologie — sie scheitert an der Umsetzung. Twyne begleitet Schweizer KMU von der Strategie bis zum produktiven Einsatz. Pragmatisch, schrittweise, ohne Disruption des laufenden Betriebs. Wir nehmen Ihr Team mit und sorgen dafür dass die Investition Früchte trägt.',
    checks: ['Ist-Analyse & massgeschneiderte Roadmap', 'Schrittweise Implementierung ohne Betriebsunterbrechung', 'Schulung & Change Management inklusive'],
    link: '/leistungen/digitale-transformation',
    linkText: 'Mehr über Transformation',
  },
]

export default function FeatureRows() {
  return (
    <section className="section" style={{ background: '#fff' }}>
      <style>{`
        .tw-feature { display: grid; gap: clamp(24px, 4vw, 56px); grid-template-columns: 1fr; padding: clamp(28px, 4vw, 56px) 0; border-top: 1px solid #E4E7F0; }
        .tw-feature:last-child { border-bottom: 1px solid #E4E7F0; }
        @media (min-width: 1024px) { .tw-feature { grid-template-columns: 88px 5fr 6fr; align-items: start; } }
        .tw-feature-no { font-family: var(--font-serif); font-style: italic; font-size: clamp(44px, 5vw, 68px); line-height: 0.9; color: #C9D3F2; transition: color 0.4s ease; }
        .tw-feature:hover .tw-feature-no { color: #13328D; }
        .tw-feature-head { display: flex; flex-direction: column; gap: 18px; }
      `}</style>

      <div className="shell">
        <div style={{ maxWidth: '820px', marginBottom: 'clamp(40px, 5vw, 72px)' }}>
          <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Was wir leisten</span>
          <h2 className="h-section animate-on-scroll" data-delay="1">
            Vier Kernkompetenzen. <span className="serif text-navy">Messbarer</span> Erfolg.
          </h2>
        </div>

        <div>
          {features.map((f) => {
            const Icon = f.icon
            return (
              <article key={f.id} className="tw-feature animate-on-scroll">
                <div className="tw-feature-no" aria-hidden="true">0{f.id}</div>
                <div className="tw-feature-head">
                  <span className="chip" style={{ alignSelf: 'flex-start' }}>
                    <Icon size={14} /> {f.tag}
                  </span>
                  <h3 className="h-sub">{f.h3}</h3>
                  <Link href={f.link} className="link-arrow" style={{ marginTop: '4px' }}>
                    {f.linkText} <ArrowRight size={16} className="arrow" />
                  </Link>
                </div>
                <div>
                  <p className="copy" style={{ marginBottom: '24px' }}>{f.text}</p>
                  <ul className="check-list">
                    {f.checks.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
