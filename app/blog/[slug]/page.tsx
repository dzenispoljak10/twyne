import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Calendar, Clock, ArrowLeft, ArrowRight, Tag } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import CtaSection from '@/components/public/CtaSection'

const posts = [
  {
    slug: 'ki-beratung-kmu-schweiz',
    datum: '15. März 2025',
    kategorie: 'KI-Beratung',
    titel: 'KI für KMU: Welche Tools sich für Schweizer Unternehmen wirklich lohnen',
    lesezeit: '8 min',
    inhalt: `
Künstliche Intelligenz ist längst kein Zukunftsthema mehr — sie verändert Arbeitsprozesse in Unternehmen jeder Grösse. Doch welche Tools lohnen sich wirklich für Schweizer KMU, und wo lauern die Fallstricke?

## Warum KMU jetzt handeln sollten

Die Einstiegshürde für KI-Tools ist in den letzten zwei Jahren dramatisch gesunken. Was früher ein Team von Datenwissenschaftlern und ein Millionenbudget erforderte, ist heute mit wenigen hundert Franken pro Monat zugänglich.

## Die wichtigsten KI-Tools für KMU

**1. ChatGPT / Claude für den Alltag**
Für Texterstellung, E-Mails, Übersetzungen und erste Analysen sind diese Tools unverzichtbar geworden. Der ROI ist sofort messbar.

**2. GitHub Copilot für Entwickler**
Für Unternehmen mit eigenem Entwicklungsteam: Bis zu 40% Produktivitätssteigerung im Code-Alltag.

**3. Midjourney / DALL-E für Marketing**
Marketingmaterialien, Produktbilder, Social-Media-Content — günstiger und schneller als klassische Bildagenturen.

## Worauf Sie achten sollten

Datenschutz ist ein zentrales Thema — besonders für Schweizer Unternehmen mit DSGVO-relevanten Daten. Prüfen Sie immer, wo Ihre Daten verarbeitet werden.

## Fazit

KI ist kein Hexenwerk. Mit den richtigen Tools und einer klaren Strategie können auch kleine Unternehmen sofort von KI profitieren.
    `,
  },
  {
    slug: 'next-js-vs-wordpress-2025',
    datum: '28. Februar 2025',
    kategorie: 'Webentwicklung',
    titel: 'Next.js vs. WordPress 2025: Was ist die richtige Wahl für Ihr Projekt?',
    lesezeit: '6 min',
    inhalt: `
Die Frage "WordPress oder Next.js?" stellen sich viele Unternehmen, wenn sie eine neue Website planen. Beide Technologien haben ihre Berechtigung — aber für sehr unterschiedliche Anwendungsfälle.

## WordPress: Die Stärken

WordPress dominiert seit Jahren den CMS-Markt mit über 40% Marktanteil. Der Grund: Einfache Bedienung, riesiges Plugin-Ökosystem und viele verfügbare Entwickler.

**Wann WordPress die richtige Wahl ist:**
- Redaktionell geprägter Content
- Budget unter CHF 10'000
- Team ohne technisches Background

## Next.js: Die Stärken

Next.js ist ein React-Framework, das sich für komplexe, hochperformante Anwendungen eignet.

**Wann Next.js die richtige Wahl ist:**
- Web-Apps mit komplexer Logik
- Hohe Performance-Anforderungen
- Langfristige Skalierbarkeit

## Unser Fazit

Für einfache Marketingseiten kann WordPress eine valide Wahl sein. Für alles, was über eine Broschüren-Website hinausgeht, empfehlen wir Next.js.
    `,
  },
  {
    slug: 'seo-technische-grundlagen',
    datum: '10. Februar 2025',
    kategorie: 'SEO',
    titel: 'Technisches SEO 2025: Die Grundlagen die jede Webseite braucht',
    lesezeit: '10 min',
    inhalt: `
Technisches SEO ist die Basis jeder erfolgreichen SEO-Strategie. Ohne solide technische Grundlage verpuffen alle Content-Massnahmen.

## Core Web Vitals 2025

Google misst die Qualität Ihrer Webseite mit drei Metriken:

**Largest Contentful Paint (LCP)**: Wie schnell lädt das grösste sichtbare Element? Ziel: unter 2.5 Sekunden.

**Interaction to Next Paint (INP)**: Wie reaktionsschnell ist die Seite? Ziel: unter 200ms.

**Cumulative Layout Shift (CLS)**: Verschieben sich Elemente beim Laden? Ziel: unter 0.1.

## Crawlability

Stellen Sie sicher, dass Suchmaschinen Ihre Seite vollständig crawlen können:
- Robots.txt korrekt konfiguriert
- Sitemap vorhanden und aktuell
- Keine Duplicate Content Probleme

## Strukturierte Daten

Schema.org Markup hilft Suchmaschinen, Ihre Inhalte zu verstehen und verbessert die Darstellung in den Suchergebnissen (Rich Snippets).

## Fazit

Technisches SEO ist kein einmaliges Projekt, sondern ein kontinuierlicher Prozess. Regelmässige Audits sind unerlässlich.
    `,
  },
]

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) return { title: 'Artikel nicht gefunden' }
  return {
    title: post.titel,
    description: post.inhalt.substring(0, 160),
  }
}

