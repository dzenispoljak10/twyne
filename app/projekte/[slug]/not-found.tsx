import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import PageHero from '@/components/public/PageHero'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <style>{`
          .tw-pnf .tw-pagehero { min-height: min(760px, 82vh); display: flex; align-items: center; }
          .tw-pnf .tw-pagehero > .shell { width: 100%; }
          .tw-pnf .btn .arrow-back { transition: transform 0.25s cubic-bezier(.2,.7,.2,1); }
          .tw-pnf .btn:hover .arrow-back { transform: translateX(-4px); }
          @media (max-width: 640px) { .tw-pnf .tw-pagehero-actions .btn { width: 100%; } }
        `}</style>
        <div className="tw-pnf">
          <PageHero
            align="center"
            eyebrow="404"
            title={
              <>
                Projekt nicht <span className="serif text-gradient">gefunden</span>
              </>
            }
            lead="Das gesuchte Projekt existiert nicht oder wurde verschoben."
          >
            <Link href="/projekte" className="btn btn-light">
              <ArrowLeft size={17} className="arrow-back" aria-hidden="true" /> Zurück zu allen Projekten
            </Link>
          </PageHero>
        </div>
      </main>
      <Footer />
    </>
  )
}
