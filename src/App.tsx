import { useState } from 'react'
import { FaqSection } from './components/landing/FaqSection'
import { FeaturesSection } from './components/landing/FeaturesSection'
import { HeroSection } from './components/landing/HeroSection'
import { HowItWorksSection } from './components/landing/HowItWorksSection'
import { InquiryDialog, type Inquiry } from './components/landing/InquiryDialog'
import { PricingSection } from './components/landing/PricingSection'
import { TestimonialsSection } from './components/landing/TestimonialsSection'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'

function App() {
  const [inquiry, setInquiry] = useState<Inquiry | null>(null)
  const openDemo = () => setInquiry({ kind: 'demo' })
  const openContact = () => setInquiry({ kind: 'contact' })

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onDemo={openDemo} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection onChoosePlan={(plan) => setInquiry({ kind: 'plan', plan })} />
        <TestimonialsSection />
        <FaqSection onContact={openContact} />
        <section className="closing-cta">
          <div className="closing-cta__inner">
            <div>
              <p className="eyebrow">Ready when you are</p>
              <h2>Make room for your team’s best work.</h2>
            </div>
            <button className="button button--accent" type="button" aria-haspopup="dialog" onClick={openDemo}>
              Book a personal demo <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>
      </main>
      <Footer onContact={openContact} />
      {inquiry && <InquiryDialog inquiry={inquiry} onClose={() => setInquiry(null)} />}
    </>
  )
}

export default App
