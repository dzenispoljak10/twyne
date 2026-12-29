import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import { produkteData } from '@/lib/produkte-data'
import { Users, Calendar, Inbox, Zap, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Produkte — twyne',
  description: 'Entdecken Sie unsere Softwareprodukte: Club, Table, Desk und Flow. Massgeschneiderte Lösungen für Schweizer KMU.',
}

const iconMap: Record<string, React.ElementType> = {
  club: Users,
  table: Calendar,
  desk: Inbox,
  flow: Zap,
}

export default function ProduktePage() {
  const produkte = Object.values(produkteData)

  return (
    <>
      <style>{`
        .tw-pl-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 860px) { .tw-pl-grid { grid-template-columns: repeat(2, 1fr); } }
        .tw-pl-card { --accent-ink: color-mix(in srgb, var(--accent) 72%, #060A1C); display: flex !important; flex-direction: column; overflow: hidden; padding: clamp(26px, 3.2vw, 44px); min-height: 100%; }
        .tw-pl-card::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 4px; background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 20%, transparent)); transform: scaleX(0.18); transform-origin: left; transition: transform 0.5s cubic-bezier(.2,.7,.2,1); }
        .tw-pl-card:hover::before { transform: scaleX(1); }
        .tw-pl-card:hover { border-color: color-mix(in srgb, var(--accent) 45%, transparent) !important; box-shadow: 0 30px 60px -30px color-mix(in srgb, var(--accent) 55%, transparent) !important; }
        .tw-pl-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: clamp(28px, 4vw, 48px); }
        .tw-pl-icon { width: 58px; height: 58px; border-radius: 18px; display: inline-flex; align-items: center; justify-content: center; color: var(--accent-ink); background: color-mix(in srgb, var(--accent) 12%, #fff); border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent); transition: background 0.35s ease, color 0.35s ease, transform 0.35s cubic-bezier(.2,.7,.2,1); }
        .tw-pl-card:hover .tw-pl-icon { background: var(--accent); color: #fff; transform: rotate(-6deg) scale(1.05); }
        .tw-pl-no { font-family: var(--font-serif); font-style: italic; font-size: 22px; color: #8A93B2; }
        .tw-pl-name { font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent-ink); margin-bottom: 12px; }
        .tw-pl-card .h-sub span { color: var(--accent-ink); }
        .tw-pl-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
        .tw-pl-tags span { font-size: 12.5px; font-weight: 600; color: #2B3147; background: #F5F6FA; border: 1px solid #E4E7F0; border-radius: 999px; padding: 6px 12px; }
        .tw-pl-more { margin-top: auto; padding-top: 30px; display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; color: var(--accent-ink); }
        .tw-pl-more .arrow { transition: transform 0.25s cubic-bezier(.2,.7,.2,1); }
        .tw-pl-card:hover .tw-pl-more .arrow { transform: translateX(5px); }

        .tw-pl-cta-wrap { background: #F5F6FA; padding: 0 clamp(12px, 2vw, 24px) clamp(12px, 2vw, 24px); }
        .tw-pl-cta { border-radius: clamp(24px, 3vw, 40px); padding: clamp(64px, 9vw, 128px) 0; text-align: center; background: linear-gradient(135deg, #0B1230 0%, #13328D 55%, #2A52D8 120%); }
        .tw-pl-cta-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; }
        @media (max-width: 640px) { .tw-pl-cta-actions .btn { width: 100%; } }
      `}</style>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Unsere Produkte"
          title={<>Software, die <span className="serif text-gradient">einfach funktioniert</span></>}
          lead="Vier fokussierte Produkte für die häufigsten Herausforderungen in Schweizer KMU. Kein Overkill — nur das, was Sie wirklich brauchen."
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Produkte' }]}
        >
          <a href="#produkte" className="btn btn-light">
            Produkte entdecken <ArrowRight size={17} className="arrow" aria-hidden="true" />
          </a>
          <Link href="/anfrage" className="btn btn-ghost-dark">
            Kostenloses Gespräch
          </Link>
        </PageHero>

        {/* Products */}
        <section id="produkte" className="section section-paper" style={{ scrollMarginTop: '40px' }}>
          <div className="shell">
            <div className="tw-pl-grid">
              {produkte.map((produkt, i) => {
                const Icon = iconMap[produkt.slug] ?? Zap
                return (
                  <Link
                    key={produkt.slug}
                    href={`/produkte/${produkt.slug}`}
                    className="card tw-pl-card animate-on-scroll"
                    data-delay={String((i % 2) + 1)}
                    style={{ ['--accent' as string]: produkt.color }}
                  >
                    <div className="tw-pl-top">
                      <span className="tw-pl-icon" aria-hidden="true"><Icon size={26} /></span>
                      <span className="tw-pl-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="tw-pl-name">
                      twyne {produkt.slug.charAt(0).toUpperCase() + produkt.slug.slice(1)}
                    </div>
                    <h2 className="h-sub" style={{ marginBottom: '16px' }}>
                      {produkt.hero.h1} <span>{produkt.hero.h1Purple}</span>
                    </h2>
                    <p className="copy">{produkt.hero.description}</p>
                    <div className="tw-pl-tags">
                      {produkt.hero.tagline.split(' · ').map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="tw-pl-more">
                      Mehr erfahren <ArrowRight size={16} className="arrow" aria-hidden="true" />
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="tw-pl-cta-wrap">
          <div className="dark-surface on-dark tw-pl-cta">
            <div className="fx fx-aurora" />
            <div className="fx fx-grid" />
            <div className="fx fx-grain" />
            <div className="shell shell-narrow">
              <span className="chip animate-on-scroll" style={{ marginBottom: '28px' }}>Beratung</span>
              <h2 className="h-section animate-on-scroll" data-delay="1" style={{ fontSize: 'clamp(36px, 5.4vw, 72px)', marginBottom: '24px' }}>
                Nicht sicher, welches Produkt <span className="serif text-gradient">passt?</span>
              </h2>
              <p className="lead animate-on-scroll" data-delay="2" style={{ marginBottom: '40px', maxWidth: '560px', marginInline: 'auto' }}>
                Sprechen Sie mit uns. In einem kurzen Gespräch finden wir gemeinsam die richtige Lösung.
              </p>
              <div className="tw-pl-cta-actions animate-on-scroll" data-delay="3">
                <Link href="/anfrage" className="btn btn-light">
                  Kostenloses Gespräch <ArrowRight size={17} className="arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
