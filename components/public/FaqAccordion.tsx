'use client'
import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

export interface FaqItem {
  question: string
  answer: string
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <div className="tw-faq">
      <style>{`
        .tw-faq { border-top: 1px solid #E4E7F0; }
        .tw-faq-item { border-bottom: 1px solid #E4E7F0; }
        .tw-faq-q { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 24px 4px; background: none; border: 0; cursor: pointer; text-align: left; font: inherit; }
        .tw-faq-q span { font-size: clamp(17px, 1.5vw, 20px); font-weight: 700; letter-spacing: -0.02em; line-height: 1.35; color: #060A1C; transition: color 0.2s ease; }
        .tw-faq-q:hover span { color: #13328D; }
        .tw-faq-icon { flex-shrink: 0; width: 40px; height: 40px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #D5DAE8; color: #060A1C; transition: all 0.3s cubic-bezier(.2,.7,.2,1); }
        .tw-faq-item[data-open="true"] .tw-faq-icon { background: #13328D; border-color: #13328D; color: #fff; transform: rotate(45deg); }
        .tw-faq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.35s cubic-bezier(.2,.7,.2,1); }
        .tw-faq-item[data-open="true"] .tw-faq-a { grid-template-rows: 1fr; }
        .tw-faq-a > div { overflow: hidden; }
        .tw-faq-a p { margin: 0; padding: 0 60px 26px 4px; font-size: 16px; line-height: 1.7; color: #4A5165; }
        @media (max-width: 640px) { .tw-faq-a p { padding-right: 4px; } }
      `}</style>
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={i} className="tw-faq-item" data-open={isOpen}>
            <button
              type="button"
              className="tw-faq-q"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{item.question}</span>
              <i className="tw-faq-icon" aria-hidden="true"><Plus size={18} /></i>
            </button>
            <div className="tw-faq-a" id={panelId} role="region">
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
