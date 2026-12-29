import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  Activity, ArrowRight, BarChart2, Briefcase, Calendar, Clock, Code2, CreditCard, DollarSign, FileText, Globe, Heart, Layers,
  Mail, MapPin, Phone, Rocket, Search, Shield, ShoppingCart, Sparkles, Star, TrendingDown, TrendingUp, Users, Utensils, Wrench, Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import FaqAccordion from '@/components/public/FaqAccordion'
import { branchenData, branchenMeta } from '@/lib/branchen-data'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return Object.keys(branchenData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = branchenData[slug]
  if (!data) return {}
  return {
    title: data.meta.title,
    description: data.meta.description,
    alternates: { canonical: `https://twyne.ch/branchen/${slug}` },
  }
}

const icons: Record<string, LucideIcon> = {
  Activity, BarChart2, Briefcase, Calendar, Clock, Code2, CreditCard, DollarSign, FileText, Globe, Heart, Layers,
  Mail, MapPin, Phone, Rocket, Search, Shield, ShoppingCart, Sparkles, Star, TrendingDown, TrendingUp, Users, Utensils, Wrench, Zap,
}

function BrancheIcon({ name, size = 24 }: { name: string; size?: number }) {
  const Icon = icons[name] ?? Sparkles
  return <Icon size={size} aria-hidden="true" />
}

