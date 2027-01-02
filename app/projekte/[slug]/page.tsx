import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'
import CtaSection from '@/components/public/CtaSection'
import ProjektCard from '@/components/public/ProjektCard'
import { projects, getProjectBySlug, getRelatedProjects } from '@/lib/projects-data'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  const ogImage =
    project.status === 'live' && project.screenshotPath ? project.screenshotPath : project.logoPath

  return {
    title: `${project.name} – Projekt | Twyne`,
    description: project.tagline,
    alternates: { canonical: `https://twyne.ch/projekte/${project.slug}` },
    openGraph: {
      title: `${project.name} – Projekt | Twyne`,
      description: project.tagline,
      url: `https://twyne.ch/projekte/${project.slug}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: project.name }],
    },
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const related = getRelatedProjects(project.slug, 3)
  const showScreenshot = project.status === 'live' && !!project.screenshotPath
  const isLive = project.status === 'live'
  const hasMetrics = !!project.metrics && project.metrics.length > 0

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.tagline,
    [project.contribution ? 'contributor' : 'creator']: { '@type': 'Organization', name: 'Twyne', url: 'https://twyne.ch' },
    dateCreated: String(project.year),
    url: `https://twyne.ch/projekte/${project.slug}`,
    image: showScreenshot ? `https://twyne.ch${project.screenshotPath}` : `https://twyne.ch${project.logoPath}`,
  }

  const story = [
    { no: '01', title: 'Die Herausforderung', body: project.challenge },
    { no: '02', title: project.contribution ? 'Unser Beitrag' : 'Unsere Lösung', body: project.solution },
    { no: '03', title: 'Das Ergebnis', body: project.result },
  ]

  const facts = [
    { label: 'Branche', value: project.branche },
    { label: 'Kategorie', value: project.category },
    { label: 'Status', value: isLive ? 'Live' : 'Konzept' },
    { label: 'Jahr', value: String(project.year) },
    ...(project.contribution ? [{ label: 'Rolle', value: 'Mithilfe bei der Erstellung' }] : []),
  ]

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <main>
        <style>{`
          .tw-pdetail-heroextra { display: flex; flex-direction: column; gap: 28px; width: 100%; }
          .tw-pdetail-chips { display: flex; flex-wrap: wrap; gap: 10px; }
          .tw-pdetail-heroextra .btn { align-self: flex-start; }
          @media (max-width: 640px) { .tw-pdetail-heroextra .btn { align-self: stretch; } }
          .tw-pdetail-shot { position: relative; aspect-ratio: 16 / 10; background: #fff; }
          .tw-pdetail-logo { position: relative; aspect-ratio: 16 / 10; border-radius: 24px; display: flex; align-items: center; justify-content: center; padding: clamp(32px, 5vw, 64px); background: linear-gradient(135deg, #FFFFFF 0%, #E6ECFB 100%); border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 50px 100px -30px rgba(0,0,0,0.7); }

          .tw-pdetail-metrics { display: grid; grid-template-columns: 1fr; }
          .tw-pdetail-metric { padding: 28px 0; border-top: 1px solid #E4E7F0; min-width: 0; }
          .tw-pdetail-metric:first-child { border-top: 0; padding-top: 0; }
          .tw-pdetail-metric:last-child { padding-bottom: 0; }
          .tw-pdetail-metric b { display: block; font-size: clamp(40px, 5vw, 68px); font-weight: 800; letter-spacing: -0.045em; line-height: 1; color: #060A1C; overflow-wrap: anywhere; }
          .tw-pdetail-metric span { display: block; margin-top: 14px; font-size: 12.5px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #5C6378; }
          @media (min-width: 860px) {
            .tw-pdetail-metrics { grid-template-columns: repeat(var(--tw-pdetail-cols, 3), minmax(0, 1fr)); }
            .tw-pdetail-metric { padding: 4px clamp(20px, 3vw, 44px); border-top: 0; border-left: 1px solid #E4E7F0; }
            .tw-pdetail-metric:first-child { padding-left: 0; border-left: 0; }
            .tw-pdetail-metric:last-child { padding-bottom: 4px; }
          }

          .tw-pdetail-brand { display: inline-flex; align-items: center; justify-content: center; padding: 16px 22px; border-radius: 20px; background: #fff; border: 1px solid #E4E7F0; margin-top: 32px; }
          .tw-pdetail-facts { margin: 28px 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 24px; max-width: 460px; }
          .tw-pdetail-facts div { padding: 16px 0; border-top: 1px solid #DDE1EC; min-width: 0; }
          .tw-pdetail-facts dt { font-size: 11.5px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #8990A6; margin-bottom: 6px; }
          .tw-pdetail-facts dd { margin: 0; font-size: 15px; font-weight: 700; line-height: 1.4; color: #060A1C; overflow-wrap: anywhere; }

          .tw-pdetail-step { display: grid; grid-template-columns: 1fr; gap: 12px; padding: clamp(28px, 3.4vw, 44px) 0; border-top: 1px solid #DDE1EC; }
          .tw-pdetail-step:last-child { border-bottom: 1px solid #DDE1EC; }
          @media (min-width: 640px) { .tw-pdetail-step { grid-template-columns: 88px 1fr; gap: 24px; } }
          .tw-pdetail-no { font-family: var(--font-serif); font-style: italic; font-size: clamp(44px, 5vw, 68px); line-height: 0.9; color: #B9C6EE; transition: color 0.4s ease; }
          .tw-pdetail-step:hover .tw-pdetail-no { color: #13328D; }
          .tw-pdetail-step p { font-size: 16.5px; line-height: 1.75; }

          .tw-pdetail-features { padding: clamp(26px, 3.4vw, 48px); }
          .tw-pdetail-features .check-list { gap: 16px 32px; }
          .tw-pdetail-features .check-list li { font-size: 16px; }
          @media (min-width: 720px) { .tw-pdetail-features .check-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

          .tw-pdetail-quote { margin: 0; text-align: center; }
          .tw-pdetail-quote-mark { font-family: var(--font-serif); font-style: italic; font-size: clamp(96px, 12vw, 168px); line-height: 0.6; color: #C9D3F2; display: block; height: clamp(48px, 6vw, 84px); }
          .tw-pdetail-quote blockquote { margin: 0 0 36px; font-family: var(--font-serif); font-style: italic; font-weight: 400; font-size: clamp(28px, 3.8vw, 52px); line-height: 1.18; letter-spacing: -0.02em; color: #060A1C; text-wrap: balance; }
          .tw-pdetail-quote figcaption { display: inline-flex; flex-direction: column; gap: 4px; font-size: 14.5px; color: #5C6378; }
          .tw-pdetail-quote figcaption b { font-size: 16px; font-weight: 800; color: #060A1C; }

          .tw-pdetail-relhead { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 24px; margin-bottom: clamp(32px, 4vw, 56px); }
          .tw-pdetail-relhead .link-arrow { min-height: 44px; }
        `}</style>

        <PageHero
          crumbs={[{ label: 'Projekte', href: '/projekte' }, { label: project.name }]}
          eyebrow={project.branche}
          title={project.name}
          lead={project.tagline}
          aside={
            showScreenshot ? (
              <div className="browser">
                <div className="browser-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>{project.liveUrl?.replace(/^https?:\/\/(www\.)?/, '') ?? project.name.toLowerCase()}</span>
                </div>
                <div className="tw-pdetail-shot">
                  <Image
                    src={project.screenshotPath as string}
                    alt={`${project.name} Screenshot`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 560px"
                    style={{ objectFit: 'cover', objectPosition: 'top' }}
                    priority
                  />
                </div>
              </div>
            ) : (
              <div className="tw-pdetail-logo">
                <Image
                  src={project.logoPath}
                  alt={`${project.name} Logo`}
                  width={280}
                  height={280}
                  style={{ width: 'auto', height: 'auto', maxWidth: '62%', maxHeight: '62%', objectFit: 'contain' }}
                  priority
                />
              </div>
            )
          }
        >
          <div className="tw-pdetail-heroextra">
            <div className="tw-pdetail-chips">
              <span className={isLive ? 'chip chip-dot' : 'chip'}>{isLive ? 'Live' : 'Konzeptprojekt'}</span>
              <span className="chip">{project.category}</span>
              <span className="chip">{project.year}</span>
            </div>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                Live ansehen <ArrowUpRight size={17} className="arrow" aria-hidden="true" />
              </a>
            )}
          </div>
        </PageHero>

        {/* Metrics */}
        {hasMetrics && (
          <section className="section-tight" style={{ background: '#fff' }}>
            <div className="shell">
              <span className="eyebrow animate-on-scroll" style={{ marginBottom: '32px' }}>
                Kennzahlen
              </span>
              <div
                className="tw-pdetail-metrics"
                style={{ '--tw-pdetail-cols': project.metrics!.length } as React.CSSProperties}
              >
                {project.metrics!.map((m, i) => (
                  <div key={m.label} className="tw-pdetail-metric animate-on-scroll" data-delay={String((i % 4) + 1)}>
                    <b>{m.value}</b>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Story */}
        <section className="section section-paper">
          <div className="shell">
            <div className="split">
              <div className="sticky-col">
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>
                  Case Study
                </span>
                <h2 className="h-section animate-on-scroll" data-delay="1">
                  Von der Aufgabe zum <span className="serif text-navy">Ergebnis</span>
                </h2>
                {showScreenshot && (
                  <div className="animate-on-scroll" data-delay="2">
                    <span className="tw-pdetail-brand">
                      <Image
                        src={project.logoPath}
                        alt={`${project.name} Logo`}
                        width={160}
                        height={160}
                        style={{ width: 'auto', height: '56px', maxWidth: '180px', objectFit: 'contain' }}
                      />
                    </span>
                  </div>
                )}
                <dl className="tw-pdetail-facts animate-on-scroll" data-delay="3">
                  {facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                {story.map((s) => (
                  <article key={s.no} className="tw-pdetail-step animate-on-scroll">
                    <div className="tw-pdetail-no" aria-hidden="true">
                      {s.no}
                    </div>
                    <div>
                      <h3 className="h-sub" style={{ marginBottom: '16px' }}>
                        {s.title}
                      </h3>
                      <p className="copy">{s.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="shell">
            <div className="split">
              <div className="sticky-col">
                <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>
                  Umfang
                </span>
                <h2 className="h-section animate-on-scroll" data-delay="1">
                  {project.contribution ? (
                    <>Was die Website <span className="serif text-navy">bietet</span></>
                  ) : (
                    <>Was wir <span className="serif text-navy">gebaut</span> haben</>
                  )}
                </h2>
              </div>
              <div className="card card-paper tw-pdetail-features animate-on-scroll" data-delay="2">
                <ul className="check-list">
                  {project.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        {project.testimonial && (
          <section className="section section-paper">
            <div className="shell" style={{ maxWidth: '1080px' }}>
              <figure className="tw-pdetail-quote animate-on-scroll">
                <span className="tw-pdetail-quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>«{project.testimonial.quote}»</blockquote>
                <figcaption>
                  <b>{project.testimonial.author}</b>
                  {project.testimonial.role}
                </figcaption>
              </figure>
            </div>
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className={project.testimonial ? 'section' : 'section section-paper'} style={project.testimonial ? { background: '#fff' } : undefined}>
            <div className="shell">
              <div className="tw-pdetail-relhead">
                <div>
                  <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>
                    Projekte
                  </span>
                  <h2 className="h-section animate-on-scroll" data-delay="1">
                    Weitere <span className="serif text-navy">Projekte</span>
                  </h2>
                </div>
                <Link href="/projekte" className="link-arrow animate-on-scroll" data-delay="2">
                  Alle Projekte <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid-3">
                {related.map((p, i) => (
                  <div key={p.slug} className="animate-on-scroll" data-delay={String((i % 3) + 1)}>
                    <ProjektCard project={p} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
