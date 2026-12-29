'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, ChevronDown, ArrowRight, ArrowUpRight, Globe, Layout, Code2, FileEdit, Sparkles, TrendingUp, Search, Users, Calendar, Inbox, Zap } from 'lucide-react'

const subLinks = [
  { href: '/leistungen/webseiten', Icon: Globe, name: 'Webseiten & Design' },
  { href: '/leistungen/webapplikationen', Icon: Layout, name: 'Webapplikationen' },
  { href: '/leistungen/software', Icon: Code2, name: 'Softwareentwicklung' },
  { href: '/leistungen/cms', Icon: FileEdit, name: 'CMS-Lösungen' },
  { href: '/leistungen/ki-beratung', Icon: Sparkles, name: 'KI-Beratung' },
  { href: '/leistungen/digitale-transformation', Icon: TrendingUp, name: 'Digitale Transformation' },
  { href: '/leistungen/seo', Icon: Search, name: 'SEO & Sichtbarkeit' },
]

interface Props {
  isOpen: boolean
  onClose: () => void
  pathname: string
}

function Logo() {
  return (
    <Image
      src="/twyne-logo-white.png"
      alt="Twyne"
      width={1521}
      height={471}
      style={{ height: '34px', width: 'auto', display: 'block' }}
    />
  )
}

const produktLinks = [
  { href: '/produkte/club', Icon: Users, name: 'twyne Club' },
  { href: '/produkte/table', Icon: Calendar, name: 'twyne Table' },
  { href: '/produkte/desk', Icon: Inbox, name: 'twyne Desk' },
  { href: '/produkte/flow', Icon: Zap, name: 'twyne Flow' },
]

