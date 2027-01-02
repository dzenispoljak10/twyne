import Image from 'next/image'
import { projects } from '@/lib/projects-data'

/** Running strip with the clients behind the live projects (data: lib/projects-data.ts). */
export default function ClientsMarquee() {
  const clients = projects.filter((p) => p.status === 'live' && !p.hideOnHome)
  if (clients.length === 0) return null
  // An even number of copies keeps the loop seamless and fills wide screens; the copies are hidden from assistive technology
  const loop = [...clients, ...clients, ...clients, ...clients]

  return (
    <section style={{ background: '#060A1C', padding: '0 0 clamp(40px, 5vw, 64px)' }} aria-label="Ausgewählte Kunden">
      <style>{`
        .tw-clients-label { text-align: center; font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(226,232,255,0.42); margin: 0 0 28px; }
        .tw-client { display: inline-flex; align-items: center; gap: 12px; color: rgba(236,240,255,0.78); font-size: clamp(16px, 1.5vw, 19px); font-weight: 700; letter-spacing: -0.02em; white-space: nowrap; }
        .tw-client-logo { position: relative; width: 34px; height: 34px; border-radius: 10px; overflow: hidden; background: #fff; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.14); }
      `}</style>
      <p className="tw-clients-label">Ausgewählte Kunden</p>
      <div className="marquee">
        <div className="marquee-track" style={{ animationDuration: '60s' }}>
          {loop.map((c, i) => (
            <span key={`${c.slug}-${i}`} className="tw-client" aria-hidden={i >= clients.length}>
              <span className="tw-client-logo">
                <Image src={c.logoPath} alt="" fill sizes="34px" style={{ objectFit: 'cover' }} />
              </span>
              {c.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
