import type { Metadata } from 'next'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import KursInteresseForm from '@/components/public/KursInteresseForm'
import { Search, MapPin, Globe, BookOpen, Trophy, Play, Clock, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Twyne Academy — SEO & Digital Kurse Schweiz',
  description: 'Online-Kurse für Schweizer Unternehmen. SEO Grundlagen, Lokales SEO, Website erstellen. Bald verfügbar — jetzt vormerken lassen.',
}

const kurse = [
  {
    title: 'SEO Grundlagen für KMU',
    icon: Search,
    iconColor: '#13328D',
    gradient: 'linear-gradient(135deg, #E0E7F5 0%, #DDD6FE 100%)',
    badge: 'Anfänger',
    badgeStyle: { background: '#DCFCE7', color: '#166534' },
    description: 'Lernen Sie, wie Sie Ihre Website bei Google auf Seite 1 bringen — ohne technisches Vorwissen. Praxisnah, auf die Schweiz zugeschnitten.',
    module: ['Keyword-Recherche', 'On-Page Optimierung', 'Google Business Profile', 'Lokales SEO Schweiz'],
    dauer: 'ca. 4 Stunden',
    format: 'Video + Quiz + Zertifikat',
    preis: 'Ab CHF 149',
  },
  {
    title: 'Lokales SEO Schweiz',
    icon: MapPin,
    iconColor: '#1D4ED8',
    gradient: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
    badge: 'Fortgeschritten',
    badgeStyle: { background: '#FEF9C3', color: '#854D0E' },
    description: 'Werden Sie in Ihrer Region auf Google gefunden. Für Restaurants, KMU und lokale Dienstleister die mehr Laufkundschaft wollen.',
    module: ['Google Maps Optimierung', 'Bewertungen & Reputation', 'Lokale Backlinks aufbauen', 'Mehrsprachiges SEO CH'],
    dauer: 'ca. 3 Stunden',
    format: 'Video + Quiz + Zertifikat',
    preis: 'Ab CHF 129',
  },
  {
    title: 'Website selbst erstellen',
    icon: Globe,
    iconColor: '#059669',
    gradient: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)',
    badge: 'Anfänger',
    badgeStyle: { background: '#DCFCE7', color: '#166534' },
    description: 'Erstellen Sie Ihre eigene professionelle Website — ohne Programmierkenntnisse. Von der Domain bis zum Launch.',
    module: ['Domain & Hosting einrichten', 'Design & Inhalte erstellen', 'SEO von Anfang an richtig', 'Website warten & aktualisieren'],
    dauer: 'ca. 5 Stunden',
    format: 'Video + Quiz + Zertifikat',
    preis: 'Ab CHF 99',
  },
]

const schritte = [
  { icon: Play, title: 'Kurs Online', desc: 'Lernen Sie in Ihrem Tempo, wann und wo Sie wollen.' },
  { icon: BookOpen, title: 'Wissen testen', desc: 'Multiple Choice Fragen nach jedem Kapitel sichern Ihr Wissen.' },
  { icon: Trophy, title: 'Zertifikat erhalten', desc: 'Schliessen Sie den Kurs ab und erhalten Sie Ihr offizielles Twyne-Zertifikat.' },
]

