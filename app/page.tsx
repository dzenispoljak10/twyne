export const dynamic = 'force-dynamic'

import type { Metadata } from 'next'
import { Shield, Zap, TrendingUp } from 'lucide-react'
import Navbar from '@/components/public/Navbar'
import Hero from '@/components/public/Hero'
import ClientsMarquee from '@/components/public/ClientsMarquee'
import FeatureRows from '@/components/public/FeatureRows'
import Services from '@/components/public/Services'
import ProductsSection from '@/components/public/ProductsSection'
import Projekte from '@/components/public/Projekte'
import Process from '@/components/public/Process'
import Faq from '@/components/public/Faq'
import CtaSection from '@/components/public/CtaSection'
import Footer from '@/components/public/Footer'

export const metadata: Metadata = {
  title: 'Twyne — Digitalagentur Schweiz | Webdesign, Apps & KI-Beratung',
  description: 'Twyne ist Ihre Digitalagentur in der Schweiz. Webseiten, Webapplikationen, Software, KI-Beratung & SEO für Schweizer KMU — präzise gebaut, messbar wirksam.',
  alternates: {
    canonical: 'https://twyne.ch',
  },
}

const swissItems = [
  {
    icon: Shield,
    title: '100% Swiss-Made',
    text: 'Twyne hat seinen Sitz in der Schweiz. Wir entwickeln, hosten und betreuen alles in der Schweiz — für maximale Datensicherheit, DSGVO-Konformität und kurze Kommunikationswege. Kein Outsourcing ins Ausland, kein Qualitätsverlust.',
  },
  {
    icon: Zap,
    title: 'Alles aus einer Hand',
    text: 'Von der ersten Idee bis zur fertigen Lösung — und darüber hinaus. Webdesign, Entwicklung, SEO und KI-Beratung unter einem Dach. Ein Ansprechpartner, keine Reibungsverluste zwischen Agenturen, keine doppelten Kosten.',
  },
  {
    icon: TrendingUp,
    title: 'Messbare Resultate',
    text: 'Wir bauen keine digitalen Visitenkarten. Wir bauen Systeme die Kunden bringen, Prozesse automatisieren und Umsatz steigern. Jedes Projekt wird an klaren KPIs gemessen — Traffic, Leads, Conversions.',
  },
]

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ClientsMarquee />
        <Projekte />
        <Services />
        <FeatureRows />
        <ProductsSection />

        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div className="split">
              <div className="sticky-col">
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Warum Twyne</span>
                <h2 className="h-section animate-on-scroll" data-delay="1" style={{ marginBottom: '20px' }}>
                  Ihre Digitalagentur. Ihr <span className="serif text-navy">Schweizer</span> Partner.
                </h2>
                <p className="lead animate-on-scroll" data-delay="2" style={{ maxWidth: '460px' }}>
                  Twyne steht für digitale Lösungen die funktionieren — nicht für schöne Präsentationen die in der Schublade verschwinden.
                </p>
              </div>
              <div style={{ display: 'grid', gap: '16px' }}>
                {swissItems.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="card card-paper animate-on-scroll"
                      data-delay={String(i + 1)}
                      style={{ display: 'flex', gap: '22px', alignItems: 'flex-start' }}
                    >
                      <span className="icon-tile" style={{ background: '#fff' }}>
                        <Icon size={24} />
                      </span>
                      <div>
                        <h3 className="h-card" style={{ fontSize: '22px', marginBottom: '10px' }}>{item.title}</h3>
                        <p className="copy">{item.text}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <Process />
        <Faq />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
