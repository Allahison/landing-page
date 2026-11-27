import { steps } from '../../data/content'
import { ProductIllustration } from './ProductIllustrations'
import { SectionHeading } from './SectionHeading'

export function HowItWorksSection() {
  return (
    <section className="section" id="how-it-works">
      <SectionHeading eyebrow="Simple by design" title="From scattered to in sync." />
      <ol className="steps-grid">
        {steps.map(({ number, title, description, preview }) => (
          <li className="step-card" key={number}>
            <ProductIllustration type={preview} />
            <span className="step-number" aria-hidden="true">{number} /</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
