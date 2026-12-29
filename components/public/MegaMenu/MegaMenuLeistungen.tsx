'use client'
import Link from 'next/link'
import { Globe, Layout, Code2, FileEdit, Sparkles, TrendingUp, Search, Mail, BarChart2, Users, FileText, ArrowRight, ArrowUpRight } from 'lucide-react'

const services = [
  { href: '/leistungen/webseiten', Icon: Globe, name: 'Webseiten & Design', desc: 'Moderne, schnelle Websites' },
  { href: '/leistungen/webapplikationen', Icon: Layout, name: 'Webapplikationen', desc: 'Komplexe Web-Plattformen' },
  { href: '/leistungen/software', Icon: Code2, name: 'Softwareentwicklung', desc: 'Individuelle Lösungen' },
  { href: '/leistungen/cms', Icon: FileEdit, name: 'CMS-Lösungen', desc: 'Inhalte selbst verwalten' },
  { href: '/leistungen/ki-beratung', Icon: Sparkles, name: 'KI-Beratung', desc: 'AI pragmatisch integrieren' },
  { href: '/leistungen/digitale-transformation', Icon: TrendingUp, name: 'Digitale Transformation', desc: 'Strategie bis Umsetzung' },
  { href: '/leistungen/seo', Icon: Search, name: 'SEO & Sichtbarkeit', desc: 'Google Seite 1 erreichen' },
]

const marketingServices = [
  { href: '/leistungen/email-marketing', Icon: Mail, name: 'E-Mail Marketing', desc: 'Newsletter & Automatisierung' },
  { href: '/leistungen/google-ads', Icon: BarChart2, name: 'Google Ads', desc: 'Bezahlte Suchanzeigen' },
  { href: '/leistungen/social-media', Icon: Users, name: 'Social Media', desc: 'Instagram, LinkedIn & mehr' },
  { href: '/leistungen/content-marketing', Icon: FileText, name: 'Content Marketing', desc: 'Blog & Inhalte die ranken' },
]

interface Props {
  isOpen: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  pathname: string
}