export default async function BrancheDetailPage({ params }: Props) {
  const { slug } = await params
  const data = branchenData[slug]
  if (!data) notFound()

  const meta = branchenMeta[slug]

  // Last word of the title carries the serif accent
  const h1Cut = data.hero.h1.lastIndexOf(' ')
  const h1Lead = h1Cut > 0 ? data.hero.h1.slice(0, h1Cut) : ''
  const h1Accent = h1Cut > 0 ? data.hero.h1.slice(h1Cut + 1) : data.hero.h1

  return (
    <>
      <style>{`
        .tw-brd-title { display: block; font-size: clamp(31px, 4.6vw, 64px); line-height: 1.03; overflow-wrap: break-word; }
        @media (max-width: 480px) { .tw-brd-title { hyphens: auto; } }

        .tw-brd-challenge { display: flex; flex-direction: column; }
        .tw-brd-challenge-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 28px; }
        .tw-brd-no { font-family: var(--font-serif); font-style: italic; font-size: 44px; line-height: 0.9; color: #C5CCE2; transition: color 0.35s ease; }
        .tw-brd-challenge:hover .tw-brd-no { color: #13328D; }
        .tw-brd-challenge:hover { background: #fff; }

        .tw-brd-service { display: flex; gap: 20px; align-items: flex-start; height: 100%; }
        .tw-brd-service:hover { transform: translateY(-5px); border-color: rgba(143, 176, 255, 0.45); background: linear-gradient(180deg, rgba(143,176,255,0.12) 0%, rgba(255,255,255,0.03) 100%); }
        @media (max-width: 480px) { .tw-brd-service { flex-direction: column; } }

        .tw-brd-project { padding: 0; overflow: hidden; }
        .tw-brd-cover { position: relative; min-height: clamp(180px, 20vw, 260px); display: flex; align-items: flex-end; padding: clamp(22px, 2.4vw, 32px); overflow: hidden; }
        .tw-brd-cover::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 80% 0%, rgba(255,255,255,0.2) 0%, transparent 60%), linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.35) 100%); }
        .tw-brd-cover::after { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px); background-size: 48px 48px; -webkit-mask-image: linear-gradient(180deg, #000 0%, transparent 80%); mask-image: linear-gradient(180deg, #000 0%, transparent 80%); }
        .tw-brd-cover-name { position: relative; z-index: 1; font-family: var(--font-serif); font-style: italic; font-size: clamp(40px, 5vw, 68px); line-height: 0.95; letter-spacing: -0.02em; color: #fff; transition: transform 0.5s cubic-bezier(.2,.7,.2,1); }
        .tw-brd-project:hover .tw-brd-cover-name { transform: translateX(8px); }
        .tw-brd-cover .chip { position: absolute; z-index: 1; top: clamp(18px, 2vw, 26px); left: clamp(22px, 2.4vw, 32px); color: #fff; background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.22); backdrop-filter: blur(8px); }
        .tw-brd-project-body { padding: clamp(22px, 2.4vw, 32px); }

        .tw-brd-ctawrap { background: #fff; padding: 0 clamp(12px, 2vw, 24px) clamp(12px, 2vw, 24px); }
        .tw-brd-cta { border-radius: clamp(24px, 3vw, 40px); padding: clamp(64px, 9vw, 136px) 0; text-align: center; background: linear-gradient(135deg, #0B1230 0%, #13328D 55%, #2A52D8 120%); }
        .tw-brd-cta-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; }
        @media (max-width: 640px) { .tw-brd-cta-actions .btn { width: 100%; } }
      `}</style>
      <Navbar />
      <main>

        {/* 1. Hero */}
        <PageHero
          eyebrow={data.hero.badge}
          title={
            <span className="tw-brd-title">
              {h1Lead} <span className="serif text-gradient">{h1Accent}</span>
            </span>
          }
          lead={data.hero.subtext}
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Branchen', href: '/branchen' }, { label: meta?.label ?? slug }]}
        >
          <Link href="/anfrage" className="btn btn-light">
            Jetzt anfragen <ArrowRight size={17} className="arrow" aria-hidden="true" />
          </Link>
        </PageHero>

        {/* 2. Herausforderungen */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div style={{ marginBottom: 'clamp(36px, 5vw, 64px)' }}>
              <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Die Realität</span>
              <h2 className="h-section animate-on-scroll" data-delay="1">
                Herausforderungen in dieser <span className="serif text-navy">Branche</span>
              </h2>
            </div>
            <div className="grid-3">
              {data.herausforderungen.map((item, i) => (
                <div key={item.title} className="card card-paper card-hover tw-brd-challenge animate-on-scroll" data-delay={String((i % 3) + 1)}>
                  <div className="tw-brd-challenge-top">
                    <span className="icon-tile"><BrancheIcon name={item.icon} /></span>
                    <span className="tw-brd-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="h-card" style={{ marginBottom: '12px' }}>{item.title}</h3>
                  <p className="copy-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Was Twyne liefert — dark */}
        <section className="section dark-surface on-dark">
          <div className="fx fx-aurora" />
          <div className="fx fx-grid" />
          <div className="fx fx-grain" />
          <div className="shell">
            <div style={{ marginBottom: 'clamp(36px, 5vw, 64px)' }}>
              <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Unsere Leistungen</span>
              <h2 className="h-section animate-on-scroll" data-delay="1">
                Was Twyne <span className="serif text-gradient">liefert</span>
              </h2>
            </div>
            <div className="bento">
              {data.leistungen.map((item, i) => (
                <div key={item.title} className={`animate-on-scroll ${data.leistungen.length % 3 === 0 ? 'span-2' : 'span-3'}`} data-delay={String((i % 2) + 1)}>
                  <div className="card-dark tw-brd-service">
                    <span className="icon-tile"><BrancheIcon name={item.icon} /></span>
                    <div>
                      <h3 className="h-card" style={{ marginBottom: '10px' }}>{item.title}</h3>
                      <p className="copy-sm">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Projekte / Referenzen */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div className="split" style={{ marginBottom: 'clamp(36px, 5vw, 64px)', alignItems: 'end' }}>
              <div>
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Referenzen</span>
                <h2 className="h-section animate-on-scroll" data-delay="1">
                  Passende <span className="serif text-navy">Projekte</span>
                </h2>
              </div>
              <div className="animate-on-scroll" data-delay="2">
                <Link href="/projekte" className="link-arrow" style={{ minHeight: '44px' }}>
                  Alle Projekte ansehen <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="grid-2">
              {data.projekte.map((projekt, i) => (
                <article key={projekt.name} className="card card-hover tw-brd-project animate-on-scroll" data-delay={String((i % 2) + 1)}>
                  <div className="tw-brd-cover" style={{ background: projekt.thumbnailColor }}>
                    <span className="chip">{projekt.kategoriLabel}</span>
                    <span className="tw-brd-cover-name" aria-hidden="true">{projekt.name}</span>
                  </div>
                  <div className="tw-brd-project-body">
                    <h3 className="h-card" style={{ marginBottom: '8px', fontSize: '22px' }}>{projekt.name}</h3>
                    <p className="copy-sm">{projekt.beschreibung}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FAQ */}
        <section className="section section-paper">
          <div className="shell">
            <div className="split">
              <div className="sticky-col">
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>FAQ</span>
                <h2 className="h-section animate-on-scroll" data-delay="1">
                  Häufige <span className="serif text-navy">Fragen</span>
                </h2>
              </div>
              <div className="animate-on-scroll" data-delay="1">
                <FaqAccordion items={data.faq} />
              </div>
            </div>
          </div>
        </section>

        {/* 6. CTA */}
        <section className="tw-brd-ctawrap">
          <div className="dark-surface on-dark tw-brd-cta">
            <div className="fx fx-aurora" />
            <div className="fx fx-grid" />
            <div className="fx fx-grain" />
            <div className="shell shell-narrow">
              <span className="chip animate-on-scroll" style={{ marginBottom: '28px' }}>Jetzt starten</span>
              <h2 className="h-display animate-on-scroll" data-delay="1" style={{ fontSize: 'clamp(36px, 5.6vw, 76px)', marginBottom: '24px' }}>
                {data.ctaTitle}
              </h2>
              <p className="lead animate-on-scroll" data-delay="2" style={{ marginBottom: '40px' }}>
                Kostenlose Erstberatung — unverbindlich, Antwort innerhalb von 24h.
              </p>
              <div className="tw-brd-cta-actions animate-on-scroll" data-delay="3">
                <Link href="/anfrage" className="btn btn-light">
                  Jetzt anfragen <ArrowRight size={17} className="arrow" aria-hidden="true" />
                </Link>
                <Link href="/kontakt" className="btn btn-ghost-dark">
                  Kontakt aufnehmen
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
