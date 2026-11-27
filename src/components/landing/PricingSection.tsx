import { ArrowUpRight, Check } from 'lucide-react'
import { plans } from '../../data/content'
import { SectionHeading } from './SectionHeading'

export function PricingSection({ onChoosePlan }: { onChoosePlan: (plan: string) => void }) {
  return (
    <section className="section" id="pricing">
      <SectionHeading eyebrow="Straightforward from day one" title="Good work deserves good tools." />
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article className={`pricing-card${plan.featured ? ' pricing-card--featured' : ''}`} key={plan.name}>
            {plan.featured && <div className="popular-label">Featured plan</div>}
            <h3>{plan.name}</h3>
            <p className="plan-price">{plan.price}{plan.detail && <span>{plan.detail}</span>}</p>
            <p className="plan-description">{plan.description}</p>
            <ul>
              {plan.features.map((feature) => <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}
            </ul>
            <button className={`button ${plan.featured ? 'button--accent' : 'button--outline'}`} type="button" aria-haspopup="dialog" onClick={() => onChoosePlan(plan.name)}>
              {plan.cta}{plan.featured && <ArrowUpRight size={15} aria-hidden="true" />}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
