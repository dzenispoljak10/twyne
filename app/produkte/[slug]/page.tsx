import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  CheckCircle, Users, Star, Calendar, Globe, Zap, Shield, Brain,
  UtensilsCrossed, LayoutDashboard, Ticket, QrCode, Clock, BarChart2,
  Wifi, Settings, FileText, CreditCard, TrendingUp, Monitor, Smartphone,
  Mail, Bell, Server, ShoppingBag, ArrowRight,
} from 'lucide-react'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import FaqAccordion from '@/components/public/FaqAccordion'
import DemoAnfrageForm from '@/components/public/DemoAnfrageForm'
import { produkteData, produkteSlugs } from '@/lib/produkte-data'

const iconMap: Record<string, React.ElementType> = {
  Users, Star, Calendar, Globe, Zap, Shield, Brain, QrCode, Clock, BarChart2,
  Wifi, Settings, FileText, CreditCard, TrendingUp, Monitor, Smartphone,
  UtensilsCrossed, LayoutDashboard, Ticket, Mail, Bell, Server, ShoppingBag,
}

const demoPunkte = ['Persönliche Demo, kein Self-Service', '14 Tage kostenlos testen', 'Monatlich kündbar, keine Bindung']

export function generateStaticParams() {
  return produkteSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const produkt = produkteData[slug]
  if (!produkt) return {}
  return {
    title: produkt.meta.title,
    description: produkt.meta.description,
    alternates: {
      canonical: `https://twyne.ch/produkte/${slug}`,
    },
    openGraph: {
      title: produkt.meta.title,
      description: produkt.meta.description,
      url: `https://twyne.ch/produkte/${slug}`,
    },
  }
}

