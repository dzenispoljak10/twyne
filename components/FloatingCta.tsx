'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

export default function FloatingCta() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  // Appears once the visitor has scrolled past the first screen and hides again
  // near the end of the page, where the closing call to action and footer take over
  useEffect(() => {
    const handler = () => {
      const fromBottom = document.documentElement.scrollHeight - window.scrollY - window.innerHeight
      setVisible(window.scrollY > window.innerHeight * 0.8 && fromBottom > 900)
    }
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [pathname])

  if (pathname.startsWith('/admin') || pathname.startsWith('/anfrage') || pathname.startsWith('/upload')) return null

  return (
    <>
      <style>{`@media (max-width: 767px) { .floating-cta { display: none !important; } }`}</style>
      <Link
        href="/anfrage"
        className="floating-cta btn btn-primary btn-sm"
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '28px',
          zIndex: 999,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(16px)',
          pointerEvents: visible ? 'auto' : 'none',
        }}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
      >
        Projekt starten <ArrowUpRight size={16} className="arrow" />
      </Link>
    </>
  )
}
