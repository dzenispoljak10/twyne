import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/projects-data'

export default function ProjektCard({ project }: { project: Project }) {
  const showScreenshot = project.status === 'live' && !!project.screenshotPath

  return (
    <Link href={`/projekte/${project.slug}`} className="tw-pcard">
      <style>{`
        .tw-pcard { display: flex; flex-direction: column; height: 100%; text-decoration: none; color: inherit; border-radius: 24px; background: #fff; border: 1px solid #E4E7F0; overflow: hidden; transition: transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.4s ease, border-color 0.4s ease; }
        .tw-pcard:hover { transform: translateY(-6px); border-color: rgba(19,50,141,0.3); box-shadow: 0 36px 70px -36px rgba(19,50,141,0.45); }
        .tw-pcard-visual { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: linear-gradient(135deg, #F5F6FA 0%, #E6ECFB 100%); display: flex; align-items: center; justify-content: center; }
        .tw-pcard-visual img.tw-pcard-shot { transition: transform 0.8s cubic-bezier(.2,.7,.2,1); }
        .tw-pcard:hover .tw-pcard-visual img.tw-pcard-shot { transform: scale(1.05); }
        .tw-pcard-status { position: absolute; top: 14px; left: 14px; display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; color: #060A1C; background: rgba(255,255,255,0.94); backdrop-filter: blur(8px); border: 1px solid rgba(6,10,28,0.08); box-shadow: 0 4px 14px -4px rgba(6,10,28,0.25); }
        .tw-pcard-status i { width: 7px; height: 7px; border-radius: 50%; display: block; }
        .tw-pcard-go { position: absolute; top: 14px; right: 14px; width: 40px; height: 40px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #fff; color: #060A1C; opacity: 0; transform: translateY(6px) scale(0.9); transition: all 0.35s cubic-bezier(.2,.7,.2,1); }
        .tw-pcard:hover .tw-pcard-go { opacity: 1; transform: none; }
        .tw-pcard-body { padding: 24px 26px 26px; display: flex; flex-direction: column; flex: 1; }
        .tw-pcard-branche { font-size: 11.5px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #13328D; margin: 0 0 10px; }
        .tw-pcard-meta { margin-top: auto; padding-top: 18px; font-size: 13px; font-weight: 600; color: #8990A6; }
      `}</style>

      <div className="tw-pcard-visual">
        {showScreenshot ? (
          <Image
            src={project.screenshotPath as string}
            alt={`${project.name} Screenshot`}
            fill
            sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="tw-pcard-shot"
            style={{ objectFit: 'cover', objectPosition: 'top' }}
          />
        ) : (
          <Image
            src={project.logoPath}
            alt={`${project.name} Logo`}
            width={140}
            height={140}
            style={{ width: 'auto', height: '84px', maxWidth: '60%', objectFit: 'contain', borderRadius: '18px' }}
          />
        )}
        <span className="tw-pcard-status">
          <i style={{ background: project.status === 'live' ? '#10B981' : '#3D6BFF' }} />
          {project.status === 'live' ? 'Live' : 'Konzept'}
        </span>
        <span className="tw-pcard-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </div>

      <div className="tw-pcard-body">
        <p className="tw-pcard-branche">{project.branche}</p>
        <h3 className="h-card" style={{ fontSize: '22px', marginBottom: '8px' }}>{project.name}</h3>
        <p className="copy-sm">{project.tagline}</p>
        <div className="tw-pcard-meta">{project.category} · {project.year}{project.contribution ? ' · Mithilfe' : ''}</div>
      </div>
    </Link>
  )
}
