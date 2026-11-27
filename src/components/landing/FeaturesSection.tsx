import { features } from '../../data/content'
import { ProductIllustration } from './ProductIllustrations'
import { SectionHeading } from './SectionHeading'

export function FeaturesSection() {
  return (
    <section className="section" id="platform">
      <SectionHeading eyebrow="A better kind of busy" title="All the context. None of the clutter." />
      <div className="feature-grid">
        {features.map(({ title, description, preview }) => (
          <article className="feature-card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <ProductIllustration type={preview} />
          </article>
        ))}
      </div>
    </section>
  )
}
