import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import CtaSection from '@/components/public/CtaSection'
import PageHero from '@/components/public/PageHero'
import { Globe, AppWindow, Code2, FileCode2, Brain, Zap, Search, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Leistungen',
  description: 'Webdesign, Webapplikationen, Softwareentwicklung, KI-Beratung und SEO — Twyne bietet alle digitalen Dienstleistungen aus einer Hand.',
}

const services = [
  {
    id: '01',
    icon: Globe,
    href: '/leistungen/webseiten',
    title: 'Webseiten & Webdesign',
    description: 'Moderne, performante Webseiten die Besucher in Kunden verwandeln. Individuelles Design, keine Templates.',
    features: [
      'Individuelles UI/UX-Design',
      'Mobile-First Entwicklung',
      'Performance-Optimierung',
      'CMS-Integration auf Wunsch',
      'SEO-optimierte Struktur',
    ],
  },
  {
    id: '02',
    icon: AppWindow,
    href: '/leistungen/webapplikationen',
    title: 'Webapplikationen',
    description: 'Massgeschneiderte Web-Apps für Ihr Business. Von einfachen Tools bis komplexen SaaS-Plattformen.',
    features: [
      'React, Next.js, TypeScript',
      'Skalierbare Backend-Systeme',
      'Datenbankdesign & -optimierung',
      'API-Entwicklung & -integration',
      'Authentication & Authorization',
    ],
  },
  {
    id: '03',
    icon: Code2,
    href: '/leistungen/software',
    title: 'Softwareentwicklung',
    description: 'Backend-Systeme, APIs, Automatisierungen und individuelle Software-Lösungen für Ihre Prozesse.',
    features: [
      'Node.js, Python, Go',
      'Microservices & Monolithen',
      'CI/CD-Pipelines',
      'Testautomatisierung',
      'Code-Reviews & Refactoring',
    ],
  },
  {
    id: '04',
    icon: FileCode2,
    href: '/leistungen/cms',
    title: 'CMS-Lösungen',
    description: 'Contentful, Sanity, Strapi — wir richten das richtige CMS für Ihr Team ein und pflegen es.',
    features: [
      'Headless CMS-Setup',
      'Content-Modellierung',
      'Admin-Interface-Anpassung',
      'Migration von Legacy-CMS',
      'Team-Schulung & Dokumentation',
    ],
  },
  {
    id: '05',
    icon: Brain,
    href: '/leistungen/ki-beratung',
    title: 'KI-Beratung',
    description: 'KI-Integration in Ihre Prozesse: Chatbots, Automatisierungen, RAG-Systeme und LLM-Anbindungen.',
    features: [
      'KI-Strategie & Beratung',
      'RAG-Systeme & Vector-Datenbanken',
      'LLM-Integration (OpenAI, Anthropic)',
      'Automatisierungen mit AI',
      'Custom Chatbots & Assistenten',
    ],
  },
  {
    id: '06',
    icon: Zap,
    href: '/leistungen/digitale-transformation',
    title: 'Digitale Transformation',
    description: 'Wir begleiten Ihr Unternehmen bei der Digitalisierung — von der Strategie bis zur Umsetzung.',
    features: [
      'Digitalisierungsstrategie',
      'Prozessanalyse & -optimierung',
      'Tool-Evaluation & -auswahl',
      'Change Management',
      'Schulungen & Workshops',
    ],
  },
  {
    id: '07',
    icon: Search,
    href: '/leistungen/seo',
    title: 'SEO & Suchmaschinenoptimierung',
    description: 'Technisches SEO, On-Page-Optimierung und Content-Strategie für nachhaltig mehr organischen Traffic.',
    features: [
      'Technisches SEO-Audit',
      'On-Page & Content-Optimierung',
      'Core Web Vitals',
      'Linkaufbau-Strategie',
      'Monatliche Reporting & Monitoring',
    ],
  },
]

export default function LeistungenPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Leistungen"
          title={<>Was wir für Sie <span className="serif text-gradient">leisten</span></>}
          lead="Von der ersten Idee bis zum erfolgreichen Launch — und darüber hinaus."
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Leistungen' }]}
        >
          <Link href="/anfrage" className="btn btn-light">
            Projekt anfragen <ArrowRight size={17} className="arrow" aria-hidden="true" />
          </Link>
          <Link href="/projekte" className="btn btn-ghost-dark">
            Projekte ansehen
          </Link>
        </PageHero>

        <section className="section" style={{ background: '#fff' }}>
          <style>{`
            .tw-lst-list { border-bottom: 1px solid #E4E7F0; }
            .tw-lst-row { display: grid; grid-template-columns: 1fr; gap: 20px; padding: clamp(36px, 4.4vw, 64px) 0; border-top: 1px solid #E4E7F0; }
            .tw-lst-no { font-family: var(--font-serif); font-style: italic; font-size: clamp(48px, 5.4vw, 80px); line-height: 0.85; letter-spacing: -0.03em; color: #C5CCE2; transition: color 0.35s ease; font-variant-numeric: tabular-nums; }
            .tw-lst-row:hover .tw-lst-no { color: #13328D; }
            .tw-lst-head { display: flex; align-items: center; gap: 16px; margin-bottom: 18px; }
            .tw-lst-body p { max-width: 520px; margin-bottom: 20px; }
            .tw-lst-body .link-arrow { min-height: 44px; }
            .tw-lst-feat { transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s cubic-bezier(.2,.7,.2,1); }
            .tw-lst-row:hover .tw-lst-feat { background: #fff; border-color: rgba(19, 50, 141, 0.22); box-shadow: 0 30px 60px -34px rgba(19, 50, 141, 0.4); transform: translateY(-4px); }
            @media (min-width: 720px) {
              .tw-lst-row { grid-template-columns: 96px 1fr; column-gap: 28px; row-gap: 28px; }
              .tw-lst-feat { grid-column: 2; }
            }
            @media (min-width: 1024px) {
              .tw-lst-row { grid-template-columns: 130px 6fr 5fr; column-gap: clamp(32px, 4vw, 64px); align-items: start; }
              .tw-lst-feat { grid-column: auto; }
            }
          `}</style>

          <div className="shell">
            <div className="tw-lst-list">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article key={service.id} className="tw-lst-row animate-on-scroll">
                    <div className="tw-lst-no" aria-hidden="true">{service.id}</div>
                    <div className="tw-lst-body">
                      <div className="tw-lst-head">
                        <span className="icon-tile"><Icon size={24} aria-hidden="true" /></span>
                        <h2 className="h-sub">{service.title}</h2>
                      </div>
                      <p className="lead">{service.description}</p>
                      <Link href={service.href} className="link-arrow" aria-label={`Mehr erfahren: ${service.title}`}>
                        Mehr erfahren <ArrowRight size={16} className="arrow" aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="card card-paper tw-lst-feat">
                      <ul className="check-list">
                        {service.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
