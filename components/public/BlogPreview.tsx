import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'

const posts = [
  {
    slug: 'ki-beratung-kmu-schweiz',
    datum: '15. März 2025',
    kategorie: 'KI-Beratung',
    titel: 'KI für KMU: Welche Tools sich für Schweizer Unternehmen wirklich lohnen',
    excerpt: 'Künstliche Intelligenz ist kein Zukunftsthema mehr. Wir zeigen, welche KI-Tools für kleine und mittlere Unternehmen in der Schweiz sofort eingesetzt werden können.',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=400&fit=crop&auto=format',
    alt: 'Künstliche Intelligenz und digitale Transformation',
  },
  {
    slug: 'next-js-vs-wordpress-2025',
    datum: '28. Februar 2025',
    kategorie: 'Webentwicklung',
    titel: 'Next.js vs. WordPress 2025: Was ist die richtige Wahl für Ihr Projekt?',
    excerpt: 'WordPress oder modernes JavaScript-Framework? Wir analysieren die Vor- und Nachteile für verschiedene Anwendungsfälle und Unternehmenstypen.',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop&auto=format',
    alt: 'Code auf einem Bildschirm',
  },
  {
    slug: 'seo-technische-grundlagen',
    datum: '10. Februar 2025',
    kategorie: 'SEO',
    titel: 'Technisches SEO 2025: Die Grundlagen die jede Webseite braucht',
    excerpt: 'Core Web Vitals, strukturierte Daten, Crawlability — was sind die technischen SEO-Faktoren, die 2025 den Unterschied machen.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&auto=format',
    alt: 'Business Strategie und Analyse',
  },
]

export default function BlogPreview() {
  return (
    <section className="section section-paper">
      <style>{`
        .tw-blogprev-card { display: flex !important; flex-direction: column; padding: 0; overflow: hidden; }
        .tw-blogprev-img { position: relative; aspect-ratio: 3 / 2; overflow: hidden; background: #0B1230; }
        .tw-blogprev-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.7s cubic-bezier(.2,.7,.2,1); }
        .tw-blogprev-card:hover .tw-blogprev-img img { transform: scale(1.06); }
        .tw-blogprev-img::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(6,10,28,0.35) 0%, rgba(6,10,28,0) 55%); }
        .tw-blogprev-tag { position: absolute; z-index: 1; top: 16px; left: 16px; font-size: 12px; font-weight: 700; color: #fff; background: rgba(19,50,141,0.82); border: 1px solid rgba(255,255,255,0.22); border-radius: 999px; padding: 6px 12px; backdrop-filter: blur(8px); }
        .tw-blogprev-body { display: flex; flex-direction: column; flex: 1; padding: clamp(20px, 2.2vw, 28px); }
        .tw-blogprev-body .h-card { transition: color 0.25s ease; }
        .tw-blogprev-card:hover .h-card { color: #13328D; }
        .tw-blogprev-excerpt { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .tw-blogprev-foot { margin-top: auto; padding-top: 22px; display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 13.5px; font-weight: 600; color: #5C6378; }
        .tw-blogprev-foot span { display: inline-flex; align-items: center; gap: 7px; }
        .tw-blogprev-foot .arrow { color: #13328D; transition: transform 0.25s cubic-bezier(.2,.7,.2,1); }
        .tw-blogprev-card:hover .arrow { transform: translateX(5px); }
      `}</style>
      <div className="shell">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', marginBottom: 'clamp(36px, 5vw, 64px)' }}>
          <div>
            <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Blog</span>
            <h2 className="h-section animate-on-scroll" data-delay="1">
              Einblicke & <span className="serif text-navy">Wissen</span>
            </h2>
          </div>
          <Link href="/blog" className="link-arrow animate-on-scroll" data-delay="2" style={{ minHeight: '44px' }}>
            Alle Artikel <ArrowRight size={16} className="arrow" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid-3">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card tw-blogprev-card animate-on-scroll"
              data-delay={String(i + 1)}
            >
              <div className="tw-blogprev-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.image} alt={post.alt} loading="lazy" />
                <span className="tw-blogprev-tag">{post.kategorie}</span>
              </div>

              <div className="tw-blogprev-body">
                <h3 className="h-card" style={{ marginBottom: '10px' }}>{post.titel}</h3>
                <p className="copy-sm tw-blogprev-excerpt">{post.excerpt}</p>
                <div className="tw-blogprev-foot">
                  <span><Calendar size={14} aria-hidden="true" />{post.datum}</span>
                  <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
