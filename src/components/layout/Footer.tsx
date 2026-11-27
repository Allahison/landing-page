import { ArrowUpRight } from 'lucide-react'
import { Brand } from './Brand'

const currentYear = new Date().getFullYear()

export function Footer({ onContact }: { onContact: () => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand variant="footer" />
          <p>Clearer customer work starts with a shared view.</p>
        </div>
        <div className="footer-links">
          <a href="#platform">Platform</a>
          <a href="#pricing">Pricing</a>
          <a href="#stories">Stories</a>
          <a href="#faq">FAQs</a>
        </div>
        <button className="footer-contact" type="button" aria-haspopup="dialog" onClick={onContact}>
          Say hello <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} Northstar Studio. Assessment demo.</span>
        <span>Made for teams that care.</span>
      </div>
    </footer>
  )
}
