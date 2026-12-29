import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Briefcase, Heart, Rocket, Sparkles, Users, Utensils, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import CtaSection from '@/components/public/CtaSection'
import PageHero from '@/components/public/PageHero'
import { branchenMeta } from '@/lib/branchen-data'

export const metadata: Metadata = {
  title: 'Branchen — Twyne Digitalagentur',
  description: 'Digitallösungen für jede Branche — Twyne entwickelt massgeschneiderte Webseiten, Apps und Automatisierungen für Restaurants, KMU, Handwerker, Vereine, Startups und Arztpraxen.',
  alternates: {
    canonical: 'https://twyne.ch/branchen',
  },
}

const icons: Record<string, LucideIcon> = { Utensils, Briefcase, Users, Rocket, Wrench, Heart }

export default function BranchenPage() {
  const branchen = Object.entries(branchenMeta)

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Branchen"
          title={<>Für Ihre Branche <span className="serif text-gradient">gemacht</span></>}
          lead="Jede Branche hat eigene Anforderungen. Wir kennen sie — und liefern Digitallösungen, die wirklich passen."
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Branchen' }]}
        >
          <Link href="/anfrage" className="btn btn-light">
            Projekt anfragen <ArrowRight size={17} className="arrow" aria-hidden="true" />
          </Link>
        </PageHero>

        <section className="section section-paper" style={{ overflow: 'hidden' }}>
          <div className="fx-grid-light" />
          <style>{`
            a.tw-brn-card { display: flex; flex-direction: column; min-height: 260px; overflow: hidden; }
            .tw-brn-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: auto; padding-bottom: 36px; }
            .tw-brn-no { font-family: var(--font-serif); font-style: italic; font-size: 44px; line-height: 0.9; color: #C5CCE2; transition: color 0.35s ease; }
            .tw-brn-card:hover .tw-brn-no { color: #13328D; }
            .tw-brn-card .icon-tile { width: 60px; height: 60px; border-radius: 18px; transition: transform 0.35s cubic-bezier(.2,.7,.2,1), background 0.35s ease, color 0.35s ease; }
            .tw-brn-card:hover .icon-tile { background: #13328D; color: #fff; transform: scale(1.06) rotate(-4deg); }
            .tw-brn-card .link-arrow { margin-top: 22px; }
            .tw-brn-card::after { content: ''; position: absolute; right: -80px; top: -80px; width: 240px; height: 240px; border-radius: 50%; background: radial-gradient(circle, rgba(61,107,255,0.16) 0%, transparent 70%); opacity: 0; transition: opacity 0.4s ease; pointer-events: none; }
            .tw-brn-card:hover::after { opacity: 1; }
          `}</style>

          <div className="shell" style={{ position: 'relative' }}>
            <div className="grid-3">
              {branchen.map(([slug, meta], i) => {
                const Icon = icons[meta.icon] ?? Sparkles
                return (
                  <Link
                    key={slug}
                    href={`/branchen/${slug}`}
                    className="card tw-brn-card animate-on-scroll"
                    data-delay={String((i % 3) + 1)}
                  >
                    <div className="tw-brn-top">
                      <span className="icon-tile"><Icon size={28} aria-hidden="true" /></span>
                      <span className="tw-brn-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h2 className="h-sub" style={{ fontSize: 'clamp(24px, 2.2vw, 30px)', marginBottom: '10px' }}>
                      {meta.label}
                    </h2>
                    <p className="copy">
                      {meta.desc}
                    </p>
                    <span className="link-arrow">
                      Mehr erfahren <ArrowRight size={16} className="arrow" aria-hidden="true" />
                    </span>
                  </Link>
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
