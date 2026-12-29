'use client'
import Link from 'next/link'
import { Users, UtensilsCrossed, LayoutDashboard, Ticket, Package, ArrowRight, ArrowUpRight } from 'lucide-react'

interface Props {
  isOpen: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  pathname: string
}

const webApps = [
  {
    href: '/produkte/club',
    Icon: Users,
    name: 'Twyne Club',
    typ: 'Webapplikation',
    desc: 'Für Vereine & Verbände',
    iconBg: '#E0E7F5',
    iconColor: '#13328D',
  },
  {
    href: '/produkte/table',
    Icon: UtensilsCrossed,
    name: 'Twyne Table',
    typ: 'Webapplikation',
    desc: 'Für Restaurants & Cafés',
    iconBg: '#FEF9C3',
    iconColor: '#D97706',
  },
]

const desktopApps = [
  {
    href: '/produkte/desk',
    Icon: LayoutDashboard,
    name: 'Twyne Desk',
    typ: 'Windows & Mac',
    desc: 'Für KMU & Selbstständige',
    iconBg: '#DBEAFE',
    iconColor: '#1D4ED8',
  },
  {
    href: '/produkte/flow',
    Icon: Ticket,
    name: 'Twyne Flow',
    typ: 'Windows & Mac',
    desc: 'Für Events & Veranstaltungen',
    iconBg: '#D1FAE5',
    iconColor: '#059669',
  },
]

function ProduktLink({ href, Icon, name, typ, desc, iconBg, iconColor, isActive }: {
  href: string
  Icon: React.ElementType
  name: string
  typ: string
  desc: string
  iconBg: string
  iconColor: string
  isActive: boolean
}) {
  return (
    <Link href={href} className="tw-mmp-item" data-active={isActive}>
      {/* Product colours come from the data above */}
      <span className="tw-mmp-tile" style={{ background: iconBg, color: iconColor }} aria-hidden="true">
        <Icon size={24} />
      </span>
      <span className="tw-mmp-text">
        <span className="tw-mmp-name">
          {name}
          <span className="tw-mmp-typ">{typ}</span>
        </span>
        <span className="tw-mmp-desc">{desc}</span>
      </span>
      <ArrowUpRight size={17} className="tw-mmp-go" aria-hidden="true" />
    </Link>
  )
}

