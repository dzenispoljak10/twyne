import type { Metadata } from 'next'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import CtaSection from '@/components/public/CtaSection'
import { projects } from '@/lib/projects-data'
import ProjekteListClient from './ProjekteListClient'

export const metadata: Metadata = {
  title: 'Projekte – Twyne | Webdesign & Software-Entwicklung Schweiz',
  description:
    'Unsere Cases: Websites, E-Commerce und Webapps für Schweizer KMU. Von Bikeshop bis B2B-Plattform.',
  alternates: { canonical: 'https://twyne.ch/projekte' },
  openGraph: {
    title: 'Projekte – Twyne',
    description:
      'Unsere Cases: Websites, E-Commerce und Webapps für Schweizer KMU. Von Bikeshop bis B2B-Plattform.',
    url: 'https://twyne.ch/projekte',
    images: [{ url: '/twyne-icon.png', width: 512, height: 512, alt: 'Twyne' }],
  },
}

export default function ProjektePage() {
  const liveCount = projects.filter((p) => p.status === 'live').length
  const conceptCount = projects.length - liveCount

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Projekte"
          title={
            <>
              Unsere <span className="serif text-gradient">Projekte</span>
            </>
          }
          lead="Echte Cases und Konzepte aus unserer Werkstatt — Websites, E-Commerce und Webapps für Schweizer Unternehmen."
        >
          <span className="chip chip-dot">{liveCount} live</span>
          <span className="chip">{conceptCount} Konzepte</span>
        </PageHero>

        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <ProjekteListClient projects={projects} />
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
