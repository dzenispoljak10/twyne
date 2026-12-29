import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export type Crumb = { label: string; href?: string }

type PageHeroProps = {
  /** Small label above the title, e.g. "Leistungen" */
  eyebrow?: string
  /** Page title (h1). Wrap one word in <span className="serif text-gradient">…</span> for the accent. */
  title: React.ReactNode
  /** Intro paragraph below the title */
  lead?: React.ReactNode
  /** Breadcrumb trail; the last entry is the current page */
  crumbs?: Crumb[]
  /** Buttons, chips or stats below the intro */
  children?: React.ReactNode
  align?: 'left' | 'center'
  /** Optional visual on the right (only with align="left"), e.g. a browser frame */
  aside?: React.ReactNode
}

/**
 * Dark page header used on all sub pages. Carries data-hero-dark, so the
 * navigation bar turns transparent with white content while it sits on top.
 */
export default function PageHero({ eyebrow, title, lead, crumbs, children, align = 'left', aside }: PageHeroProps) {
  const centered = align === 'center'
  return (
    <section className="dark-surface on-dark tw-pagehero" data-hero-dark>
      <div className="fx fx-aurora" />
      <div className="fx fx-grid" />
      <div className="fx fx-grain" />
      <style>{`
        .tw-pagehero { margin-top: -68px; padding: calc(68px + clamp(48px, 7vw, 104px)) 0 clamp(56px, 7vw, 104px); }
        .tw-pagehero-grid { display: grid; grid-template-columns: 1fr; gap: clamp(32px, 5vw, 72px); align-items: center; }
        @media (min-width: 1024px) { .tw-pagehero-grid[data-aside="true"] { grid-template-columns: 6fr 5fr; } }
        .tw-pagehero-body[data-center="true"] { text-align: center; margin-inline: auto; display: flex; flex-direction: column; align-items: center; }
        .tw-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: rgba(226,232,255,0.5); margin-bottom: 28px; }
        .tw-crumbs a { color: rgba(226,232,255,0.5); text-decoration: none; transition: color 0.2s ease; }
        .tw-crumbs a:hover { color: #fff; }
        .tw-crumbs span[aria-current] { color: rgba(236,240,255,0.9); }
        .tw-pagehero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 36px; }
        .tw-pagehero-body[data-center="true"] .tw-pagehero-actions { justify-content: center; }
      `}</style>

      <div className="shell">
        <div className="tw-pagehero-grid" data-aside={!!aside && !centered}>
          <div className="tw-pagehero-body" data-center={centered} style={{ maxWidth: centered ? '880px' : aside ? undefined : '920px' }}>
            {crumbs && crumbs.length > 0 && (
              <nav className="tw-crumbs fade-up" aria-label="Brotkrumen">
                {crumbs.map((c, i) => (
                  <span key={c.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    {i > 0 && <ChevronRight size={13} aria-hidden="true" />}
                    {c.href && i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                  </span>
                ))}
              </nav>
            )}
            {eyebrow && (
              <span className="eyebrow fade-up" style={{ marginBottom: '20px' }}>
                {eyebrow}
              </span>
            )}
            <h1 className="h-page fade-up-1" style={{ marginBottom: lead ? '24px' : 0 }}>
              {title}
            </h1>
            {lead && (
              <p className="lead fade-up-2" style={{ maxWidth: '680px' }}>
                {lead}
              </p>
            )}
            {children && <div className="tw-pagehero-actions fade-up-3">{children}</div>}
          </div>
          {aside && !centered && <div className="fade-up-3">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