export default function MegaMenuProdukte({ isOpen, onMouseEnter, onMouseLeave, pathname }: Props) {
  return (
    <div
      className="tw-mmp"
      data-open={isOpen}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-hidden={!isOpen}
    >
      <style>{`
        .tw-mmp {
          position: fixed; top: 68px; left: 0; right: 0; z-index: 999;
          background: #ffffff;
          border-top: 1px solid #E4E7F0;
          border-radius: 0 0 32px 32px;
          box-shadow: 0 50px 90px -40px rgba(6, 10, 28, 0.45), 0 1px 0 rgba(6, 10, 28, 0.04);
          max-height: calc(100vh - 68px); overflow-y: auto;
          opacity: 0; transform: translateY(-10px); visibility: hidden; pointer-events: none;
          transition: opacity 0.25s ease, transform 0.3s cubic-bezier(.2,.7,.2,1), visibility 0s linear 0.3s;
        }
        .tw-mmp[data-open="true"] {
          opacity: 1; transform: translateY(0); visibility: visible; pointer-events: auto;
          transition: opacity 0.25s ease, transform 0.3s cubic-bezier(.2,.7,.2,1), visibility 0s;
        }
        .tw-mmp-inner {
          max-width: 1280px; margin: 0 auto; padding: 28px clamp(16px, 4vw, 40px) 32px;
          display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 32px; align-items: stretch;
        }
        .tw-mmp-label { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #9AA1B5; padding: 0 14px; margin: 0 0 8px; }
        .tw-mmp-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .tw-mmp-sep { height: 1px; background: #E4E7F0; margin: 16px 14px; }
        .tw-mmp-item {
          display: flex; align-items: center; gap: 16px; min-height: 88px; padding: 14px;
          border-radius: 20px; border: 1px solid transparent; text-decoration: none;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .tw-mmp-item:hover { background: #F5F6FA; border-color: #E4E7F0; }
        .tw-mmp-item[data-active="true"] { background: rgba(19, 50, 141, 0.07); border-color: rgba(19, 50, 141, 0.16); }
        .tw-mmp-tile { width: 56px; height: 56px; border-radius: 18px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; transition: transform 0.3s cubic-bezier(.2,.7,.2,1); }
        .tw-mmp-item:hover .tw-mmp-tile { transform: scale(1.06) rotate(-3deg); }
        .tw-mmp-text { min-width: 0; display: block; }
        .tw-mmp-name { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; font-size: 17px; font-weight: 700; letter-spacing: -0.02em; color: #060A1C; line-height: 1.3; }
        .tw-mmp-item[data-active="true"] .tw-mmp-name { color: #13328D; }
        .tw-mmp-typ { font-size: 11px; font-weight: 700; letter-spacing: 0.04em; color: #13328D; background: rgba(19, 50, 141, 0.06); border: 1px solid rgba(19, 50, 141, 0.14); border-radius: 999px; padding: 2px 9px; white-space: nowrap; }
        .tw-mmp-desc { display: block; margin-top: 3px; font-size: 13.5px; color: #5C6378; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .tw-mmp-go { margin-left: auto; flex-shrink: 0; color: #13328D; opacity: 0; transform: translate(-4px, 4px); transition: opacity 0.2s ease, transform 0.25s cubic-bezier(.2,.7,.2,1); }
        .tw-mmp-item:hover .tw-mmp-go { opacity: 1; transform: translate(0, 0); }

        .tw-mmp-side {
          position: relative; overflow: hidden; border-radius: 24px; padding: 26px;
          display: flex; flex-direction: column; color: #ffffff;
          background: linear-gradient(150deg, #060A1C 0%, #0B1230 55%, #13328D 130%);
        }
        .tw-mmp-side::before {
          content: ''; position: absolute; right: -90px; top: -90px; width: 260px; height: 260px; border-radius: 50%;
          background: radial-gradient(circle, rgba(61, 107, 255, 0.45) 0%, transparent 70%); pointer-events: none;
        }
        .tw-mmp-side > * { position: relative; }
        .tw-mmp-side-title { font-size: 24px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.15; color: #ffffff; margin: 18px 0 8px; }
        .tw-mmp-side-text { font-size: 14px; line-height: 1.6; color: rgba(226, 232, 255, 0.78); margin: 0 0 14px; }
        .tw-mmp-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
        .tw-mmp-chips .chip { padding: 4px 11px; font-size: 12px; }
        .tw-mmp-side .link-arrow { color: #ffffff; font-size: 14.5px; min-height: 44px; }
        .tw-mmp-side-cta { margin-top: auto; padding-top: 18px; border-top: 1px solid rgba(255, 255, 255, 0.14); }
        .tw-mmp-side-cta p { font-size: 13px; line-height: 1.55; color: rgba(226, 232, 255, 0.78); margin: 0 0 14px; }
        .tw-mmp-side-cta .btn { width: 100%; }
        @media (max-width: 1099px) {
          .tw-mmp-inner { grid-template-columns: minmax(0, 1fr) 270px; gap: 20px; }
          .tw-mmp-grid { grid-template-columns: 1fr; gap: 4px; }
          .tw-mmp-item { min-height: 68px; padding: 8px 12px; }
          .tw-mmp-tile { width: 46px; height: 46px; border-radius: 14px; }
        }
        @media (max-width: 767px) { .tw-mmp { display: none; } }
      `}</style>

      <div className="tw-mmp-inner">
        {/* Product rows */}
        <div>
          <p className="tw-mmp-label">Webapplikationen</p>
          <div className="tw-mmp-grid">
            {webApps.map((p) => (
              <ProduktLink key={p.href} {...p} isActive={pathname.startsWith(p.href)} />
            ))}
          </div>

          <div className="tw-mmp-sep" />

          <p className="tw-mmp-label">Desktop Software</p>
          <div className="tw-mmp-grid">
            {desktopApps.map((p) => (
              <ProduktLink key={p.href} {...p} isActive={pathname.startsWith(p.href)} />
            ))}
          </div>
        </div>

        {/* Highlighted side column */}
        <div className="tw-mmp-side on-dark">
          <Package size={44} strokeWidth={1.5} aria-hidden="true" />
          <p className="tw-mmp-side-title">Twyne Produkte</p>
          <p className="tw-mmp-side-text">Fertige Webapplikationen & Software — sofort einsatzbereit, Swiss-Made.</p>
          <div className="tw-mmp-chips">
            <span className="chip">Webapplikationen</span>
            <span className="chip">Desktop Software</span>
          </div>
          <Link href="/produkte" className="link-arrow">
            Alle Produkte ansehen <ArrowRight size={16} className="arrow" aria-hidden="true" />
          </Link>

          <div className="tw-mmp-side-cta">
            <p>Demo anfragen — kostenlos & innerhalb 24h Rückmeldung</p>
            <Link href="/anfrage" className="btn btn-light btn-sm">
              Demo anfragen <ArrowRight size={15} className="arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
