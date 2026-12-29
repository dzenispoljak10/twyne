import { MessageSquare, FileText, Code2, Rocket } from 'lucide-react'

const steps = [
  { number: '01', icon: MessageSquare, title: 'Erstgespräch & Analyse', description: 'In einem kostenlosen Erstgespräch verstehen wir Ihre Ziele, Ihre Zielgruppe und Ihr Budget. Sie erhalten innerhalb von 24 Stunden eine detaillierte, transparente Offerte — keine versteckten Kosten.' },
  { number: '02', icon: FileText, title: 'Konzept & Planung', description: 'Wir entwickeln ein massgeschneidertes Konzept mit klaren Meilensteinen. Wireframes, Prototypen und ein Projektplan damit Sie genau wissen was Sie erwartet.' },
  { number: '03', icon: Code2, title: 'Entwicklung & Testing', description: 'Professionelle Umsetzung mit modernen Technologien. Regelmässige Reviews damit Sie jederzeit informiert sind. Ausführliche Tests auf allen Geräten und Browsern.' },
  { number: '04', icon: Rocket, title: 'Launch & Support', description: 'Go-Live mit persönlicher Begleitung. Schulung für Ihr Team. Langfristiger Support — wir sind auch nach dem Launch erreichbar.' },
]

export default function Process() {
  return (
    <section className="section section-paper">
      <style>{`
        .tw-steps { display: grid; grid-template-columns: 1fr; gap: 16px; position: relative; }
        @media (min-width: 720px) { .tw-steps { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1100px) {
          .tw-steps { grid-template-columns: repeat(4, 1fr); gap: 0; }
          .tw-steps::before { content: ''; position: absolute; left: 0; right: 0; top: 26px; height: 2px; background: linear-gradient(90deg, #13328D 0%, #3D6BFF 50%, rgba(61,107,255,0.15) 100%); border-radius: 2px; }
          .tw-step { padding-right: 32px; }
        }
        .tw-step-dot { position: relative; z-index: 1; width: 54px; height: 54px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #fff; color: #13328D; border: 2px solid #13328D; box-shadow: 0 0 0 8px #F5F6FA; margin-bottom: 28px; transition: background 0.3s ease, color 0.3s ease, transform 0.3s cubic-bezier(.2,.7,.2,1); }
        .tw-step:hover .tw-step-dot { background: #13328D; color: #fff; transform: scale(1.08); }
        .tw-step-no { font-family: var(--font-serif); font-style: italic; font-size: 20px; color: #8A93B2; margin-bottom: 8px; }
      `}</style>

      <div className="shell">
        <div className="split" style={{ marginBottom: 'clamp(40px, 5vw, 72px)', alignItems: 'end' }}>
          <div>
            <span className="eyebrow animate-on-scroll" style={{ marginBottom: '20px' }}>Prozess</span>
            <h2 className="h-section animate-on-scroll" data-delay="1">
              So arbeiten wir <span className="serif text-navy">zusammen</span>
            </h2>
          </div>
          <p className="lead animate-on-scroll" data-delay="2" style={{ maxWidth: '520px' }}>
            Vier Schritte vom ersten Gespräch bis zum fertigen Produkt — transparent, termingerecht, ohne Überraschungen.
          </p>
        </div>

        <div className="tw-steps">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="tw-step animate-on-scroll" data-delay={String(i + 1)}>
                <span className="tw-step-dot"><Icon size={22} /></span>
                <div className="tw-step-no">Schritt {step.number}</div>
                <h3 className="h-card" style={{ marginBottom: '12px' }}>{step.title}</h3>
                <p className="copy-sm">{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