export default function MegaMenuLeistungen({ isOpen, onMouseEnter, onMouseLeave, pathname }: Props) {
  return (
    <div
      className="tw-mml"
      data-open={isOpen}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-hidden={!isOpen}
    >
      <style>{`
        .tw-mml {
          position: fixed; top: 68px; left: 0; right: 0; z-index: 999;
          background: #ffffff;
          border-top: 1px solid #E4E7F0;
          border-radius: 0 0 32px 32px;
          box-shadow: 0 50px 90px -40px rgba(6, 10, 28, 0.45), 0 1px 0 rgba(6, 10, 28, 0.04);
          max-height: calc(100vh - 68px); overflow-y: auto;
          opacity: 0; transform: translateY(-10px); visibility: hidden; pointer-events: none;
          transition: opacity 0.25s ease, transform 0.3s cubic-bezier(.2,.7,.2,1), visibility 0s linear 0.3s;
        }
        .tw-mml[data-open="true"] {
          opacity: 1; transform: translateY(0); visibility: visible; pointer-events: auto;
          transition: opacity 0.25s ease, transform 0.3s cubic-bezier(.2,.7,.2,1), visibility 0s;
        }
        .tw-mml-inner {
          max-width: 1280px; margin: 0 auto; padding: 28px clamp(16px, 4vw, 40px) 32px;
          display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 32px; align-items: stretch;
        }
        .tw-mml-label { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #9AA1B5; padding: 0 12px; margin: 0 0 8px; }
        .tw-mml-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; }
        .tw-mml-sep { height: 1px; background: #E4E7F0; margin: 16px 12px; }
        .tw-mml-item {
          display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 10px 12px;
          border-radius: 16px; text-decoration: none;
          transition: background 0.2s ease;
        }
        .tw-mml-item:hover { background: #F5F6FA; }
        .tw-mml-item[data-active="true"] { background: rgba(19, 50, 141, 0.07); }
        .tw-mml-item .icon-tile { width: 44px; height: 44px; border-radius: 14px; transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease; }
        .tw-mml-item:hover .icon-tile, .tw-mml-item[data-active="true"] .icon-tile { background: #13328D; border-color: #13328D; color: #ffffff; }
        .tw-mml-text { min-width: 0; display: block; }
        .tw-mml-name { display: block; font-size: 15px; font-weight: 700; letter-spacing: -0.015em; color: #060A1C; line-height: 1.3; }
        .tw-mml-item[data-active="true"] .tw-mml-name { color: #13328D; }
        .tw-mml-desc { display: block; font-size: 13px; color: #5C6378; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .tw-mml-go { margin-left: auto; flex-shrink: 0; color: #13328D; opacity: 0; transform: translate(-4px, 4px); transition: opacity 0.2s ease, transform 0.25s cubic-bezier(.2,.7,.2,1); }
        .tw-mml-item:hover .tw-mml-go { opacity: 1; transform: translate(0, 0); }

        .tw-mml-side {
          position: relative; overflow: hidden; border-radius: 24px; padding: 26px;
          display: flex; flex-direction: column; color: #ffffff;
          background: linear-gradient(140deg, #0B1230 0%, #13328D 62%, #2A52D8 125%);
        }
        .tw-mml-side::before {
          content: ''; position: absolute; right: -90px; top: -90px; width: 260px; height: 260px; border-radius: 50%;
          background: radial-gradient(circle, rgba(143, 176, 255, 0.4) 0%, transparent 70%); pointer-events: none;
        }
        .tw-mml-side > * { position: relative; }
        .tw-mml-side-title { font-size: 24px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.15; color: #ffffff; margin: 18px 0 8px; }
        .tw-mml-side-text { font-size: 14px; line-height: 1.6; color: rgba(226, 232, 255, 0.78); margin: 0 0 16px; }
        .tw-mml-side .link-arrow { color: #ffffff; font-size: 14.5px; min-height: 44px; }
        .tw-mml-side-cta { margin-top: auto; padding-top: 18px; border-top: 1px solid rgba(255, 255, 255, 0.14); }
        .tw-mml-side-cta p { font-size: 13px; line-height: 1.55; color: rgba(226, 232, 255, 0.78); margin: 0 0 14px; }
        .tw-mml-side-cta .btn { width: 100%; }
        @media (max-width: 1099px) {
          .tw-mml-inner { grid-template-columns: minmax(0, 1fr) 270px; gap: 20px; }
          .tw-mml-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .tw-mml-item { min-height: 56px; padding: 6px 10px; }
          .tw-mml-desc { white-space: normal; }
          .tw-mml-go { display: none; }
        }
        @media (max-width: 767px) { .tw-mml { display: none; } }
      `}</style>

      <div className="tw-mml-inner">
        {/* Service rows */}
        <div>
          <p className="tw-mml-label">Leistungen</p>
          <div className="tw-mml-grid">
            {services.map(({ href, Icon, name, desc }) => (
              <Link key={href} href={href} className="tw-mml-item" data-active={pathname.startsWith(href)}>
                <span className="icon-tile" aria-hidden="true"><Icon size={20} /></span>
                <span className="tw-mml-text">
                  <span className="tw-mml-name">{name}</span>
                  <span className="tw-mml-desc">{desc}</span>
                </span>
                <ArrowUpRight size={16} className="tw-mml-go" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <div className="tw-mml-sep" />

          <p className="tw-mml-label">Marketing</p>
          <div className="tw-mml-grid">
            {marketingServices.map(({ href, Icon, name, desc }) => (
              <Link key={href} href={href} className="tw-mml-item" data-active={pathname.startsWith(href)}>
                <span className="icon-tile" aria-hidden="true"><Icon size={20} /></span>
                <span className="tw-mml-text">
                  <span className="tw-mml-name">{name}</span>
                  <span className="tw-mml-desc">{desc}</span>
                </span>
                <ArrowUpRight size={16} className="tw-mml-go" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        {/* Highlighted side column */}
        <div className="tw-mml-side">
          <svg width="44" height="44" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="12" cy="24" r="6" fill="rgba(255,255,255,0.9)" />
            <circle cx="24" cy="14" r="6" fill="rgba(255,255,255,0.7)" />
            <circle cx="24" cy="34" r="6" fill="rgba(255,255,255,0.7)" />
            <circle cx="36" cy="24" r="6" fill="rgba(255,255,255,0.5)" />
            <line x1="18" y1="24" x2="18" y2="14" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <line x1="18" y1="24" x2="18" y2="34" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <line x1="30" y1="14" x2="30" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <line x1="30" y1="34" x2="30" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          </svg>
          <p className="tw-mml-side-title">Unsere Leistungen</p>
          <p className="tw-mml-side-text">Von der Website bis zur KI-Integration — alles aus einer Hand.</p>
          <Link href="/leistungen" className="link-arrow">
            Alle Leistungen ansehen <ArrowRight size={16} className="arrow" aria-hidden="true" />
          </Link>

          <div className="tw-mml-side-cta">
            <p>Kostenloses Erstgespräch — in der Regel Antwort innerhalb 24h</p>
            <Link href="/anfrage" className="btn btn-light btn-sm">
              Jetzt anfragen <ArrowRight size={15} className="arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
