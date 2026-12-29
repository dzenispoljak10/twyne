import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/projects-data'
import ProjektCard from './ProjektCard'

export default function Projekte() {
  const featured = projects.filter((p) => p.featured).slice(0, 4)
  const items = featured.length > 0 ? featured : projects.slice(0, 4)
  const [lead, ...rest] = items
  const leadHasShot = lead.status === 'live' && !!lead.screenshotPath

  return (
    <section className="section" style={{ background: '#fff' }}>
      <style>{`
        .tw-lead { display: grid; grid-template-columns: 1fr; border-radius: 32px; overflow: hidden; text-decoration: none; color: #fff; background: #060A1C; position: relative; isolation: isolate; margin-bottom: 20px; transition: transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.4s ease; }
        .tw-lead:hover { transform: translateY(-4px); box-shadow: 0 50px 90px -50px rgba(19,50,141,0.8); }
        .tw-lead::before { content: ''; position: absolute; inset: 0; z-index: -1; background: radial-gradient(ellipse 70% 90% at 0% 0%, rgba(61,107,255,0.45) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 100% 100%, rgba(19,50,141,0.7) 0%, transparent 65%); }
        .tw-lead-text { padding: clamp(28px, 4vw, 56px); display: flex; flex-direction: column; }
        .tw-lead-visual { position: relative; padding: 0 clamp(20px, 3vw, 40px) 0 clamp(20px, 3vw, 40px); align-self: end; }
        .tw-lead-shot { position: relative; aspect-ratio: 16 / 10; }
        .tw-lead-visual .browser { border-bottom-left-radius: 0; border-bottom-right-radius: 0; border-bottom: 0; transition: transform 0.6s cubic-bezier(.2,.7,.2,1); transform-origin: 50% 100%; }
        .tw-lead:hover .tw-lead-visual .browser { transform: translateY(-8px) scale(1.015); }
        @media (min-width: 1024px) {
          .tw-lead { grid-template-columns: 5fr 7fr; min-height: 520px; }
          .tw-lead-visual { padding: clamp(40px, 5vw, 72px) 0 0 0; }
          .tw-lead-visual .browser { border-top-right-radius: 0; border-right: 0; }
        }
        .tw-lead-metrics { display: flex; flex-wrap: wrap; gap: 28px 40px; margin-top: auto; padding-top: 32px; }
        .tw-lead-metric b { display: block; font-size: clamp(26px, 2.6vw, 36px); font-weight: 800; letter-spacing: -0.04em; line-height: 1; }
        .tw-lead-metric span { display: block; margin-top: 8px; font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(226,232,255,0.55); }
        .tw-lead-go { display: inline-flex; align-items: center; gap: 10px; margin-top: 32px; font-size: 15px; font-weight: 700; color: #fff; }
        .tw-lead-go b { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 50%; background: #fff; color: #060A1C; transition: transform 0.3s cubic-bezier(.2,.7,.2,1); }
        .tw-lead:hover .tw-lead-go b { transform: rotate(45deg); }
      `}</style>

      <div className="shell">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', marginBottom: 'clamp(32px, 4vw, 56px)' }}>
          <div>
            <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Projekte</span>
            <h2 className="h-section animate-on-scroll" data-delay="1">
              Ausgewählte <span className="serif text-navy">Projekte</span>
            </h2>
          </div>
          <Link href="/projekte" className="link-arrow animate-on-scroll" data-delay="2">
            Alle Projekte ansehen <ArrowRight size={16} className="arrow" />
          </Link>
        </div>

        {/* Lead project */}
        <Link href={`/projekte/${lead.slug}`} className="tw-lead on-dark animate-on-scroll">
          <div className="tw-lead-text">
            <span className="chip chip-dot" style={{ alignSelf: 'flex-start', marginBottom: '24px' }}>
              {lead.status === 'live' ? 'Live' : 'Konzept'} · {lead.year}
            </span>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8FB0FF', margin: '0 0 12px' }}>
              {lead.branche}
            </p>
            <h3 className="h-sub" style={{ fontSize: 'clamp(30px, 3.6vw, 48px)', marginBottom: '16px' }}>{lead.name}</h3>
            <p className="lead" style={{ fontSize: '17px', maxWidth: '440px' }}>{lead.tagline}</p>

            {lead.metrics && lead.metrics.length > 0 && (
              <div className="tw-lead-metrics">
                {lead.metrics.map((m) => (
                  <div key={m.label} className="tw-lead-metric">
                    <b>{m.value}</b>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            )}

            <span className="tw-lead-go">
              Projekt ansehen <b><ArrowUpRight size={17} /></b>
            </span>
          </div>

          <div className="tw-lead-visual">
            <div className="browser">
              <div className="browser-bar">
                <i /><i /><i />
                {lead.liveUrl && <span>{lead.liveUrl.replace(/^https?:\/\/(www\.)?/, '')}</span>}
              </div>
              <div className="tw-lead-shot">
                <Image
                  src={leadHasShot ? (lead.screenshotPath as string) : lead.logoPath}
                  alt={`${lead.name} Screenshot`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 700px"
                  style={{ objectFit: leadHasShot ? 'cover' : 'contain', objectPosition: 'top' }}
                />
              </div>
            </div>
          </div>
        </Link>

        <div className="grid-3">
          {rest.map((p, i) => (
            <div key={p.slug} className="animate-on-scroll" data-delay={String((i % 3) + 1)}>
              <ProjektCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
