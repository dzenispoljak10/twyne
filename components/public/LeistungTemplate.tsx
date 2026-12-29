import Link from 'next/link'
import { ArrowRight, Palette, Zap, Search, Code2, Shield, BarChart2, Brain, Layers, FileText, Globe, Smartphone, Pencil, Server, Settings, MapPin, TrendingUp, Monitor, Users, Sparkles, Mail, ShoppingCart } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import FaqAccordion from './FaqAccordion'
import PageHero from './PageHero'
import type { LeistungData } from '@/lib/leistungen-data'
import { leistungenData } from '@/lib/leistungen-data'

const icons: Record<string, LucideIcon> = {
  Palette, Zap, Search, Code2, Shield, BarChart2, Brain, Layers, FileText, Globe, Smartphone, Pencil,
  Server, Settings, MapPin, TrendingUp, Monitor, Users, Sparkles, Mail, ShoppingCart,
}

const relatedMap: Record<string, string[]> = {
  webseiten: ['webapplikationen', 'cms', 'seo'],
  webapplikationen: ['webseiten', 'software', 'ki-beratung'],
  software: ['webapplikationen', 'ki-beratung', 'digitale-transformation'],
  cms: ['webseiten', 'seo', 'webapplikationen'],
  'ki-beratung': ['software', 'digitale-transformation', 'seo'],
  'digitale-transformation': ['ki-beratung', 'software', 'webapplikationen'],
  seo: ['webseiten', 'cms', 'ki-beratung'],
}

const BASE = 'https://twyne.ch'

