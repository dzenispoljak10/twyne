import Link from 'next/link'
import { Users, Calendar, Inbox, Zap, ArrowRight } from 'lucide-react'
import { produkteData } from '@/lib/produkte-data'

const iconMap: Record<string, React.ElementType> = {
  club: Users,
  table: Calendar,
  desk: Inbox,
  flow: Zap,
}

export default function ProductsSection() {
  const produkte = Object.values(produkteData)

  return (
    <section className="section dark-surface on-dark">
      <div className="fx fx-aurora" />
      <div className="fx fx-grain" />
      <style>{`
        .tw-product { display: flex; flex-direction: column; overflow: hidden; }
        @media (min-width: 720px) { .tw-product { min-height: 300px; } }
        .tw-product::before { content: ''; position: absolute; left: 24px; right: 24px; top: 0; height: 2px; border-radius: 2px; background: linear-gradient(90deg, transparent, var(--accent), transparent); opacity: 0.55; transition: opacity 0.35s ease; }
        .tw-product:hover::before { opacity: 1; }
        .tw-product-icon { width: 52px; height: 52px; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 28px; color: #fff; background: color-mix(in srgb, var(--accent) 34%, transparent); border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent); }
        .tw-product-name { font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(226,232,255,0.5); margin-bottom: 10px; }
        .tw-product-more { margin-top: auto; padding-top: 24px; display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: #fff; }
        .tw-product-more .arrow { transition: transform 0.25s cubic-bezier(.2,.7,.2,1); }
        .tw-product:hover .tw-product-more .arrow { transform: translateX(4px); }
      `}</style>

      <div className="shell">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', marginBottom: 'clamp(36px, 5vw, 64px)' }}>
          <div>
            <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Unsere Produkte</span>
            <h2 className="h-section animate-on-scroll" data-delay="1" style={{ maxWidth: '640px' }}>
              Software, die einfach <span className="serif text-gradient">funktioniert</span>
            </h2>
          </div>
          <Link href="/produkte" className="link-arrow animate-on-scroll" data-delay="2">
            Alle Produkte ansehen <ArrowRight size={16} className="arrow" />
          </Link>
        </div>

        <div className="grid-4">
          {produkte.map((produkt, i) => {
            const Icon = iconMap[produkt.slug] ?? Zap
            return (
              <Link
                key={produkt.slug}
                href={`/produkte/${produkt.slug}`}
                className="card-dark tw-product animate-on-scroll"
                data-delay={String(i + 1)}
                style={{ ['--accent' as string]: produkt.color === '#13328D' ? '#3D6BFF' : produkt.color }}
              >
                <span className="tw-product-icon"><Icon size={22} /></span>
                <div className="tw-product-name">twyne {produkt.slug.charAt(0).toUpperCase() + produkt.slug.slice(1)}</div>
                <h3 className="h-card" style={{ marginBottom: '10px' }}>{produkt.hero.h1Purple}</h3>
                <p className="copy-sm">{produkt.hero.tagline}</p>
                <span className="tw-product-more">
                  Mehr erfahren <ArrowRight size={15} className="arrow" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