export default function KursePage() {
  return (
    <>
      <style>{`
        .tw-kurs-hero .tw-pagehero-actions > * { flex: 1 1 100%; }
        .tw-kurs-head { display: grid; grid-template-columns: 1fr; gap: 20px clamp(32px, 5vw, 80px); align-items: end; margin-bottom: clamp(36px, 5vw, 64px); }
        @media (min-width: 1024px) { .tw-kurs-head { grid-template-columns: 1fr 1fr; } }

        .tw-kurs-card { --accent-ink: color-mix(in srgb, var(--accent) 80%, #060A1C); display: flex; flex-direction: column; overflow: hidden; padding: 0; }
        .tw-kurs-card:hover { transform: translateY(-6px); border-color: color-mix(in srgb, var(--accent) 40%, transparent); box-shadow: 0 34px 64px -34px color-mix(in srgb, var(--accent) 60%, transparent); }
        .tw-kurs-top { position: relative; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: clamp(22px, 2.4vw, 30px); padding-bottom: clamp(40px, 4vw, 56px); }
        .tw-kurs-icon { width: 60px; height: 60px; border-radius: 18px; display: inline-flex; align-items: center; justify-content: center; background: #fff; color: var(--accent); box-shadow: 0 12px 28px -12px rgba(6,10,28,0.35); transition: transform 0.35s cubic-bezier(.2,.7,.2,1); }
        .tw-kurs-card:hover .tw-kurs-icon { transform: rotate(-6deg) scale(1.06); }
        .tw-kurs-badge { font-size: 12px; font-weight: 700; padding: 6px 12px; border-radius: 999px; white-space: nowrap; }
        .tw-kurs-no { position: absolute; right: clamp(22px, 2.4vw, 30px); bottom: 6px; font-family: var(--font-serif); font-style: italic; font-size: 56px; line-height: 1; color: var(--accent-ink); opacity: 0.28; }
        .tw-kurs-body { display: flex; flex-direction: column; flex: 1; padding: clamp(22px, 2.4vw, 30px); }
        .tw-kurs-card .check-list { gap: 10px; margin: 22px 0 0; }
        .tw-kurs-card .check-list li { font-size: 14.5px; }
        .tw-kurs-card .check-list li::before { background-color: var(--accent-ink); }
        .tw-kurs-foot { margin-top: auto; padding-top: 26px; }
        .tw-kurs-meta { display: flex; align-items: flex-start; gap: 8px; font-size: 13.5px; font-weight: 600; color: #5C6378; margin: 18px 0 0; }
        .tw-kurs-meta svg { flex-shrink: 0; margin-top: 2px; }
        .tw-kurs-price { font-size: clamp(30px, 3vw, 38px); font-weight: 800; letter-spacing: -0.04em; line-height: 1; color: #060A1C; margin: 16px 0 22px; }
        .tw-kurs-foot .btn { width: 100%; }

        .tw-kurs-steps { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 860px) { .tw-kurs-steps { grid-template-columns: repeat(3, 1fr); } }
        .tw-kurs-step { overflow: hidden; }
        .tw-kurs-step:hover { transform: translateY(-5px); border-color: rgba(19,50,141,0.28); box-shadow: 0 30px 60px -30px rgba(19,50,141,0.35); }
        .tw-kurs-step-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; }
        .tw-kurs-step-no { font-family: var(--font-serif); font-style: italic; font-size: clamp(52px, 5vw, 72px); line-height: 0.8; color: #13328D; opacity: 0.22; }
        .tw-kurs-step-label { font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #13328D; margin-bottom: 8px; }

        .tw-kurs-cta-wrap { background: #F5F6FA; padding: 0 clamp(12px, 2vw, 24px) clamp(12px, 2vw, 24px); }
        .tw-kurs-cta { border-radius: clamp(24px, 3vw, 40px); padding: clamp(64px, 9vw, 128px) 0; text-align: center; background: linear-gradient(135deg, #0B1230 0%, #13328D 55%, #2A52D8 120%); }
        .tw-kurs-cta .tw-kursform { margin-inline: auto; }
      `}</style>

      <Navbar />
      <main>

        {/* ── HERO ──────────────────────────────────────── */}
        <div className="tw-kurs-hero">
          <PageHero
            eyebrow="Twyne Academy — Coming Soon"
            title={<>Lernen. Wachsen. <span className="serif text-gradient">Zertifiziert</span> werden.</>}
            lead="Die Twyne Academy bringt professionelles Digital-Wissen direkt zu Schweizer Unternehmen. Online, flexibel, praxisnah."
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Kurse' }]}
          >
            <KursInteresseForm id="kurs-form" />
          </PageHero>
        </div>

        {/* ── KURS-KARTEN ───────────────────────────────── */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div className="tw-kurs-head">
              <div>
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Geplante Kurse</span>
                <h2 className="h-section animate-on-scroll" data-delay="1">
                  Was Sie <span className="serif text-navy">erwartet</span>
                </h2>
              </div>
            </div>

            <div className="grid-3">
              {kurse.map((kurs, i) => {
                const Icon = kurs.icon
                return (
                  <article
                    key={kurs.title}
                    className="card tw-kurs-card animate-on-scroll"
                    data-delay={String(i + 1)}
                    style={{ ['--accent' as string]: kurs.iconColor }}
                  >
                    <div className="tw-kurs-top" style={{ background: kurs.gradient }}>
                      <span className="tw-kurs-icon" aria-hidden="true"><Icon size={27} /></span>
                      <span className="tw-kurs-badge" style={kurs.badgeStyle}>{kurs.badge}</span>
                      <span className="tw-kurs-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>

                    <div className="tw-kurs-body">
                      <h3 className="h-card" style={{ fontSize: '22px', marginBottom: '10px' }}>{kurs.title}</h3>
                      <p className="copy-sm">{kurs.description}</p>

                      <ul className="check-list">
                        {kurs.module.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>

                      <div className="tw-kurs-foot">
                        <hr className="divider" />
                        <p className="tw-kurs-meta">
                          <Clock size={15} aria-hidden="true" />
                          <span>{kurs.dauer} · {kurs.format}</span>
                        </p>
                        <p className="tw-kurs-price">{kurs.preis}</p>
                        <a href="#kurs-form" className="btn btn-primary">
                          Interesse bekunden <ArrowRight size={16} className="arrow" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── WIE ES FUNKTIONIERT ───────────────────────── */}
        <section className="section section-paper">
          <div className="shell">
            <div className="tw-kurs-head">
              <div>
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Ablauf</span>
                <h2 className="h-section animate-on-scroll" data-delay="1">
                  So funktioniert die Twyne <span className="serif text-navy">Academy</span>
                </h2>
              </div>
            </div>
            <div className="tw-kurs-steps">
              {schritte.map((schritt, i) => {
                const Icon = schritt.icon
                return (
                  <div key={schritt.title} className="card tw-kurs-step animate-on-scroll" data-delay={String(i + 1)}>
                    <div className="tw-kurs-step-top">
                      <span className="icon-tile" aria-hidden="true"><Icon size={24} /></span>
                      <span className="tw-kurs-step-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="tw-kurs-step-label">Schritt {i + 1}</div>
                    <h3 className="h-card" style={{ fontSize: '22px', marginBottom: '10px' }}>{schritt.title}</h3>
                    <p className="copy">{schritt.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────── */}
        <section className="tw-kurs-cta-wrap">
          <div className="dark-surface on-dark tw-kurs-cta">
            <div className="fx fx-aurora" />
            <div className="fx fx-grid" />
            <div className="fx fx-grain" />
            <div className="shell shell-narrow">
              <span className="chip animate-on-scroll" style={{ marginBottom: '28px' }}>Twyne Academy</span>
              <h2 className="h-section animate-on-scroll" data-delay="1" style={{ fontSize: 'clamp(36px, 5.4vw, 72px)', marginBottom: '24px' }}>
                Seien Sie dabei, wenn wir <span className="serif text-gradient">launchen</span>
              </h2>
              <p className="lead animate-on-scroll" data-delay="2" style={{ marginBottom: '40px', maxWidth: '560px', marginInline: 'auto' }}>
                Tragen Sie sich jetzt ein und erhalten Sie als Erste/r Zugang zur Twyne Academy.
              </p>
              <div className="animate-on-scroll" data-delay="3">
                <KursInteresseForm id="kurs-form-bottom" />
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
