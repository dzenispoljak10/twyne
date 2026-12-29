'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Cookie, X } from 'lucide-react'

const STORAGE_KEY = 'twyne_cookie_consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const choice = localStorage.getItem(STORAGE_KEY)
      if (!choice) {
        const t = setTimeout(() => setVisible(true), 600)
        return () => clearTimeout(t)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  function decide(value: 'accepted' | 'rejected') {
    try {
      localStorage.setItem(STORAGE_KEY, value)
      localStorage.setItem(`${STORAGE_KEY}_at`, new Date().toISOString())
    } catch {}
    setVisible(false)
  }

  if (!mounted) return null

  return (
    <div
      className="tw-cookie"
      data-visible={visible}
      role="dialog"
      aria-live="polite"
      aria-label="Cookie-Einstellungen"
      aria-hidden={!visible}
    >
      <style>{`
        .tw-cookie {
          position: fixed; left: 24px; bottom: 24px; z-index: 1100;
          width: calc(100% - 48px); max-width: 440px;
          opacity: 0; transform: translateY(24px); visibility: hidden; pointer-events: none;
          transition: opacity 0.4s ease, transform 0.45s cubic-bezier(.2,.7,.2,1), visibility 0s linear 0.45s;
        }
        .tw-cookie[data-visible="true"] {
          opacity: 1; transform: translateY(0); visibility: visible; pointer-events: auto;
          transition: opacity 0.4s ease, transform 0.45s cubic-bezier(.2,.7,.2,1), visibility 0s;
        }
        .tw-cookie-card {
          position: relative; background: #ffffff; border: 1px solid #E4E7F0; border-radius: 24px; padding: 22px;
          box-shadow: 0 40px 80px -30px rgba(6, 10, 28, 0.45), 0 8px 24px -12px rgba(19, 50, 141, 0.25);
        }
        .tw-cookie-close {
          position: absolute; top: 8px; right: 8px; width: 44px; height: 44px; padding: 0;
          display: inline-flex; align-items: center; justify-content: center;
          background: transparent; border: 0; border-radius: 50%; cursor: pointer; color: #9AA1B5;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .tw-cookie-close:hover { background: #F5F6FA; color: #060A1C; }
        .tw-cookie-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; padding-right: 40px; }
        .tw-cookie-head .icon-tile { width: 40px; height: 40px; border-radius: 13px; }
        .tw-cookie-title { font-size: 17px; font-weight: 800; letter-spacing: -0.02em; color: #060A1C; margin: 0; }
        .tw-cookie-text { margin: 0 0 18px; font-size: 14px; }
        .tw-cookie-text a { color: #13328D; font-weight: 700; text-decoration: none; }
        .tw-cookie-text a:hover { text-decoration: underline; text-underline-offset: 3px; }
        .tw-cookie-actions { display: flex; gap: 10px; }
        .tw-cookie-actions .btn { flex: 1; min-height: 46px; }
        @media (max-width: 640px) {
          .tw-cookie { left: 12px; bottom: 12px; width: calc(100% - 24px); max-width: none; }
          .tw-cookie-card { padding: 18px; border-radius: 20px; }
        }
      `}</style>

      <div className="tw-cookie-card">
        <button
          type="button"
          onClick={() => decide('rejected')}
          className="tw-cookie-close"
          aria-label="Banner schliessen"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="tw-cookie-head">
          <span className="icon-tile" aria-hidden="true">
            <Cookie size={20} strokeWidth={2.2} />
          </span>
          <h2 className="tw-cookie-title">Cookies & Datenschutz</h2>
        </div>

        <p className="copy-sm tw-cookie-text">
          Wir verwenden Cookies, um die Website-Funktionalität sicherzustellen und unser Angebot zu verbessern. Details finden Sie in unserer{' '}
          <Link href="/datenschutz">Datenschutzerklärung</Link>
          .
        </p>

        <div className="tw-cookie-actions">
          <button type="button" onClick={() => decide('rejected')} className="btn btn-ghost btn-sm">
            Ablehnen
          </button>
          <button type="button" onClick={() => decide('accepted')} className="btn btn-primary btn-sm">
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  )
}
