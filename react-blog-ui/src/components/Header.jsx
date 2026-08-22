import { useState } from 'react'

const NAV_LINKS = ['Articles', 'Categories', 'About', 'Newsletter']

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="logo" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="logo__bracket">&lt;</span>
          DevBlog
          <span className="logo__bracket">/&gt;</span>
        </a>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link} href="#top" className="nav__link" onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          ))}
        </nav>

        <button
          className="nav-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-toggle__bar" />
          <span className="nav-toggle__bar" />
          <span className="nav-toggle__bar" />
        </button>
      </div>
    </header>
  )
}
