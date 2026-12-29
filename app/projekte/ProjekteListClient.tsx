'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Project, ProjectCategory } from '@/lib/projects-data'
import ProjektCard from '@/components/public/ProjektCard'

type Filter = 'Alle' | ProjectCategory

const filters: Filter[] = ['Alle', 'Website', 'E-Commerce', 'Webapp', 'Plattform', 'Software']

export default function ProjekteListClient({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>('Alle')

  const visible = useMemo(() => {
    if (active === 'Alle') return projects
    return projects.filter((p) => p.category === active)
  }, [active, projects])

  // Without a filter the first (newest) project is shown as a wide lead panel.
  const lead = active === 'Alle' ? visible[0] : undefined
  const rest = lead ? visible.slice(1) : visible
  const leadHasShot = !!lead && lead.status === 'live' && !!lead.screenshotPath

  return (
    <>
      <style>{`
        .tw-plist-filters { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: clamp(32px, 4vw, 56px); }
        .tw-plist-pill { display: inline-flex; align-items: center; gap: 10px; min-height: 46px; padding: 8px 10px 8px 20px; border-radius: 999px; border: 1px solid #D5DAE8; background: #fff; color: #060A1C; font: inherit; font-size: 14.5px; font-weight: 700; letter-spacing: -0.01em; cursor: pointer; white-space: nowrap; transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease, transform 0.25s cubic-bezier(.2,.7,.2,1), box-shadow 0.25s ease; }
        .tw-plist-pill:hover { border-color: #13328D; color: #13328D; transform: translateY(-2px); }
        .tw-plist-pill b { display: inline-flex; align-items: center; justify-content: center; min-width: 28px; height: 28px; padding: 0 8px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #F5F6FA; color: #5C6378; transition: background 0.25s ease, color 0.25s ease; }
        .tw-plist-pill[aria-pressed="true"] { color: #fff; border-color: transparent; background: linear-gradient(135deg, #2A52D8 0%, #13328D 55%, #0E2570 100%); box-shadow: 0 10px 30px -12px rgba(19,50,141,0.7); }
        .tw-plist-pill[aria-pressed="true"] b { background: rgba(255,255,255,0.18); color: #fff; }

        @keyframes twPlistIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .tw-plist-results > * { animation: twPlistIn 0.5s cubic-bezier(.2,.7,.2,1) both; }
        .tw-plist-grid > * { animation: twPlistIn 0.5s cubic-bezier(.2,.7,.2,1) both; }
        .tw-plist-grid > *:nth-child(3n+2) { animation-delay: 0.06s; }
        .tw-plist-grid > *:nth-child(3n) { animation-delay: 0.12s; }
        .tw-plist-empty { text-align: center; padding: clamp(40px, 6vw, 72px) 24px; }

        .tw-plist-lead { display: grid; grid-template-columns: 1fr; border-radius: 32px; overflow: hidden; text-decoration: none; color: #fff; background: #060A1C; position: relative; isolation: isolate; margin-bottom: 20px; transition: transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.4s ease; }
        .tw-plist-lead:hover { transform: translateY(-4px); box-shadow: 0 50px 90px -50px rgba(19,50,141,0.8); }
        .tw-plist-lead::before { content: ''; position: absolute; inset: 0; z-index: -1; background: radial-gradient(ellipse 70% 90% at 0% 0%, rgba(61,107,255,0.45) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 100% 100%, rgba(19,50,141,0.7) 0%, transparent 65%); }
        .tw-plist-lead-text { padding: clamp(28px, 4vw, 56px); display: flex; flex-direction: column; min-width: 0; }
        .tw-plist-lead-branche { font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #8FB0FF; margin: 0 0 12px; }
        .tw-plist-lead-visual { position: relative; padding: 0 clamp(20px, 3vw, 40px); align-self: end; min-width: 0; }
        .tw-plist-lead-shot { position: relative; aspect-ratio: 16 / 10; background: #fff; }
        .tw-plist-lead-visual .browser { border-bottom-left-radius: 0; border-bottom-right-radius: 0; border-bottom: 0; transition: transform 0.6s cubic-bezier(.2,.7,.2,1); transform-origin: 50% 100%; }
        .tw-plist-lead:hover .tw-plist-lead-visual .browser { transform: translateY(-8px) scale(1.015); }
        @media (min-width: 1024px) {
          .tw-plist-lead { grid-template-columns: 5fr 7fr; min-height: 520px; }
          .tw-plist-lead-visual { padding: clamp(40px, 5vw, 72px) 0 0 0; }
          .tw-plist-lead-visual .browser { border-top-right-radius: 0; border-right: 0; }
        }
        .tw-plist-lead-metrics { display: flex; flex-wrap: wrap; gap: 28px 40px; margin-top: auto; padding-top: 32px; }
        .tw-plist-lead-metric b { display: block; font-size: clamp(26px, 2.6vw, 36px); font-weight: 800; letter-spacing: -0.04em; line-height: 1; }
        .tw-plist-lead-metric span { display: block; margin-top: 8px; font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(226,232,255,0.55); }
        .tw-plist-lead-go { display: inline-flex; align-items: center; gap: 10px; margin-top: 32px; font-size: 15px; font-weight: 700; color: #fff; }
        .tw-plist-lead-go b { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 50%; background: #fff; color: #060A1C; transition: transform 0.3s cubic-bezier(.2,.7,.2,1); }
        .tw-plist-lead:hover .tw-plist-lead-go b { transform: rotate(45deg); }
        .tw-plist-more { display: none; flex-direction: column; justify-content: space-between; gap: 32px; height: 100%; min-height: 260px; padding: clamp(26px, 3vw, 44px); border-radius: 24px; text-decoration: none; color: #fff; position: relative; isolation: isolate; overflow: hidden; background: linear-gradient(135deg, #0B1230 0%, #13328D 60%, #2A52D8 130%); transition: transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.4s ease; }
        .tw-plist-more:hover { transform: translateY(-6px); box-shadow: 0 36px 70px -36px rgba(19,50,141,0.7); }
        .tw-plist-more-go { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 700; }
        .tw-plist-more-go b { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 50%; background: #fff; color: #060A1C; transition: transform 0.3s cubic-bezier(.2,.7,.2,1); }
        .tw-plist-more:hover .tw-plist-more-go b { transform: rotate(45deg); }
        @media (min-width: 720px) and (max-width: 1023px) { .tw-plist-fill[data-r2="1"] .tw-plist-more { display: flex; } }
        @media (min-width: 1024px) {
          .tw-plist-fill[data-r3="1"] { grid-column: span 2; }
          .tw-plist-fill[data-r3="1"] .tw-plist-more, .tw-plist-fill[data-r3="2"] .tw-plist-more { display: flex; }
        }
        .tw-plist-fill:not([data-r2="1"]):not([data-r3="1"]):not([data-r3="2"]) { display: none; }
        @media (max-width: 719px) { .tw-plist-fill { display: none; } }
        @media (min-width: 720px) and (max-width: 1023px) { .tw-plist-fill:not([data-r2="1"]) { display: none; } }
        @media (min-width: 1024px) { .tw-plist-fill[data-r3="0"] { display: none; } }
      `}</style>

      {/* Filter */}
      <div className="tw-plist-filters" role="group" aria-label="Projekte nach Kategorie filtern">
        {filters.map((f) => {
          const count = f === 'Alle' ? projects.length : projects.filter((p) => p.category === f).length
          return (
            <button
              key={f}
              type="button"
              className="tw-plist-pill"
              aria-pressed={active === f}
              onClick={() => setActive(f)}
            >
              {f}
              <b>{count}</b>
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <p className="copy tw-plist-empty">Keine Projekte in dieser Kategorie.</p>
      ) : (
        <div className="tw-plist-results" key={active} aria-live="polite">
          {lead && (
            <Link href={`/projekte/${lead.slug}`} className="tw-plist-lead on-dark">
              <div className="tw-plist-lead-text">
                <span
                  className={lead.status === 'live' ? 'chip chip-dot' : 'chip'}
                  style={{ alignSelf: 'flex-start', marginBottom: '24px' }}
                >
                  {lead.status === 'live' ? 'Live' : 'Konzept'} · {lead.year}
                </span>
                <p className="tw-plist-lead-branche">{lead.branche}</p>
                <h2 className="h-sub" style={{ fontSize: 'clamp(30px, 3.6vw, 48px)', marginBottom: '16px' }}>
                  {lead.name}
                </h2>
                <p className="lead" style={{ fontSize: '17px', maxWidth: '440px' }}>
                  {lead.tagline}
                </p>

                {lead.metrics && lead.metrics.length > 0 && (
                  <div className="tw-plist-lead-metrics">
                    {lead.metrics.map((m) => (
                      <div key={m.label} className="tw-plist-lead-metric">
                        <b>{m.value}</b>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                <span className="tw-plist-lead-go">
                  Projekt ansehen{' '}
                  <b aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </b>
                </span>
              </div>

              <div className="tw-plist-lead-visual">
                <div className="browser">
                  <div className="browser-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    {lead.liveUrl && <span>{lead.liveUrl.replace(/^https?:\/\/(www\.)?/, '')}</span>}
                  </div>
                  <div className="tw-plist-lead-shot">
                    <Image
                      src={leadHasShot ? (lead.screenshotPath as string) : lead.logoPath}
                      alt={leadHasShot ? `${lead.name} Screenshot` : `${lead.name} Logo`}
                      fill
                      sizes="(max-width: 1024px) 92vw, 700px"
                      style={{ objectFit: leadHasShot ? 'cover' : 'contain', objectPosition: leadHasShot ? 'top' : 'center' }}
                      priority
                    />
                  </div>
                </div>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="grid-3 tw-plist-grid">
              {rest.map((p) => (
                <div key={p.slug}>
                  <ProjektCard project={p} />
                </div>
              ))}
              <div className="tw-plist-fill" data-r3={String(rest.length % 3)} data-r2={String(rest.length % 2)}>
                <Link href="/anfrage" className="tw-plist-more on-dark">
                  <div>
                    <span className="chip" style={{ marginBottom: '20px' }}>Ihr Projekt</span>
                    <p className="h-sub">
                      Als Nächstes: <span className="serif text-gradient">Ihr</span> Projekt?
                    </p>
                  </div>
                  <span className="tw-plist-more-go">
                    Projekt anfragen{' '}
                    <b aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </b>
                  </span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}
