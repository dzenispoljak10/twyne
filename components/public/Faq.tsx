import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import FaqAccordion from './FaqAccordion'

const homepageFaq = [
  {
    question: 'Wie lange dauert die Umsetzung eines Projekts?',
    answer: 'Eine Landing Page dauert 1–2 Wochen. Eine vollständige Website 3–6 Wochen. Webapplikationen 2–6 Monate je nach Komplexität. Wir halten uns an vereinbarte Deadlines — das ist für uns keine Selbstverständlichkeit, sondern ein Versprechen.',
  },
  {
    question: 'Arbeitet Twyne nur mit grossen Unternehmen?',
    answer: 'Nein — wir arbeiten mit KMU, Startups, Vereinen und Einzelpersonen. Die Projektgrösse spielt keine Rolle. Was zählt ist das Vorhaben und die Chemie zwischen uns.',
  },
  {
    question: 'Bieten Sie auch Support und Wartung nach dem Launch?',
    answer: 'Ja. Wir bieten Wartungspakete, Updates und langfristigen Support. Viele unserer Kunden arbeiten seit Jahren mit uns zusammen — das ist der beste Beweis dass wir liefern was wir versprechen.',
  },
  {
    question: 'Kann ich meine Website nach dem Launch selbst bearbeiten?',
    answer: 'Ja — wir integrieren ein benutzerfreundliches CMS damit Sie Texte, Bilder und Inhalte selbst aktualisieren können. Ohne technische Kenntnisse, von überall.',
  },
  {
    question: 'Arbeitet Twyne auch mit Kunden aus anderen Regionen?',
    answer: 'Ja. Wir arbeiten mit Kunden aus der ganzen Schweiz sowie aus Deutschland und Österreich. Meetings finden auf Wunsch remote oder bei Ihnen vor Ort statt.',
  },
]

export default function Faq() {
  return (
    <section className="section" style={{ background: '#fff' }}>
      <div className="shell">
        <div className="split">
          <div className="sticky-col">
            <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>FAQ</span>
            <h2 className="h-section animate-on-scroll" data-delay="1" style={{ marginBottom: '20px' }}>
              Häufige <span className="serif text-navy">Fragen</span>
            </h2>
            <p className="lead animate-on-scroll" data-delay="2" style={{ marginBottom: '28px', maxWidth: '420px' }}>
              Antworten auf die wichtigsten Fragen — ehrlich und direkt.
            </p>
            <Link href="/kontakt" className="link-arrow animate-on-scroll" data-delay="3">
              Eigene Frage stellen <ArrowRight size={16} className="arrow" />
            </Link>
          </div>
          <div className="animate-on-scroll" data-delay="1">
            <FaqAccordion items={homepageFaq} />
          </div>
        </div>
      </div>
    </section>
  )
}