export default async function ProduktPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const produkt = produkteData[slug]
  if (!produkt) notFound()

  const produktJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `twyne ${slug.charAt(0).toUpperCase() + slug.slice(1)}`,
    description: produkt.meta.description,
    url: `https://twyne.ch/produkte/${slug}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: produkt.pricing
      .filter((p) => p.preis !== 'Auf Anfrage')
      .map((p) => ({
        '@type': 'Offer',
        name: p.label,
        description: p.beschreibung,
        priceCurrency: 'CHF',
        price: p.preis.replace(/[^0-9]/g, ''),
      })),
    provider: {
      '@type': 'Organization',
      name: 'Twyne',
      url: 'https://twyne.ch',
    },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://twyne.ch' },
      { '@type': 'ListItem', position: 2, name: 'Produkte', item: 'https://twyne.ch/produkte' },
      { '@type': 'ListItem', position: 3, name: `twyne ${slug.charAt(0).toUpperCase() + slug.slice(1)}`, item: `https://twyne.ch/produkte/${slug}` },
    ],
  }

  const produktName = `twyne ${slug.charAt(0).toUpperCase() + slug.slice(1)}`
  // Navy has too little contrast on dark surfaces, so it is swapped for the electric blue there
  const accentVars = {
    ['--accent' as string]: produkt.color,
    ['--accent-d' as string]: produkt.color === '#13328D' ? '#3D6BFF' : produkt.color,
  }
  const SplitIcon = iconMap[produkt.splitHighlight?.icon] ?? Zap

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(produktJsonLd).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }} />
      <style>{`
        .tw-pd { --accent-ink: color-mix(in srgb, var(--accent) 72%, #060A1C); --accent-soft: color-mix(in srgb, var(--accent-d) 62%, #fff); }
        .tw-pd [id] { scroll-margin-top: 84px; }

        /* Hero */
        .tw-pd-accent { color: var(--accent-soft); }
        .tw-pd-tags { flex-basis: 100%; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
        .tw-pd-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .tw-pd-stat { padding: clamp(20px, 2.4vw, 30px); overflow: hidden; }
        .tw-pd-stat::before { content: ''; position: absolute; left: 22px; right: 22px; top: 0; height: 2px; border-radius: 2px; background: linear-gradient(90deg, transparent, var(--accent-d), transparent); opacity: 0.6; }
        .tw-pd-stat:hover { border-color: color-mix(in srgb, var(--accent-d) 55%, transparent); transform: translateY(-4px); }
        .tw-pd-stat-val { font-family: var(--font-serif); font-style: italic; font-size: clamp(44px, 5.4vw, 76px); line-height: 0.95; letter-spacing: -0.03em; color: var(--accent-soft); margin-bottom: 14px; }
        .tw-pd-stat-label { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; line-height: 1.45; color: rgba(226,232,255,0.62); }

        /* Features */
        .tw-pd-head { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 20px 48px; margin-bottom: clamp(36px, 5vw, 64px); }
        .tw-pd .eyebrow { color: var(--accent-ink); }
        .tw-pd .eyebrow::before { background: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent); }
        .tw-pd .on-dark .eyebrow { color: var(--accent-soft); }
        .tw-pd .on-dark .eyebrow::before { background: var(--accent-d); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent-d) 22%, transparent); }
        .tw-pd-serif { color: var(--accent-ink); }
        .tw-pd-feature { display: flex; flex-direction: column; overflow: hidden; }
        .tw-pd-feature:hover { transform: translateY(-5px); border-color: color-mix(in srgb, var(--accent) 40%, transparent); box-shadow: 0 30px 60px -32px color-mix(in srgb, var(--accent) 55%, transparent); }
        .tw-pd-feature-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 26px; }
        .tw-pd-icon { width: 54px; height: 54px; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; color: var(--accent-ink); background: color-mix(in srgb, var(--accent) 12%, #fff); border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent); transition: background 0.35s ease, color 0.35s ease, transform 0.35s cubic-bezier(.2,.7,.2,1); }
        .tw-pd-feature:hover .tw-pd-icon { background: var(--accent); color: #fff; transform: rotate(-6deg) scale(1.06); }
        .tw-pd-no { font-family: var(--font-serif); font-style: italic; font-size: 20px; color: #8A93B2; }

        /* Split highlight */
        .tw-pd-quote { position: relative; isolation: isolate; overflow: hidden; border-radius: clamp(24px, 3vw, 36px); padding: clamp(32px, 4.4vw, 60px); min-height: clamp(300px, 34vw, 460px); display: flex; flex-direction: column; justify-content: space-between; gap: 40px; color: #fff; background: radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, var(--accent-d) 78%, #060A1C) 0%, #0B1230 62%, #060A1C 100%); box-shadow: 0 50px 90px -50px color-mix(in srgb, var(--accent) 80%, #060A1C); }
        .tw-pd-quote::after { content: ''; position: absolute; inset: 0; z-index: -1; background-image: linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px); background-size: 56px 56px; -webkit-mask-image: radial-gradient(ellipse 80% 80% at 100% 100%, #000 10%, transparent 75%); mask-image: radial-gradient(ellipse 80% 80% at 100% 100%, #000 10%, transparent 75%); }
        .tw-pd-quote-icon { width: 68px; height: 68px; border-radius: 22px; display: inline-flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.22); backdrop-filter: blur(8px); }
        .tw-pd-quote p { font-family: var(--font-serif); font-style: italic; font-weight: 400; font-size: clamp(36px, 4.6vw, 64px); line-height: 1.02; letter-spacing: -0.02em; margin: 0; text-wrap: balance; }
        .tw-pd .check-list li::before { background-color: var(--accent-ink); }
        .tw-pd .on-dark .check-list li::before { background-color: var(--accent-d); }

        /* Pricing */
        .tw-pd-plans { display: grid; grid-template-columns: 1fr; gap: 20px; align-items: stretch; }
        @media (min-width: 720px) { .tw-pd-plans { grid-template-columns: repeat(2, 1fr); } .tw-pd-plan[data-featured="true"] { grid-column: 1 / -1; } }
        @media (min-width: 1024px) { .tw-pd-plans { grid-template-columns: repeat(3, 1fr); } .tw-pd-plan[data-featured="true"] { grid-column: auto; order: 0; } }
        .tw-pd-plan { display: flex; flex-direction: column; padding: clamp(26px, 2.8vw, 38px); }
        .tw-pd-plan:hover { transform: translateY(-5px); border-color: color-mix(in srgb, var(--accent) 40%, transparent); box-shadow: 0 30px 60px -32px color-mix(in srgb, var(--accent) 50%, transparent); }
        .tw-pd-plan[data-featured="true"] { color: #fff; border-color: color-mix(in srgb, var(--accent-d) 60%, transparent); background: radial-gradient(130% 80% at 100% 0%, color-mix(in srgb, var(--accent-d) 58%, #060A1C) 0%, #0B1230 55%, #060A1C 100%); box-shadow: 0 40px 80px -40px color-mix(in srgb, var(--accent) 85%, #060A1C); }
        @media (min-width: 1024px) { .tw-pd-plan[data-featured="true"] { margin-block: -14px; padding-block: calc(clamp(26px, 2.8vw, 38px) + 14px); } }
        .tw-pd-plan-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 30px; margin-bottom: 22px; }
        .tw-pd-plan-label { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent-ink); }
        .tw-pd-plan[data-featured="true"] .tw-pd-plan-label { color: var(--accent-soft); }
        .tw-pd-plan-badge { font-size: 12px; font-weight: 700; color: #060A1C; background: #fff; border-radius: 999px; padding: 5px 12px; white-space: nowrap; }
        .tw-pd-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; margin-bottom: 12px; }
        .tw-pd-price strong { font-size: clamp(38px, 3.8vw, 52px); font-weight: 800; letter-spacing: -0.04em; line-height: 1; color: #060A1C; }
        .tw-pd-plan[data-featured="true"] .tw-pd-price strong { color: #fff; }
        .tw-pd-price span { font-size: 15px; font-weight: 600; color: #6B7389; }
        .tw-pd-plan[data-featured="true"] .tw-pd-price span { color: rgba(226,232,255,0.65); }
        .tw-pd-plan .divider { margin: 26px 0; }
        .tw-pd-plan .btn { width: 100%; margin-top: auto; }
        .tw-pd-plan .check-list { margin-bottom: 32px; }

        /* Demo panel */
        .tw-pd-demo-wrap { background: linear-gradient(180deg, #F5F6FA 0%, #F5F6FA 40%, #fff 40%); padding: 0 clamp(12px, 2vw, 24px) clamp(12px, 2vw, 24px); }
        .tw-pd-demo { border-radius: clamp(24px, 3vw, 40px); padding: clamp(48px, 7vw, 104px) 0; background: radial-gradient(90% 120% at 0% 0%, color-mix(in srgb, var(--accent-d) 46%, #0B1230) 0%, #0B1230 55%, #060A1C 100%); }
        .tw-pd-demo-card { background: #fff; border-radius: 28px; padding: clamp(22px, 3.2vw, 44px); box-shadow: 0 50px 100px -40px rgba(0,0,0,0.7); color: #060A1C; }
        .tw-pd-demo .tw-pd-demo-card .h-card, .tw-pd-demo .tw-pd-demo-card .h-sub { color: #060A1C; }
        .tw-pd-demo .tw-pd-demo-card .copy { color: #4A5165; }
      `}</style>
      <Navbar />
      <main className="tw-pd" style={accentVars}>

        {/* ① HERO */}
        <PageHero
          eyebrow={produkt.hero.badge}
          title={<>{produkt.hero.h1} <span className="serif tw-pd-accent">{produkt.hero.h1Purple}</span></>}
          lead={produkt.hero.description}
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Produkte', href: '/produkte' }, { label: produktName }]}
          aside={
            produkt.stats && produkt.stats.length > 0 ? (
              <div className="tw-pd-stats">
                {produkt.stats.map((stat: { value: string; label: string }, i: number) => (
                  <div key={i} className="card-dark tw-pd-stat">
                    <div className="tw-pd-stat-val">{stat.value}</div>
                    <div className="tw-pd-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            ) : undefined
          }
        >
          <a href="#demo" className="btn btn-light">
            Demo anfragen <ArrowRight size={17} className="arrow" aria-hidden="true" />
          </a>
          <a href="#features" className="btn btn-ghost-dark">
            Funktionen entdecken
          </a>
          <div className="tw-pd-tags">
            {produkt.hero.tagline.split(' · ').map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
        </PageHero>

        {/* ② FEATURE GRID */}
        <section id="features" className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div className="tw-pd-head">
              <div>
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Funktionen</span>
                <h2 className="h-section animate-on-scroll" data-delay="1">
                  Alles, was Sie <span className="serif tw-pd-serif">brauchen</span>
                </h2>
              </div>
            </div>
            <div className="grid-3">
              {produkt.features.map((feature, i) => {
                const Icon = iconMap[feature.icon] ?? CheckCircle
                return (
                  <div key={i} className="card tw-pd-feature animate-on-scroll" data-delay={String((i % 3) + 1)}>
                    <div className="tw-pd-feature-top">
                      <span className="tw-pd-icon" aria-hidden="true"><Icon size={25} /></span>
                      <span className="tw-pd-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="h-card" style={{ marginBottom: '10px' }}>{feature.title}</h3>
                    <p className="copy-sm">{feature.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ③ SPLIT HIGHLIGHT */}
        {produkt.splitHighlight && (
          <section className="section section-paper">
            <div className="shell">
              <div className="split split-even" style={{ alignItems: 'center' }}>
                <div className="tw-pd-quote animate-on-scroll">
                  <span className="tw-pd-quote-icon" aria-hidden="true"><SplitIcon size={32} /></span>
                  <p>{produkt.splitHighlight.quote}</p>
                </div>
                <div>
                  <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>{produktName}</span>
                  <h3 className="h-section animate-on-scroll" data-delay="1" style={{ fontSize: 'clamp(30px, 3.6vw, 48px)', marginBottom: '20px' }}>
                    {produkt.splitHighlight.h3}
                  </h3>
                  <p className="lead animate-on-scroll" data-delay="2" style={{ marginBottom: '32px' }}>
                    {produkt.splitHighlight.text}
                  </p>
                  <ul className="check-list animate-on-scroll" data-delay="3" style={{ gap: '14px' }}>
                    {produkt.splitHighlight.checks.map((c: string, i: number) => (
                      <li key={i} style={{ fontSize: '16px' }}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ⑤ FAQ */}
        <section id="faq" className="section section-paper">
          <div className="shell">
            <div className="split">
              <div className="sticky-col">
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>FAQ</span>
                <h2 className="h-section animate-on-scroll" data-delay="1" style={{ marginBottom: '28px' }}>
                  Häufige <span className="serif tw-pd-serif">Fragen</span>
                </h2>
                <a href="#demo" className="link-arrow animate-on-scroll" data-delay="2" style={{ minHeight: '44px' }}>
                  Demo anfragen <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </a>
              </div>
              <div className="animate-on-scroll" data-delay="1">
                <FaqAccordion items={produkt.faq} />
              </div>
            </div>
          </div>
        </section>

        {/* ⑥ DEMO FORM */}
        <section id="demo" className="tw-pd-demo-wrap">
          <div className="dark-surface on-dark tw-pd-demo">
            <div className="fx fx-grid" />
            <div className="fx fx-grain" />
            <div className="shell">
              <div className="split split-even">
                <div className="sticky-col">
                  <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Demo anfragen</span>
                  <h2 className="h-section animate-on-scroll" data-delay="1" style={{ marginBottom: '22px' }}>
                    {produkt.ctaTitle}
                  </h2>
                  <p className="lead animate-on-scroll" data-delay="2" style={{ marginBottom: '32px', maxWidth: '520px' }}>
                    Füllen Sie das Formular aus — wir melden uns innerhalb von 24h für ein kostenloses Demo-Gespräch.
                  </p>
                  <ul className="check-list animate-on-scroll" data-delay="3" style={{ gap: '14px' }}>
                    {demoPunkte.map((item) => (
                      <li key={item} style={{ fontSize: '16px' }}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="tw-pd-demo-card animate-on-scroll" data-delay="1">
                  <DemoAnfrageForm
                    quelle="PRODUKT_DEMO"
                    produkt={produkt.produktEnum}
                    titel={`Demo für twyne ${slug.charAt(0).toUpperCase() + slug.slice(1)}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
