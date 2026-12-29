import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const columns = [
  {
    title: 'Leistungen',
    links: [
      { href: '/leistungen/webseiten', label: 'Webseiten & Design' },
      { href: '/leistungen/webapplikationen', label: 'Webapplikationen' },
      { href: '/leistungen/software', label: 'Softwareentwicklung' },
      { href: '/leistungen/cms', label: 'CMS-Lösungen' },
      { href: '/leistungen/ki-beratung', label: 'KI-Beratung' },
      { href: '/leistungen/seo', label: 'SEO' },
      { href: '/leistungen/email-marketing', label: 'E-Mail Marketing' },
      { href: '/leistungen/google-ads', label: 'Google Ads' },
      { href: '/leistungen/social-media', label: 'Social Media' },
    ],
  },
  {
    title: 'Produkte',
    links: [
      { href: '/produkte/club', label: 'Twyne Club' },
      { href: '/produkte/table', label: 'Twyne Table' },
      { href: '/produkte/desk', label: 'Twyne Desk' },
      { href: '/produkte/flow', label: 'Twyne Flow' },
      { href: '/kurse', label: 'Twyne Academy' },
    ],
  },
  {
    title: 'Unternehmen',
    links: [
      { href: '/projekte', label: 'Projekte' },
      { href: '/ueber-uns', label: 'Über uns' },
      { href: '/kurse', label: 'Kurse' },
      { href: '/kontakt', label: 'Kontakt' },
      { href: '/anfrage', label: 'Anfrage stellen' },
      { href: '/impressum', label: 'Impressum' },
      { href: '/datenschutz', label: 'Datenschutz' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="dark-surface on-dark tw-footer">
      <div className="fx fx-grain" />
      <style>{`
        .tw-footer { padding-top: clamp(56px, 7vw, 96px); }
        .tw-footer-grid { display: grid; grid-template-columns: 1fr; gap: 40px; }
        @media (min-width: 640px) { .tw-footer-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .tw-footer-grid { grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 48px; } }
        .tw-footer h4 { font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(226,232,255,0.45); margin: 0 0 20px; }
        .tw-footer-link { display: block; font-size: 15px; font-weight: 500; color: rgba(236,240,255,0.72); text-decoration: none; margin-bottom: 12px; transition: color 0.2s ease, transform 0.2s ease; }
        .tw-footer-link:hover { color: #fff; transform: translateX(3px); }
        .tw-footer-mail { display: inline-flex; align-items: center; gap: 10px; font-size: clamp(22px, 2.4vw, 30px); font-weight: 800; letter-spacing: -0.03em; color: #fff; text-decoration: none; margin: 4px 0 24px; }
        .tw-footer-mail:hover { color: #8FB0FF; }
        .tw-footer-social { display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 999px; font-size: 14px; font-weight: 600; color: rgba(236,240,255,0.8); text-decoration: none; border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.04); transition: all 0.25s ease; }
        .tw-footer-social:hover { color: #fff; border-color: rgba(143,176,255,0.6); background: rgba(61,107,255,0.18); }
        .tw-footer-word { font-size: clamp(96px, 27vw, 420px); font-weight: 800; letter-spacing: -0.07em; line-height: 0.74; text-align: center; margin: clamp(40px, 6vw, 80px) 0 0; color: transparent; background: linear-gradient(180deg, rgba(143,176,255,0.22) 0%, rgba(143,176,255,0.02) 90%); -webkit-background-clip: text; background-clip: text; user-select: none; pointer-events: none; overflow: hidden; }
        .tw-footer-bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding: 24px 0; border-top: 1px solid rgba(255,255,255,0.1); font-size: 13px; color: rgba(226,232,255,0.45); }
        .tw-footer-bottom a { color: rgba(226,232,255,0.45); text-decoration: none; transition: color 0.2s ease; }
        .tw-footer-bottom a:hover { color: #fff; }
      `}</style>

      <div className="shell">
        <div className="tw-footer-grid">
          <div>
            <Image
              src="/twyne-logo-white.png"
              alt="Twyne"
              width={1521}
              height={471}
              style={{ height: '34px', width: 'auto', display: 'block', marginBottom: '24px' }}
            />
            <p className="copy-sm" style={{ maxWidth: '340px', marginBottom: '20px' }}>
              Digitalagentur für Schweizer Unternehmen. Webseiten, Apps, Software, KI & SEO.
            </p>
            <a href="mailto:info@twyne.ch" className="tw-footer-mail">
              info@twyne.ch <ArrowUpRight size={22} />
            </a>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <a href="https://www.instagram.com/twyne.ch" target="_blank" rel="noopener noreferrer" className="tw-footer-social">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                @twyne.ch
              </a>
              <a href="https://www.linkedin.com/company/twynech/" target="_blank" rel="noopener noreferrer" className="tw-footer-social">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((l) => (
                <Link key={l.href + l.label} href={l.href} className="tw-footer-link">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="tw-footer-word" aria-hidden="true">twyne</div>

        <div className="tw-footer-bottom">
          <span>© {new Date().getFullYear()} Twyne</span>
          <span style={{ display: 'inline-flex', gap: '20px' }}>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
