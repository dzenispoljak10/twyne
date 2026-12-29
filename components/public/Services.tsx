import Link from 'next/link'
import { Globe, AppWindow, Code2, FileCode2, Brain, Zap, Search, ArrowUpRight } from 'lucide-react'

const services = [
  { id: '01', icon: Globe, title: 'Webseiten & Webdesign', description: 'Moderne, schnelle Websites die bei Google gefunden werden. Mobile-first, SEO-optimiert, mit CMS.', href: '/leistungen/webseiten', span: 'span-3' },
  { id: '02', icon: AppWindow, title: 'Webapplikationen', description: 'Massgeschneiderte Web-Plattformen und SaaS-Lösungen. React, Next.js, skalierbar.', href: '/leistungen/webapplikationen', span: 'span-3' },
  { id: '03', icon: Code2, title: 'Softwareentwicklung', description: 'Individuelle Software für Windows & Mac. Exakt auf Ihre Prozesse zugeschnitten.', href: '/leistungen/software', span: 'span-2' },
  { id: '04', icon: FileCode2, title: 'CMS-Lösungen', description: 'Inhalte selbst pflegen ohne technische Kenntnisse. WordPress, Headless CMS, massgeschneidert.', href: '/leistungen/cms', span: 'span-2' },
  { id: '05', icon: Brain, title: 'KI-Beratung', description: 'KI pragmatisch einsetzen. ChatGPT, Claude, Automatisierung — DSGVO-konform.', href: '/leistungen/ki-beratung', span: 'span-2' },
  { id: '06', icon: Zap, title: 'Digitale Transformation', description: 'Von der Strategie bis zur Umsetzung. Schrittweise, messbar, ohne Disruption.', href: '/leistungen/digitale-transformation', span: 'span-3' },
  { id: '07', icon: Search, title: 'SEO & Sichtbarkeit', description: 'Google Seite 1 für Ihr Business. Technisches SEO, Content, lokale Optimierung.', href: '/leistungen/seo', span: 'span-3' },
]

export default function Services() {
  return (
    <section className="section section-paper" style={{ overflow: 'hidden' }}>
      <div className="fx-grid-light" />
      <style>{`
        .tw-service { display: flex; flex-direction: column; overflow: hidden; }
        @media (min-width: 720px) { .tw-service { min-height: 230px; } }
        .tw-service-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 28px; }
        .tw-service-no { font-size: 13px; font-weight: 700; letter-spacing: 0.08em; color: #A9B0C6; font-variant-numeric: tabular-nums; }
        .tw-service p { max-width: 460px; }
        .tw-service-go {
          position: absolute; right: 22px; bottom: 22px;
          width: 42px; height: 42px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          border: 1px solid #D5DAE8; color: #060A1C; background: #fff;
          transition: all 0.3s cubic-bezier(.2,.7,.2,1);
        }
        .tw-service:hover .tw-service-go { background: #13328D; border-color: #13328D; color: #fff; transform: rotate(45deg); }
        .tw-service::after {
          content: ''; position: absolute; right: -80px; top: -80px; width: 220px; height: 220px; border-radius: 50%;
          background: radial-gradient(circle, rgba(61,107,255,0.16) 0%, transparent 70%);
          opacity: 0; transition: opacity 0.4s ease; pointer-events: none;
        }
        .tw-service:hover::after { opacity: 1; }
      `}</style>

      <div className="shell" style={{ position: 'relative' }}>
        <div className="split" style={{ marginBottom: 'clamp(36px, 5vw, 64px)', alignItems: 'end' }}>
          <div>
            <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Alle Leistungen</span>
            <h2 className="h-section animate-on-scroll" data-delay="1">
              Was wir für Sie <span className="serif text-navy">leisten</span>
            </h2>
          </div>
          <p className="lead animate-on-scroll" data-delay="2" style={{ maxWidth: '520px' }}>
            Sieben Kernkompetenzen — alles aus einer Hand. Von der einfachen Website bis zur komplexen KI-Integration.
          </p>
        </div>

        <div className="bento">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <Link key={s.id} href={s.href} className={`card tw-service animate-on-scroll ${s.span}`} data-delay={String((i % 3) + 1)}>
                <div className="tw-service-top">
                  <span className="icon-tile"><Icon size={24} /></span>
                  <span className="tw-service-no">{s.id}</span>
                </div>
                <h3 className="h-card" style={{ marginBottom: '10px', fontSize: '22px' }}>{s.title}</h3>
                <p className="copy-sm" style={{ paddingRight: '48px' }}>{s.description}</p>
                <span className="tw-service-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