const mainLinks = [
  { href: '/projekte', label: 'Projekte' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/kontakt', label: 'Kontakt' },
]

export default function MobileMenu({ isOpen, onClose, pathname }: Props) {
  const [leistungenOpen, setLeistungenOpen] = useState(false)
  const [produkteOpen, setProdukteOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  return (
    <div
      className="tw-mob dark-surface on-dark"
      data-open={isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!isOpen}
    >
      <style>{`
        .tw-mob {
          position: fixed; inset: 0; z-index: 1001;
          display: flex; flex-direction: column;
          height: 100vh; height: 100dvh;
          opacity: 0; transform: translateY(-12px); visibility: hidden; pointer-events: none;
          transition: opacity 0.3s ease, transform 0.35s cubic-bezier(.2,.7,.2,1), visibility 0s linear 0.35s;
        }
        .tw-mob[data-open="true"] {
          opacity: 1; transform: translateY(0); visibility: visible; pointer-events: auto;
          transition: opacity 0.3s ease, transform 0.35s cubic-bezier(.2,.7,.2,1), visibility 0s;
        }
        .tw-mob-head { flex-shrink: 0; height: 68px; padding: 0 clamp(16px, 4vw, 40px); display: flex; align-items: center; justify-content: space-between; }
        .tw-mob-close {
          width: 46px; height: 46px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
          color: #ffffff; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.16); cursor: pointer;
          transition: background 0.2s ease, transform 0.3s cubic-bezier(.2,.7,.2,1);
        }
        .tw-mob-close:hover { background: rgba(255, 255, 255, 0.16); transform: rotate(90deg); }
        .tw-mob-nav { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 12px clamp(20px, 5vw, 40px) 24px; }
        .tw-mob-row { border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
        .tw-mob-link {
          width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px;
          min-height: 68px; padding: 14px 0; background: none; border: 0; cursor: pointer; text-align: left; text-decoration: none;
          font: inherit; font-size: clamp(28px, 8vw, 36px); font-weight: 800; letter-spacing: -0.035em; line-height: 1.1;
          color: #ffffff; transition: color 0.2s ease;
        }
        .tw-mob-link[data-active="true"] { color: #8FB0FF; }
        .tw-mob-link svg { flex-shrink: 0; color: rgba(226, 232, 255, 0.5); transition: transform 0.3s cubic-bezier(.2,.7,.2,1), color 0.2s ease; }
        .tw-mob-link[aria-expanded="true"] svg { transform: rotate(180deg); color: #ffffff; }
        a.tw-mob-link:hover svg { transform: translate(3px, -3px); color: #ffffff; }
        .tw-mob-sub { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.35s cubic-bezier(.2,.7,.2,1); }
        .tw-mob-sub[data-open="true"] { grid-template-rows: 1fr; }
        .tw-mob-sub > div { overflow: hidden; visibility: hidden; transition: visibility 0s linear 0.35s; }
        .tw-mob-sub[data-open="true"] > div { visibility: visible; transition: visibility 0s; }
        .tw-mob-sublist { display: grid; gap: 2px; padding: 2px 0 18px; }
        .tw-mob-sublink {
          display: flex; align-items: center; gap: 14px; min-height: 52px; padding: 6px 8px; border-radius: 16px;
          font-size: 16.5px; font-weight: 600; letter-spacing: -0.01em; color: rgba(236, 240, 255, 0.86); text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .tw-mob-sublink:hover { background: rgba(255, 255, 255, 0.06); color: #ffffff; }
        .tw-mob-sublink[data-active="true"] { background: rgba(143, 176, 255, 0.14); color: #ffffff; }
        .tw-mob-sublink .icon-tile { width: 40px; height: 40px; border-radius: 12px; }
        .tw-mob-all { min-height: 48px; padding: 0 8px; margin-top: 4px; }
        .tw-mob-foot { flex-shrink: 0; padding: 16px clamp(20px, 5vw, 40px) calc(20px + env(safe-area-inset-bottom, 0px)); border-top: 1px solid rgba(255, 255, 255, 0.1); background: rgba(6, 10, 28, 0.6); }
        .tw-mob-foot .btn { width: 100%; min-height: 56px; font-size: 16px; }
      `}</style>
      <div className="fx fx-aurora" />
      <div className="fx fx-grain" />

      {/* Header */}
      <div className="tw-mob-head">
        <Link href="/" onClick={onClose} aria-label="Twyne Startseite">
          <Logo />
        </Link>
        <button type="button" onClick={onClose} className="tw-mob-close" aria-label="Menu schliessen">
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      {/* Nav links */}
      <nav className="tw-mob-nav" aria-label="Mobile Navigation">
        {/* Leistungen with expand */}
        <div className="tw-mob-row">
          <button
            type="button"
            className="tw-mob-link"
            data-active={pathname.startsWith('/leistungen')}
            aria-expanded={leistungenOpen}
            aria-controls="tw-mob-leistungen"
            onClick={() => setLeistungenOpen(!leistungenOpen)}
          >
            Leistungen
            <ChevronDown size={24} aria-hidden="true" />
          </button>
          <div className="tw-mob-sub" id="tw-mob-leistungen" data-open={leistungenOpen}>
            <div>
              <div className="tw-mob-sublist">
                {subLinks.map(({ href, Icon, name }) => (
                  <Link key={href} href={href} onClick={onClose} className="tw-mob-sublink" data-active={pathname.startsWith(href)}>
                    <span className="icon-tile" aria-hidden="true"><Icon size={18} /></span>
                    {name}
                  </Link>
                ))}
                <Link href="/leistungen" onClick={onClose} className="link-arrow tw-mob-all">
                  Alle Leistungen ansehen <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Produkte with expand */}
        <div className="tw-mob-row">
          <button
            type="button"
            className="tw-mob-link"
            data-active={pathname.startsWith('/produkte')}
            aria-expanded={produkteOpen}
            aria-controls="tw-mob-produkte"
            onClick={() => setProdukteOpen(!produkteOpen)}
          >
            Produkte
            <ChevronDown size={24} aria-hidden="true" />
          </button>
          <div className="tw-mob-sub" id="tw-mob-produkte" data-open={produkteOpen}>
            <div>
              <div className="tw-mob-sublist">
                {produktLinks.map(({ href, Icon, name }) => (
                  <Link key={href} href={href} onClick={onClose} className="tw-mob-sublink" data-active={pathname.startsWith(href)}>
                    <span className="icon-tile" aria-hidden="true"><Icon size={18} /></span>
                    {name}
                  </Link>
                ))}
                <Link href="/produkte" onClick={onClose} className="link-arrow tw-mob-all">
                  Alle Produkte ansehen <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {mainLinks.map(({ href, label }) => (
          <div key={href} className="tw-mob-row">
            <Link
              href={href}
              onClick={onClose}
              className="tw-mob-link"
              data-active={pathname === href || pathname.startsWith(href + '/')}
            >
              {label}
              <ArrowUpRight size={24} aria-hidden="true" />
            </Link>
          </div>
        ))}
      </nav>

      {/* Bottom CTA */}
      <div className="tw-mob-foot">
        <Link href="/anfrage" onClick={onClose} className="btn btn-light">
          Projekt starten <ArrowRight size={18} className="arrow" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
