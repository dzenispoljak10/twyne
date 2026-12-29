'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const stats = [
  { value: '60', suffix: '+', label: 'Projekte' },
  { value: '8', suffix: '+', label: 'Jahre Erfahrung' },
  { value: '100', suffix: '%', label: 'Schweiz' },
]

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null)

  // Subtle tilt of the showcase following the pointer (desktop only, CSS variables)
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(7 - y * 4).toFixed(2)}deg`)
  }
  const handleLeave = () => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '7deg')
  }

  return (
    <section className="dark-surface on-dark tw-hero" data-hero-dark>
      <div className="fx fx-aurora" />
      <div className="fx fx-grid" />
      <div className="fx fx-grain" />

      <style>{`
        .tw-hero { margin-top: -68px; padding-top: calc(68px + clamp(36px, 4.5vw, 64px)); }
        .tw-hero-head { display: flex; flex-direction: column; align-items: center; text-align: center; }
        .tw-hero-head .lead { max-width: 640px; }
        .tw-hero-cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
        .tw-hero-stats { display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(28px, 5vw, 64px); }
        .tw-hero-stat-value { font-size: clamp(26px, 2.6vw, 34px); font-weight: 800; letter-spacing: -0.04em; line-height: 1; color: #fff; }
        .tw-hero-stat-value span { color: #8FB0FF; }
        .tw-hero-stat-label { margin-top: 8px; font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(226,232,255,0.5); }

        .tw-stage {
          --rx: 7deg; --ry: 0deg;
          position: relative;
          margin: clamp(36px, 4vw, 56px) auto 0;
          width: min(1120px, 92vw);
          perspective: 1800px;
          height: clamp(240px, 46vw, 560px);
        }
        .tw-stage-main {
          position: absolute; left: 50%; top: 0;
          width: 100%;
          transform: translateX(-50%) rotateX(var(--rx)) rotateY(var(--ry));
          transform-origin: 50% 0%;
          transition: transform 0.5s cubic-bezier(.2,.7,.2,1);
          z-index: 3;
        }
        .tw-stage-side {
          position: absolute; top: 9%;
          width: 62%;
          opacity: 0.5;
          filter: saturate(0.85);
          z-index: 1;
          display: none;
        }
        .tw-stage-left { left: -27%; transform: rotateY(24deg) rotateX(6deg); transform-origin: 100% 50%; }
        .tw-stage-right { right: -27%; transform: rotateY(-24deg) rotateX(6deg); transform-origin: 0% 50%; }
        @media (min-width: 1024px) { .tw-stage-side { display: block; } }
        .tw-shot { position: relative; aspect-ratio: 16 / 10; background: #0B1230; }
        .tw-stage-fade {
          position: absolute; left: -40vw; right: -40vw; bottom: -2px; height: 46%;
          background: linear-gradient(180deg, rgba(6,10,28,0) 0%, #060A1C 88%);
          z-index: 4; pointer-events: none;
        }
        .tw-stage-tag {
          position: absolute; left: 50%; bottom: clamp(18px, 4vw, 44px); transform: translateX(-50%);
          z-index: 5;
          display: inline-flex; align-items: center; gap: 12px;
          padding: 10px 12px 10px 18px;
          border-radius: 999px;
          background: rgba(11, 18, 48, 0.72);
          border: 1px solid rgba(255,255,255,0.16);
          backdrop-filter: blur(14px);
          color: #fff; text-decoration: none;
          font-size: 14px; font-weight: 600; white-space: nowrap;
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .tw-stage-tag:hover { border-color: rgba(143,176,255,0.6); background: rgba(19, 50, 141, 0.6); }
        .tw-stage-tag em { font-style: normal; color: rgba(226,232,255,0.6); font-weight: 500; }
        .tw-stage-tag b {
          display: inline-flex; align-items: center; justify-content: center;
          width: 30px; height: 30px; border-radius: 50%;
          background: #fff; color: #060A1C;
        }
        @media (max-width: 640px) {
          .tw-hero-cta .btn { width: 100%; }
          .tw-stage-tag em { display: none; }
        }
      `}</style>

      <div className="shell">
        <div className="tw-hero-head">
          <span className="chip chip-dot fade-up" style={{ marginBottom: '22px' }}>
            Digitalagentur · Schweiz
          </span>

          <h1 className="h-display fade-up-1" style={{ maxWidth: '1000px', marginBottom: '22px', fontSize: 'clamp(42px, 6.6vw, 92px)' }}>
            Wir bauen digitale Produkte, die <span className="serif text-gradient">wirken.</span>
          </h1>

          <p className="lead fade-up-2" style={{ marginBottom: '28px' }}>
            Twyne ist Ihre Digitalagentur in der Schweiz — spezialisiert auf Webseiten, Webapplikationen, Software
            und KI-Beratung für Schweizer KMU in der ganzen Schweiz.
          </p>

          <div className="tw-hero-cta fade-up-3" style={{ marginBottom: '36px' }}>
            <Link href="/anfrage" className="btn btn-light">
              Projekt starten <ArrowRight size={17} className="arrow" />
            </Link>
            <Link href="/projekte" className="btn btn-ghost-dark">
              Projekte ansehen
            </Link>
          </div>

          <div className="tw-hero-stats fade-up-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="tw-hero-stat-value">
                  {stat.value}
                  <span>{stat.suffix}</span>
                </div>
                <div className="tw-hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Showcase: real client work instead of a mock-up */}
      <div className="tw-stage fade-up-4" ref={stageRef} onMouseMove={handleMove} onMouseLeave={handleLeave}>
        <div className="tw-stage-side tw-stage-left" aria-hidden="true">
          <div className="browser">
            <div className="browser-bar"><i /><i /><i /></div>
            <div className="tw-shot">
              <Image src="/projekte/screenshots/swissbosnian-network.png" alt="" fill sizes="50vw" style={{ objectFit: 'cover', objectPosition: 'top' }} />
            </div>
          </div>
        </div>
        <div className="tw-stage-side tw-stage-right" aria-hidden="true">
          <div className="browser">
            <div className="browser-bar"><i /><i /><i /></div>
            <div className="tw-shot">
              <Image src="/projekte/screenshots/nobilis-tuning.png" alt="" fill sizes="50vw" style={{ objectFit: 'cover', objectPosition: 'top' }} />
            </div>
          </div>
        </div>

        <div className="tw-stage-main">
          <div className="browser">
            <div className="browser-bar">
              <i /><i /><i />
              <span>ernst-moser.ch</span>
            </div>
            <div className="tw-shot">
              <Image
                src="/projekte/screenshots/ernst-moser.png"
                alt="Website der Ernst Moser GmbH, umgesetzt von Twyne"
                fill
                priority
                sizes="(max-width: 1200px) 92vw, 1120px"
                style={{ objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
          </div>
        </div>

        <div className="tw-stage-fade" />

        <Link href="/projekte/ernst-moser" className="tw-stage-tag">
          <span>
            Ernst Moser GmbH <em>· Neuer Webauftritt</em>
          </span>
          <b><ArrowUpRight size={16} /></b>
        </Link>
      </div>
    </section>
  )
}