export default function LeistungTemplate({ data, slug }: { data: LeistungData; slug: string }) {
  const relatedSlugs = relatedMap[slug] ?? []

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${data.hero.h1} ${data.hero.h1Purple}`,
    description: data.meta.description,
    url: `${BASE}/leistungen/${slug}`,
    provider: {
      '@type': 'ProfessionalService',
      name: 'Twyne',
      url: BASE,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Galliweg 3',
        postalCode: '4852',
        addressLocality: 'Rothrist',
        addressCountry: 'CH',
      },
    },
    areaServed: { '@type': 'Country', name: 'Switzerland' },
    serviceType: data.hero.badge,
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Leistungen', item: `${BASE}/leistungen` },
      { '@type': 'ListItem', position: 3, name: data.hero.breadcrumb, item: `${BASE}/leistungen/${slug}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }} />
      <style>{`
        .tw-leist-title { display: block; font-size: clamp(30px, 4.3vw, 60px); line-height: 1.03; overflow-wrap: break-word; }
        @media (max-width: 480px) { .tw-leist-title { hyphens: auto; } }
        .tw-leist-heroimg { position: relative; border-radius: 24px; overflow: hidden; aspect-ratio: 4 / 3; border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 50px 100px -30px rgba(0,0,0,0.7); background: #0B1230; }
        .tw-leist-heroimg img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .tw-leist-heroimg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(160deg, rgba(19,50,141,0.28) 0%, rgba(6,10,28,0.1) 55%, rgba(6,10,28,0.45) 100%); pointer-events: none; }
        @media (max-width: 1023px) { .tw-leist-heroimg { aspect-ratio: 16 / 9; } }

        .tw-leist-statwrap { position: relative; z-index: 3; background: #fff; }
        .tw-leist-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: #E4E7F0; border: 1px solid #E4E7F0; border-radius: 24px; overflow: hidden; margin-top: -44px; box-shadow: 0 40px 80px -50px rgba(19, 50, 141, 0.55); }
        .tw-leist-stats[data-n="3"] { grid-template-columns: 1fr; }
        @media (min-width: 720px) { .tw-leist-stats[data-n="3"] { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 1024px) { .tw-leist-stats[data-n="4"] { grid-template-columns: repeat(4, 1fr); } }
        .tw-leist-stat { background: #fff; padding: clamp(22px, 2.6vw, 36px) clamp(18px, 2.4vw, 32px); transition: background 0.3s ease; }
        .tw-leist-stat:hover { background: #F5F6FA; }
        .tw-leist-stat-val { font-family: var(--font-serif); font-style: italic; font-size: clamp(34px, 4vw, 58px); line-height: 1; letter-spacing: -0.02em; color: #13328D; margin-bottom: 12px; }
        .tw-leist-stat-label { font-size: 12.5px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; line-height: 1.45; color: #5C6378; }

        .tw-leist-intro { display: grid; grid-template-columns: 1fr; gap: clamp(32px, 5vw, 80px); align-items: start; }
        @media (min-width: 1024px) { .tw-leist-intro { grid-template-columns: 7fr 5fr; } }
        .tw-leist-intro-text { display: grid; gap: 18px; max-width: 680px; }

        .tw-leist-benefit { display: flex; flex-direction: column; overflow: hidden; }
        .tw-leist-benefit-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 24px; }
        .tw-leist-benefit-no { font-size: 13px; font-weight: 700; letter-spacing: 0.08em; color: #A9B0C6; font-variant-numeric: tabular-nums; }
        .tw-leist-benefit .icon-tile { transition: transform 0.35s cubic-bezier(.2,.7,.2,1), background 0.35s ease, color 0.35s ease; }
        .tw-leist-benefit:hover .icon-tile { background: #13328D; color: #fff; transform: scale(1.06) rotate(-4deg); }
        .tw-leist-benefit::after { content: ''; position: absolute; right: -80px; top: -80px; width: 220px; height: 220px; border-radius: 50%; background: radial-gradient(circle, rgba(61,107,255,0.16) 0%, transparent 70%); opacity: 0; transition: opacity 0.4s ease; pointer-events: none; }
        .tw-leist-benefit:hover::after { opacity: 1; }

        .tw-leist-quote { margin: 0; font-family: var(--font-serif); font-style: italic; font-weight: 400; font-size: clamp(38px, 5vw, 76px); line-height: 1.02; letter-spacing: -0.02em; text-wrap: balance; padding-bottom: 0.08em; }
        .tw-leist-quote-icon { width: 64px; height: 64px; border-radius: 20px; margin-bottom: 28px; }

        .tw-leist-steps { display: grid; grid-template-columns: 1fr; gap: 36px 16px; position: relative; }
        @media (min-width: 720px) { .tw-leist-steps { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1100px) {
          .tw-leist-steps { grid-template-columns: repeat(4, 1fr); gap: 0; }
          .tw-leist-steps::before { content: ''; position: absolute; left: 0; right: 0; top: 28px; height: 2px; background: linear-gradient(90deg, #13328D 0%, #3D6BFF 50%, rgba(61,107,255,0.15) 100%); border-radius: 2px; }
          .tw-leist-step { padding-right: 32px; }
        }
        .tw-leist-step-dot { position: relative; z-index: 1; width: 58px; height: 58px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #fff; color: #13328D; border: 2px solid #13328D; box-shadow: 0 0 0 8px #fff; margin-bottom: 26px; font-family: var(--font-serif); font-style: italic; font-size: 24px; line-height: 1; transition: background 0.3s ease, color 0.3s ease, transform 0.3s cubic-bezier(.2,.7,.2,1); }
        .tw-leist-step:hover .tw-leist-step-dot { background: #13328D; color: #fff; transform: scale(1.08); }

        a.tw-leist-related { display: flex; flex-direction: column; align-items: flex-start; }
        .tw-leist-related .chip { white-space: normal; margin-bottom: 18px; }
        .tw-leist-related .link-arrow { margin-top: auto; padding-top: 20px; }

        .tw-leist-ctawrap { background: #fff; padding: 0 clamp(12px, 2vw, 24px) clamp(12px, 2vw, 24px); }
        .tw-leist-cta { border-radius: clamp(24px, 3vw, 40px); padding: clamp(64px, 9vw, 136px) 0; text-align: center; background: linear-gradient(135deg, #0B1230 0%, #13328D 55%, #2A52D8 120%); }
        .tw-leist-cta-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; }
        @media (max-width: 640px) { .tw-leist-cta-actions .btn { width: 100%; } }
      `}</style>
      <Navbar />
      <main>

        {/* ① Hero */}
        <PageHero
          eyebrow={data.hero.badge}
          title={
            <span className="tw-leist-title">
              {data.hero.h1} <span className="serif text-gradient">{data.hero.h1Purple}</span>
            </span>
          }
          lead={data.hero.description}
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Leistungen', href: '/leistungen' }, { label: data.hero.breadcrumb }]}
          aside={
            data.hero.imageUrl ? (
              <div className="tw-leist-heroimg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={data.hero.imageUrl} alt={data.hero.imageAlt} loading="eager" />
              </div>
            ) : undefined
          }
        >
          <Link href="/anfrage" className="btn btn-light">
            Jetzt anfragen <ArrowRight size={17} className="arrow" aria-hidden="true" />
          </Link>
        </PageHero>

        {/* ② Kennzahlen */}
        {data.stats && data.stats.length > 0 && (
          <section className="tw-leist-statwrap">
            <div className="shell">
              <div className="tw-leist-stats" data-n={data.stats.length}>
                {data.stats.map((stat, i) => (
                  <div key={i} className="tw-leist-stat">
                    <div className="tw-leist-stat-val">{stat.value}</div>
                    <div className="tw-leist-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ③ Einleitung */}
        {data.introTitle && (
          <section className="section" style={{ background: '#fff' }}>
            <div className="shell">
              <div className="tw-leist-intro">
                <div>
                  <h2 className="h-section animate-on-scroll" style={{ fontSize: 'clamp(28px, 3.4vw, 46px)', marginBottom: '28px' }}>
                    {data.introTitle}
                  </h2>
                  <div className="tw-leist-intro-text animate-on-scroll" data-delay="1">
                    {data.intro?.map((para, i) => (
                      <p key={i} className="copy">{para}</p>
                    ))}
                  </div>
                </div>
                <div className="card card-paper sticky-col animate-on-scroll" data-delay="2">
                  <p className="eyebrow" style={{ margin: '0 0 22px' }}>Was das bedeutet für Sie</p>
                  <ul className="check-list">
                    {data.introChecks?.map((check, i) => (
                      <li key={i}>{check}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ④ Vorteile */}
        <section className="section section-paper" style={{ overflow: 'hidden' }}>
          <div className="fx-grid-light" />
          <div className="shell" style={{ position: 'relative' }}>
            <div style={{ marginBottom: 'clamp(36px, 5vw, 64px)' }}>
              <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Leistungen</span>
              <h2 className="h-section animate-on-scroll" data-delay="1">
                Was Sie davon <span className="serif text-navy">haben</span>
              </h2>
            </div>
            <div className="bento">
              {data.benefits.map((b, i) => {
                const Icon = icons[b.iconName] ?? Zap
                const span = data.benefits.length % 3 === 0 ? 'span-2' : 'span-3'
                return (
                  <div key={i} className={`card card-hover tw-leist-benefit animate-on-scroll ${span}`} data-delay={String((i % 3) + 1)}>
                    <div className="tw-leist-benefit-top">
                      <span className="icon-tile"><Icon size={24} aria-hidden="true" /></span>
                      <span className="tw-leist-benefit-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="h-card" style={{ marginBottom: '10px' }}>{b.title}</h3>
                    <p className="copy-sm">{b.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ⑤ Highlight — dark */}
        {data.splitHighlight && (() => {
          const HighlightIcon = icons[data.splitHighlight.icon] ?? Zap
          return (
            <section className="section dark-surface on-dark">
              <div className="fx fx-aurora" />
              <div className="fx fx-grid" />
              <div className="fx fx-grain" />
              <div className="shell">
                <div className="split split-even" style={{ alignItems: 'center' }}>
                  <div className="animate-on-scroll">
                    <span className="icon-tile tw-leist-quote-icon"><HighlightIcon size={30} aria-hidden="true" /></span>
                    <p className="tw-leist-quote text-gradient">{data.splitHighlight.quote}</p>
                  </div>
                  <div className="card-dark animate-on-scroll" data-delay="1">
                    <h3 className="h-sub" style={{ marginBottom: '16px' }}>{data.splitHighlight.h3}</h3>
                    <p className="copy" style={{ marginBottom: '28px' }}>{data.splitHighlight.text}</p>
                    <ul className="check-list">
                      {data.splitHighlight.checks.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )
        })()}

        {/* ⑥ Prozess */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div style={{ marginBottom: 'clamp(40px, 5vw, 72px)' }}>
              <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Unser Prozess</span>
              <h2 className="h-section animate-on-scroll" data-delay="1">
                So arbeiten <span className="serif text-navy">wir</span>
              </h2>
            </div>
            <div className="tw-leist-steps">
              {data.process.map((step, i) => (
                <div key={i} className="tw-leist-step animate-on-scroll" data-delay={String((i % 4) + 1)}>
                  <span className="tw-leist-step-dot">{step.num}</span>
                  <h3 className="h-card" style={{ marginBottom: '12px' }}>{step.title}</h3>
                  <p className="copy-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ⑦ FAQ */}
        <section className="section section-paper">
          <div className="shell">
            <div className="split">
              <div className="sticky-col">
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>FAQ</span>
                <h2 className="h-section animate-on-scroll" data-delay="1" style={{ marginBottom: '28px' }}>
                  Häufige <span className="serif text-navy">Fragen</span>
                </h2>
                <Link href="/kontakt" className="link-arrow animate-on-scroll" data-delay="2" style={{ minHeight: '44px' }}>
                  Eigene Frage stellen <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </Link>
              </div>
              <div className="animate-on-scroll" data-delay="1">
                <FaqAccordion items={data.faq} />
              </div>
            </div>
          </div>
        </section>

        {/* ⑧ Verwandte Leistungen */}
        {relatedSlugs.length > 0 && (
          <section className="section" style={{ background: '#fff' }}>
            <div className="shell">
              <div style={{ marginBottom: 'clamp(32px, 4vw, 56px)' }}>
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Das könnte Sie auch interessieren</span>
                <h2 className="h-section animate-on-scroll" data-delay="1">
                  Verwandte <span className="serif text-navy">Leistungen</span>
                </h2>
              </div>
              <div className="grid-3">
                {relatedSlugs.map((rSlug, i) => {
                  const rel = leistungenData[rSlug]
                  if (!rel) return null
                  return (
                    <Link key={rSlug} href={`/leistungen/${rSlug}`} className="card tw-leist-related animate-on-scroll" data-delay={String(i + 1)}>
                      <span className="chip">{rel.hero.badge}</span>
                      <h3 className="h-card" style={{ marginBottom: '10px' }}>
                        {rel.hero.h1} {rel.hero.h1Purple}
                      </h3>
                      <p className="copy-sm">
                        {rel.hero.description.slice(0, 100)}…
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
        )}

        {/* ⑨ CTA */}
        <section className="tw-leist-ctawrap">
          <div className="dark-surface on-dark tw-leist-cta">
            <div className="fx fx-aurora" />
            <div className="fx fx-grid" />
            <div className="fx fx-grain" />
            <div className="shell shell-narrow">
              <span className="chip animate-on-scroll" style={{ marginBottom: '28px' }}>Jetzt starten</span>
              <h2 className="h-display animate-on-scroll" data-delay="1" style={{ fontSize: 'clamp(36px, 5.6vw, 76px)', marginBottom: '24px' }}>
                {data.ctaTitle}
              </h2>
              <p className="lead animate-on-scroll" data-delay="2" style={{ marginBottom: '40px' }}>
                Kostenloses Erstgespräch — Antwort innerhalb von 24h.
              </p>
              <div className="tw-leist-cta-actions animate-on-scroll" data-delay="3">
                <Link href="/anfrage" className="btn btn-light">
                  Jetzt anfragen <ArrowRight size={17} className="arrow" aria-hidden="true" />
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
