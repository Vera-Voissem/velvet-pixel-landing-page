import './Footer.css'

/**
 * Footer.jsx — CTA + Site footer
 *
 * The footer serves double duty:
 *
 * 1. A large CTA (call-to-action) block — this is a classic conversion
 *    pattern. Visitors who scroll to the bottom are highly engaged, so
 *    ending with a clear "let's work together" prompt captures that intent.
 *    The CTA gets its own visual treatment (slightly lighter background,
 *    terracotta glow) to feel like a standalone section.
 *
 * 2. The actual footer bar — copyright, links, a back-to-top link.
 *    Keeping this minimal respects the visitor's attention.
 *
 * The `mailto:` link is the simplest possible contact mechanism — no form,
 * no server, no dependencies. Perfect for a studio site. You can swap it
 * for a Typeform, Calendly, or custom form later without changing structure.
 */

const currentYear = new Date().getFullYear()

const footerLinks = [
  { label: 'Work',    href: '#projects' },
  { label: 'About',  href: '#about'    },
  { label: 'Skills', href: '#skills'   },
]

export default function Footer() {
  return (
    <footer className="footer" id="footer">

      {/* CTA block */}
      <div className="footer__cta-wrapper">
        <div className="container">
          <div className="footer__cta">
            <div className="footer__cta-glow" aria-hidden="true" />
            <span className="section-tag">Get in touch</span>
            <h2 className="footer__cta-title">
              Ready to build<br /><em>something great?</em>
            </h2>
            <p className="footer__cta-sub">
              We're selective about the projects we take on so we can give each
              one our full attention. If you have something interesting, let's talk.
            </p>
            <a
              href="mailto:hello@velvetpixel.studio"
              className="footer__cta-btn"
            >
              hello@velvetpixel.studio
            </a>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span className="footer__brand">Velvet Pixel Studio</span>
          <nav className="footer__nav">
            {footerLinks.map(l => (
              <a key={l.label} href={l.href} className="footer__nav-link">
                {l.label}
              </a>
            ))}
          </nav>
          <span className="footer__copy">
            © {currentYear} Velvet Pixel Studio
          </span>
        </div>
      </div>
    </footer>
  )
}