/** Renders the **bold** markers of the post text as <strong>. */
function renderInline(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))
}

/** Turns one text block of a post into a heading, list or paragraph. */
function renderBlock(block: string, key: number) {
  if (block.startsWith('## ')) {
    return <h2 key={key}>{block.replace('## ', '')}</h2>
  }
  const lines = block.split('\n')
  const out: React.ReactNode[] = []
  let text: string[] = []
  let items: string[] = []
  const flushText = () => {
    if (text.length === 0) return
    out.push(
      <p key={`p-${out.length}`}>
        {text.map((line, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {renderInline(line)}
          </span>
        ))}
      </p>
    )
    text = []
  }
  const flushItems = () => {
    if (items.length === 0) return
    out.push(
      <ul key={`ul-${out.length}`}>
        {items.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>
    )
    items = []
  }
  for (const line of lines) {
    if (line.startsWith('- ')) {
      flushText()
      items.push(line.replace('- ', ''))
    } else {
      flushItems()
      text.push(line)
    }
  }
  flushText()
  flushItems()
  return <div key={key}>{out}</div>
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) notFound()

  // Titles follow the pattern "Topic: statement" — the topic becomes the serif accent
  const colon = post.titel.indexOf(': ')
  const titelAccent = colon > 0 ? post.titel.slice(0, colon + 1) : null
  const titelRest = colon > 0 ? post.titel.slice(colon + 2) : post.titel
  const weitere = posts.filter((p) => p.slug !== post.slug)

  return (
    <>
      <style>{`
        .tw-post-title { display: block; font-size: 0.74em; line-height: 1.06; }
        .tw-post-hero-meta { display: flex; flex-wrap: wrap; gap: 10px; }
        .tw-post-layout { display: grid; grid-template-columns: 1fr; gap: clamp(32px, 5vw, 80px); }
        @media (min-width: 1024px) { .tw-post-layout { grid-template-columns: 260px minmax(0, 720px); justify-content: center; } .tw-post-side { position: sticky; top: 110px; align-self: start; } }
        .tw-post-side dl { margin: 0 0 24px; display: grid; gap: 0; border-top: 1px solid #E4E7F0; }
        .tw-post-side dl > div { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid #E4E7F0; }
        .tw-post-side dt { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: #5C6378; }
        .tw-post-side dd { margin: 0; font-size: 14px; font-weight: 700; color: #060A1C; text-align: right; }
        .tw-post-back { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 15px; font-weight: 700; color: #13328D; text-decoration: none; }
        .tw-post-back svg { transition: transform 0.25s cubic-bezier(.2,.7,.2,1); }
        .tw-post-back:hover svg { transform: translateX(-4px); }
        .tw-post-body { font-size: clamp(17px, 1.3vw, 18.5px); }
        .tw-post-body > :first-child, .tw-post-body > div:first-child > p:first-child { font-size: clamp(19px, 1.7vw, 23px); line-height: 1.6; color: #060A1C; font-weight: 500; }
        .tw-post-body ul { list-style: none; padding-left: 0; }
        .tw-post-body li { position: relative; padding-left: 26px; }
        .tw-post-body li::before { content: ''; position: absolute; left: 4px; top: 0.72em; width: 8px; height: 8px; border-radius: 50%; background: #3D6BFF; box-shadow: 0 0 0 4px rgba(61,107,255,0.16); }
        @media (max-width: 1023px) { .tw-post-side { order: 2; } }
        .tw-post-more { display: flex !important; flex-direction: column; min-height: 100%; }
        .tw-post-more .h-sub { transition: color 0.25s ease; margin: 20px 0 0; }
        .tw-post-more:hover .h-sub { color: #13328D; }
        .tw-post-more-foot { margin-top: auto; padding-top: 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-size: 13.5px; font-weight: 600; color: #5C6378; }
        .tw-post-more-foot span { display: inline-flex; align-items: center; gap: 7px; }
        .tw-post-more-foot .tw-post-read { font-size: 15px; font-weight: 700; color: #13328D; }
        .tw-post-more .arrow { transition: transform 0.25s cubic-bezier(.2,.7,.2,1); }
        .tw-post-more:hover .arrow { transform: translateX(5px); }
      `}</style>
      <Navbar />
      <main>
        <PageHero
          eyebrow={post.kategorie}
          title={
            <span className="tw-post-title">
              {titelAccent && <><span className="serif text-gradient">{titelAccent}</span>{' '}</>}
              {titelRest}
            </span>
          }
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.kategorie }]}
        >
          <div className="tw-post-hero-meta">
            <span className="chip"><Calendar size={14} aria-hidden="true" />{post.datum}</span>
            <span className="chip"><Clock size={14} aria-hidden="true" />{post.lesezeit} Lesezeit</span>
          </div>
        </PageHero>

        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div className="tw-post-layout">
              <aside className="tw-post-side">
                <dl>
                  <div>
                    <dt><Tag size={14} aria-hidden="true" />Kategorie</dt>
                    <dd>{post.kategorie}</dd>
                  </div>
                  <div>
                    <dt><Calendar size={14} aria-hidden="true" />Datum</dt>
                    <dd>{post.datum}</dd>
                  </div>
                  <div>
                    <dt><Clock size={14} aria-hidden="true" />Lesezeit</dt>
                    <dd>{post.lesezeit}</dd>
                  </div>
                </dl>
                <Link href="/blog" className="tw-post-back">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Zurück zum Blog
                </Link>
              </aside>

              <article className="prose-tw tw-post-body">
                {post.inhalt.trim().split('\n\n').map((para, i) => renderBlock(para, i))}
              </article>
            </div>
          </div>
        </section>

        {weitere.length > 0 && (
          <section className="section section-paper">
            <div className="shell">
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', marginBottom: 'clamp(32px, 4vw, 56px)' }}>
                <div>
                  <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Blog</span>
                  <h2 className="h-section animate-on-scroll" data-delay="1">
                    Weitere <span className="serif text-navy">Artikel</span>
                  </h2>
                </div>
                <Link href="/blog" className="link-arrow animate-on-scroll" data-delay="2" style={{ minHeight: '44px' }}>
                  Alle Artikel <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid-2">
                {weitere.map((w, i) => (
                  <Link key={w.slug} href={`/blog/${w.slug}`} className="card tw-post-more animate-on-scroll" data-delay={String(i + 1)}>
                    <div><span className="chip">{w.kategorie}</span></div>
                    <h3 className="h-sub">{w.titel}</h3>
                    <div className="tw-post-more-foot">
                      <span><Calendar size={14} aria-hidden="true" />{w.datum}</span>
                      <span className="tw-post-read">Lesen <ArrowRight size={16} className="arrow" aria-hidden="true" /></span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
