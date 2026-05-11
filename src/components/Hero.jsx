import './Hero.css'

/**
 * Hero.jsx — The immersive first impression
 *
 * Design decisions worth noting:
 *
 * 1. FULL-VIEWPORT HEIGHT: `min-height: 100svh` (small viewport height) is
 *    used instead of `100vh` because on mobile browsers, `100vh` includes
 *    the browser chrome (address bar), causing content to be hidden behind
 *    it. `100svh` is the modern fix.
 *
 * 2. STAGGERED FADE-UPS: Each element uses the `.fade-up` utility class
 *    from globals.css with incrementing `.delay-N` classes. This creates
 *    a cascading entrance that guides the eye from headline → subtext → CTA,
 *    telling a visual story in under a second.
 *
 * 3. ITALIC SERIF ACCENT: The `<em>` tag inside the headline triggers an
 *    italic serif style. Mixing upright sans and italic serif in a single
 *    headline is a classic editorial technique — it adds warmth and rhythm
 *    without any extra elements.
 *
 * 4. RADIAL GLOW: The decorative radial gradient behind the headline exists
 *    purely as CSS on a ::before pseudo-element. No image assets needed —
 *    this keeps the page fast and the glow responds perfectly to any layout.
 *
 * 5. SCROLL INDICATOR: The animated chevron at the bottom is a subtle UX
 *    affordance. It disappears via CSS once you scroll (handled by Navbar's
 *    scroll logic, or you could add a similar effect here). It's purely
 *    decorative — not a button — so it has aria-hidden="true".
 */
export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__content container">
        <div className="hero__tag fade-up delay-1">
          Creative Frontend Studio
        </div>

        <h1 className="hero__headline fade-up delay-2">
          We craft digital<br />
          experiences that<br />
          <em>feel alive.</em>
        </h1>

        <p className="hero__sub fade-up delay-3">
          Velvet Pixel is a boutique studio building refined,<br className="hero__br" />
          high-performance interfaces for ambitious brands.
        </p>

        <div className="hero__actions fade-up delay-4">
          <a href="#projects" className="hero__btn hero__btn--primary">
            View our work
          </a>
          <a href="#about" className="hero__btn hero__btn--ghost">
            Our story
          </a>
        </div>

        {/* Floating badge */}
        <div className="hero__badge fade-up delay-5" aria-hidden="true">
          <span className="hero__badge-dot" />
          Available for projects in 2025
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
