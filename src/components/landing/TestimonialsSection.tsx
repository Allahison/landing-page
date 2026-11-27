import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { testimonials } from '../../data/content'

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = testimonials[activeIndex]
  const move = (offset: number) => setActiveIndex((index) => (index + offset + testimonials.length) % testimonials.length)

  return (
    <section className="section" id="stories" aria-label="Customer stories">
      <div className="testimonial-heading">
        <p className="eyebrow">Better work, together</p>
        <div className="testimonial-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial"><ArrowLeft size={16} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next testimonial"><ArrowRight size={16} /></button>
        </div>
      </div>
      <figure className="testimonial-card" aria-live="polite">
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>{active.quote}</blockquote>
        <figcaption>
          <span>{active.name}, {active.role}</span>
          <span className="testimonial-stars" aria-label="Five stars">★★★★★</span>
        </figcaption>
      </figure>
      <p className="sample-label">Illustrative testimonials</p>
    </section>
  )
}
