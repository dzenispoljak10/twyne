import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import CtaSection from '@/components/public/CtaSection'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Einblicke, Wissen und Tipps rund um Webentwicklung, KI, SEO und digitale Strategie von Twyne.',
}

const posts = [
  {
    slug: 'ki-beratung-kmu-schweiz',
    datum: '15. März 2025',
    kategorie: 'KI-Beratung',
    titel: 'KI für KMU: Welche Tools sich für Schweizer Unternehmen wirklich lohnen',
    excerpt: 'Künstliche Intelligenz ist kein Zukunftsthema mehr. Wir zeigen, welche KI-Tools für kleine und mittlere Unternehmen in der Schweiz sofort eingesetzt werden können — ohne riesiges Budget.',
    lesezeit: '8 min',
  },
  {
    slug: 'next-js-vs-wordpress-2025',
    datum: '28. Februar 2025',
    kategorie: 'Webentwicklung',
    titel: 'Next.js vs. WordPress 2025: Was ist die richtige Wahl für Ihr Projekt?',
    excerpt: 'WordPress oder modernes JavaScript-Framework? Wir analysieren die Vor- und Nachteile für verschiedene Anwendungsfälle und Unternehmenstypen.',
    lesezeit: '6 min',
  },
  {
    slug: 'seo-technische-grundlagen',
    datum: '10. Februar 2025',
    kategorie: 'SEO',
    titel: 'Technisches SEO 2025: Die Grundlagen die jede Webseite braucht',
    excerpt: 'Core Web Vitals, strukturierte Daten, Crawlability — was sind die technischen SEO-Faktoren, die 2025 den Unterschied machen.',
    lesezeit: '10 min',
  },
]

export default function BlogPage() {
  return (
    <>
      <style>{`
        .tw-blog-list { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 860px) { .tw-blog-list { grid-template-columns: repeat(2, 1fr); } .tw-blog-post[data-featured="true"] { grid-column: 1 / -1; } }
        .tw-blog-post { display: flex !important; flex-direction: column; overflow: hidden; padding: clamp(24px, 3vw, 40px); }
        .tw-blog-post::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 4px; background: linear-gradient(90deg, #13328D, #3D6BFF 60%, transparent); transform: scaleX(0); transform-origin: left; transition: transform 0.5s cubic-bezier(.2,.7,.2,1); }
        .tw-blog-post:hover::before { transform: scaleX(1); }
        .tw-blog-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: clamp(22px, 3vw, 36px); }
        .tw-blog-no { font-family: var(--font-serif); font-style: italic; font-size: clamp(40px, 4vw, 60px); line-height: 0.8; color: #13328D; opacity: 0.25; transition: opacity 0.35s ease; }
        .tw-blog-post:hover .tw-blog-no { opacity: 0.6; }
        .tw-blog-title { transition: color 0.25s ease; }
        .tw-blog-post:hover .tw-blog-title { color: #13328D; }
        .tw-blog-foot { margin-top: auto; padding-top: 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px 20px; }
        .tw-blog-meta { display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 13.5px; font-weight: 600; color: #5C6378; }
        .tw-blog-meta span { display: inline-flex; align-items: center; gap: 7px; }
        .tw-blog-read { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; color: #13328D; }
        .tw-blog-read .arrow { transition: transform 0.25s cubic-bezier(.2,.7,.2,1); }
        .tw-blog-post:hover .tw-blog-read .arrow { transform: translateX(5px); }
        @media (min-width: 860px) {
          .tw-blog-post[data-featured="true"] { padding: clamp(32px, 4vw, 56px); }
          .tw-blog-post[data-featured="true"] .tw-blog-main { display: grid; grid-template-columns: 7fr 5fr; gap: clamp(32px, 5vw, 72px); align-items: end; }
        }
      `}</style>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Blog"
          title={<>Einblicke & <span className="serif text-gradient">Wissen</span></>}
          lead="Praxiswissen rund um Webentwicklung, KI, SEO und digitale Strategie."
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
        />

        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div className="tw-blog-list">
              {posts.map((post, i) => {
                const featured = i === 0
                return (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="card tw-blog-post animate-on-scroll"
                    data-featured={featured ? 'true' : 'false'}
                    data-delay={featured ? undefined : String(i)}
                  >
                    <div className="tw-blog-top">
                      <span className="chip">{post.kategorie}</span>
                      <span className="tw-blog-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="tw-blog-main">
                      <h2 className={`tw-blog-title ${featured ? 'h-section' : 'h-sub'}`} style={featured ? { fontSize: 'clamp(28px, 3.6vw, 48px)' } : undefined}>
                        {post.titel}
                      </h2>
                      <p className={featured ? 'lead' : 'copy'} style={{ marginTop: featured ? undefined : '16px' }}>
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="tw-blog-foot">
                      <div className="tw-blog-meta">
                        <span><Calendar size={14} aria-hidden="true" />{post.datum}</span>
                        <span><Clock size={14} aria-hidden="true" />{post.lesezeit} Lesezeit</span>
                      </div>
                      <span className="tw-blog-read">
                        Lesen <ArrowRight size={16} className="arrow" aria-hidden="true" />
                      </span>
                    </div>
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
