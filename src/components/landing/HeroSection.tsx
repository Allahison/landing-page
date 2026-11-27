import { ArrowUpRight, CircleCheck, Plus } from 'lucide-react'
import { DashboardPreview } from './DashboardPreview'
import { MiniAvatars } from './ProductIllustrations'

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="hero-kicker"><Plus size={13} aria-hidden="true" /> A calmer customer workspace</p>
        <h1>Make every customer <span>moment count.</span></h1>
        <p className="hero-description">
          The calm, connected workspace that helps your team know what matters, who owns it, and what comes next.
        </p>
        <div className="hero-actions">
          <a className="button button--dark" href="#product-preview">
            See Northstar in action <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="button button--outline" href="#platform">Explore the platform</a>
        </div>
        <div className="hero-proof">
          <MiniAvatars />
          <p>Built for thoughtful teams · No card needed</p>
        </div>
      </div>
      <div className="hero-visual" id="product-preview" tabIndex={-1}>
        <DashboardPreview />
        <div className="floating-note floating-note--left" aria-hidden="true">
          <CircleCheck size={14} /> Follow-up complete
        </div>
        <div className="floating-note floating-note--right" aria-hidden="true">
          <CircleCheck size={14} /> Customer note saved
        </div>
      </div>
    </section>
  )
}
