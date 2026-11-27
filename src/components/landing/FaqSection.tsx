import { ChevronDown, Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { faqs } from '../../data/content'
import { SectionHeading } from './SectionHeading'

export function FaqSection({ onContact }: { onContact: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section faq-section" id="faq">
      <SectionHeading eyebrow="Questions & answers" title="Wondering about something?" />
      <div className="faq-content">
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const answerId = `faq-answer-${index}`
            const Indicator = isOpen ? Minus : Plus

            return (
              <article className={`faq-item${isOpen ? ' faq-item--open' : ''}`} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <Indicator size={17} aria-hidden="true" />
                    <span>{faq.question}</span>
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-answer" id={answerId} hidden={!isOpen}>
                  <p>{faq.answer}</p>
                </div>
              </article>
            )
          })}
        </div>
        <p className="faq-contact">Still curious? <button type="button" aria-haspopup="dialog" onClick={onContact}>Talk to us <span aria-hidden="true">↗</span></button></p>
      </div>
    </section>
  )
}
