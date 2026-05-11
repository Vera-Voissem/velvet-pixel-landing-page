import { useState, useEffect } from 'react'
import './Navbar.css'

/**
 * Navbar.jsx — Scroll-aware transparent navigation
 *
 * Two key behaviors:
 *
 * 1. TRANSPARENT → FROSTED on scroll: The navbar starts fully transparent
 *    (blending with the hero) and gains a blurred, semi-opaque background
 *    once the user scrolls past 60px. We track this with a `scrolled` state
 *    and toggle a CSS class. The blur effect (backdrop-filter) is far more
 *    performant than animating background-color directly.
 *
 * 2. useEffect + addEventListener: We attach a scroll listener when the
 *    component mounts and clean it up when it unmounts (the return function).
 *    This cleanup prevents memory leaks — very important in React apps where
 *    components may mount/unmount frequently.
 *
 * The navbar is `position: fixed` in CSS so it always sits at the top of
 * the viewport, above all other content (controlled via z-index).
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Work',    href: '#projects' },
    { label: 'About',   href: '#about'    },
    { label: 'Skills',  href: '#skills'   },
    { label: 'Contact', href: '#footer'   },
  ]

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Wordmark / Logo */}
        <a href="#" className="navbar__logo">
          <span className="navbar__logo-vp">VP</span>
          <span className="navbar__logo-text">Velvet Pixel</span>
        </a>

        {/* Desktop links */}
        <nav className="navbar__links">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
          <a href="mailto:hello@velvetpixel.studio" className="navbar__cta">
            Let's talk
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}>
        {navLinks.map(link => (
          <a
            key={link.label}
            href={link.href}
            className="navbar__drawer-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  )
}
