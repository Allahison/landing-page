import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Brand } from './Brand'

const links = [
  { label: 'Platform', href: '#platform' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Stories', href: '#stories' },
]

export function Navbar({ onDemo }: { onDemo: () => void }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header" id="top">
      <nav className="nav-shell" aria-label="Main navigation">
        <Brand />
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div id="primary-navigation" className={`nav-content${isOpen ? ' nav-content--open' : ''}`}>
          <div className="nav-links">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
          <button className="button button--dark nav-cta" type="button" aria-haspopup="dialog" onClick={onDemo}>
            Get a demo <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  )
}
