'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, ArrowUpRight } from 'lucide-react'
import MegaMenuLeistungen from './MegaMenuLeistungen'
import MegaMenuProdukte from './MegaMenuProdukte'
import MobileMenu from './MobileMenu'

const navLinks = [
  { href: '/projekte', label: 'Projekte' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/kontakt', label: 'Kontakt' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [leistungenOpen, setLeistungenOpen] = useState(false)
  const [produkteOpen, setProdukteOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const leistungenOpenTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const leistungenCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const produkteOpenTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const produkteCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => { setMobileOpen(false) }, [pathname])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLeistungenOpen(false)
        setProdukteOpen(false)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // ── Leistungen handlers ───────────────────────────────────────
  const handleLeistungenEnter = () => {
    if (leistungenCloseTimer.current) clearTimeout(leistungenCloseTimer.current)
    if (produkteOpenTimer.current) clearTimeout(produkteOpenTimer.current)
    if (produkteCloseTimer.current) clearTimeout(produkteCloseTimer.current)
    setProdukteOpen(false)
    leistungenOpenTimer.current = setTimeout(() => setLeistungenOpen(true), 150)
  }
  const handleLeistungenMenuEnter = () => {
    if (leistungenCloseTimer.current) clearTimeout(leistungenCloseTimer.current)
  }
  const handleLeistungenLeave = () => {
    if (leistungenOpenTimer.current) clearTimeout(leistungenOpenTimer.current)
    if (leistungenCloseTimer.current) clearTimeout(leistungenCloseTimer.current)
    leistungenCloseTimer.current = setTimeout(() => setLeistungenOpen(false), 300)
  }

  // ── Produkte handlers ─────────────────────────────────────────
  const handleProdukteEnter = () => {
    if (produkteCloseTimer.current) clearTimeout(produkteCloseTimer.current)
    if (leistungenOpenTimer.current) clearTimeout(leistungenOpenTimer.current)
    if (leistungenCloseTimer.current) clearTimeout(leistungenCloseTimer.current)
    setLeistungenOpen(false)
    produkteOpenTimer.current = setTimeout(() => setProdukteOpen(true), 150)
  }
  const handleProdukteMenuEnter = () => {
    if (produkteCloseTimer.current) clearTimeout(produkteCloseTimer.current)
  }
  const handleProdukteLeave = () => {
    if (produkteOpenTimer.current) clearTimeout(produkteOpenTimer.current)
    if (produkteCloseTimer.current) clearTimeout(produkteCloseTimer.current)
    produkteCloseTimer.current = setTimeout(() => setProdukteOpen(false), 300)
  }

  // ── Area leave (header boundary) ─────────────────────────────
  // Fires when mouse exits the sticky header. Both menus may still be
  // hovered (position:fixed panels below), so their onMouseEnter handlers
  // will cancel these timers before they fire.
  const handleAreaLeave = () => {
    if (leistungenOpenTimer.current) clearTimeout(leistungenOpenTimer.current)
    if (produkteOpenTimer.current) clearTimeout(produkteOpenTimer.current)
    // Clear before setting — prevents orphaned timers when button-leave
    // and header-leave both fire in quick succession
    if (leistungenCloseTimer.current) clearTimeout(leistungenCloseTimer.current)
    if (produkteCloseTimer.current) clearTimeout(produkteCloseTimer.current)
    leistungenCloseTimer.current = setTimeout(() => setLeistungenOpen(false), 300)
    produkteCloseTimer.current = setTimeout(() => setProdukteOpen(false), 300)
  }

  const isLeistungenActive = pathname.startsWith('/leistungen')
  const isProdukteActive = pathname.startsWith('/produkte')
  // Solid (light glass) once scrolled or while a menu is open. Over a dark hero
  // (any element with data-hero-dark on the page) the bar is transparent with
  // white content until then — handled in CSS via :has(), so there is no flash.
  const solid = scrolled || leistungenOpen || produkteOpen

  return (
    <>
      <style>{`
        .tw-nav {
          --nav-fg: #2B3147; --nav-fg-strong: #060A1C; --nav-active: #13328D; --nav-hover-bg: rgba(19,50,141,0.06); --nav-chevron: #9AA1B5;
          position: sticky; top: 0; left: 0; right: 0; z-index: 1000; height: 68px;
          background: rgba(255,255,255,0.82);
          -webkit-backdrop-filter: saturate(180%) blur(20px); backdrop-filter: saturate(180%) blur(20px);
          border-bottom: 1px solid rgba(228,231,240,0.9);
          transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .tw-nav[data-scrolled="true"] { box-shadow: 0 10px 30px -18px rgba(6,10,28,0.25); }
        .tw-nav .tw-logo-light { display: none; }
        body:has([data-hero-dark]) .tw-nav[data-solid="false"] {
          --nav-fg: rgba(236,240,255,0.82); --nav-fg-strong: #fff; --nav-active: #fff; --nav-hover-bg: rgba(255,255,255,0.1); --nav-chevron: rgba(236,240,255,0.5);
          background: transparent; border-bottom-color: transparent;
          -webkit-backdrop-filter: none; backdrop-filter: none;
        }
        body:has([data-hero-dark]) .tw-nav[data-solid="false"] .tw-logo-dark { display: none; }
        body:has([data-hero-dark]) .tw-nav[data-solid="false"] .tw-logo-light { display: block; }
        body:has([data-hero-dark]) .tw-nav[data-solid="false"] .tw-nav-cta { color: #060A1C; background: #fff; box-shadow: none; }

        .tw-nav-inner { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 4vw, 40px); height: 100%; display: flex; align-items: center; justify-content: space-between; }
        .tw-nav-link {
          display: flex; align-items: center; gap: 5px;
          font: inherit; font-size: 14.5px; font-weight: 600; letter-spacing: -0.01em;
          color: var(--nav-fg); padding: 9px 15px; border-radius: 999px;
          background: transparent; border: 0; cursor: pointer; text-decoration: none; white-space: nowrap;
          transition: color 0.2s ease, background 0.2s ease;
        }
        .tw-nav-link:hover, .tw-nav-link[data-open="true"] { color: var(--nav-fg-strong); background: var(--nav-hover-bg); }
        .tw-nav-link[data-active="true"] { color: var(--nav-active); }
        .tw-nav-link svg { color: var(--nav-chevron); transition: transform 0.3s ease; }
        .tw-nav-link[data-open="true"] svg { transform: rotate(180deg); }
        @media (max-width: 359px) { .tw-nav-cta { display: none; } }
        @media (min-width: 768px) and (max-width: 920px) { .tw-nav-link { padding: 9px 10px; font-size: 14px; } }
        .tw-nav-burger { padding: 10px; background: transparent; border: 0; cursor: pointer; color: var(--nav-fg-strong); align-items: center; border-radius: 12px; }
      `}</style>

      <header
        className="tw-nav"
        data-solid={solid}
        data-scrolled={scrolled}
        onMouseLeave={handleAreaLeave}
      >
        <div className="tw-nav-inner">
          {/* Logo */}
          <Link href="/" style={{ flexShrink: 0, textDecoration: 'none' }} aria-label="Twyne Startseite">
            <Image
              src="/twyne-logo.png"
              alt="Twyne"
              width={1521}
              height={471}
              priority
              className="tw-logo-dark"
              style={{ height: '34px', width: 'auto' }}
            />
            <Image
              src="/twyne-logo-white.png"
              alt=""
              width={1521}
              height={471}
              priority
              className="tw-logo-light"
              style={{ height: '34px', width: 'auto' }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center" style={{ gap: '2px' }} aria-label="Hauptnavigation">
            <button
              type="button"
              className="tw-nav-link"
              data-open={leistungenOpen}
              data-active={isLeistungenActive}
              aria-expanded={leistungenOpen}
              onMouseEnter={handleLeistungenEnter}
              onMouseLeave={handleLeistungenLeave}
              onClick={() => setLeistungenOpen(!leistungenOpen)}
            >
              Leistungen
              <ChevronDown size={14} />
            </button>

            <button
              type="button"
              className="tw-nav-link"
              data-open={produkteOpen}
              data-active={isProdukteActive}
              aria-expanded={produkteOpen}
              onMouseEnter={handleProdukteEnter}
              onMouseLeave={handleProdukteLeave}
              onClick={() => setProdukteOpen(!produkteOpen)}
            >
              Produkte
              <ChevronDown size={14} />
            </button>

            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
              return (
                <Link key={link.href} href={link.href} className="tw-nav-link" data-active={isActive}>
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right — CTA + Mobile toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link href="/anfrage" className="btn btn-primary btn-sm tw-nav-cta">
              Projekt starten <ArrowUpRight size={15} className="arrow" />
            </Link>

            <button
              type="button"
              className="flex md:hidden tw-nav-burger"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu öffnen"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Leistungen Mega Menu — position: fixed, top: 68px, no gap */}
      <MegaMenuLeistungen
        isOpen={leistungenOpen}
        onMouseEnter={handleLeistungenMenuEnter}
        onMouseLeave={handleLeistungenLeave}
        pathname={pathname}
      />

      {/* Produkte Mega Menu — position: fixed, top: 68px, no gap */}
      <MegaMenuProdukte
        isOpen={produkteOpen}
        onMouseEnter={handleProdukteMenuEnter}
        onMouseLeave={handleProdukteLeave}
        pathname={pathname}
      />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  )
}
