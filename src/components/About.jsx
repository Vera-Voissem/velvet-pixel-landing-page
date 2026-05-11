import './About.css'

/**
 * About.jsx — The Studio Story
 *
 * Layout technique — two-column asymmetric grid:
 * The left column (narrower) holds the section label and headline.
 * The right column (wider) holds the body text and stats.
 * This asymmetry is more interesting than a centered block, and it
 * mirrors the kind of editorial layouts you'd see in high-end magazines.
 *
 * The stat numbers use a large serif — a common "proof point" pattern
 * where numbers become typographic decoration. They're semantic <strong>
 * elements so screen readers read them in the right order.
 *
 * The Studio DNA list uses a simple flex layout with a colored dot
 * instead of bullet points. Small typographic touches like this are
 * what separate polished interfaces from generic ones.
 */

const stats = [
  { value: '48+', label: 'Projects shipped' },
  { value: '6',   label: 'Years of craft'   },
  { value: '100%', label: 'Remote-first'    },
]

const values = [
  'Craft over quantity',
  'Radical transparency',
  'Performance is UX',
  'Accessible by default',
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__grid">

          {/* Left column — headline */}
          <div className="about__left">
            <span className="section-tag">About the Studio</span>
            <h2 className="about__title">
              Small team.<br />
              <em>Outsized results.</em>
            </h2>
          </div>

          {/* Right column — story + stats */}
          <div className="about__right">
            <p className="about__body">
              Velvet Pixel is a two-person creative studio founded in 2019. We partner
              with founders, startups, and established brands to build digital products
              that are equal parts beautiful and functional.
            </p>
            <p className="about__body">
              We believe great design is never decoration — it's strategy made visible.
              Every pixel we place has a purpose, and every interaction we design has
              a reason.
            </p>

            {/* Studio values */}
            <ul className="about__values">
              {values.map(v => (
                <li key={v} className="about__value">
                  <span className="about__value-dot" aria-hidden="true" />
                  {v}
                </li>
              ))}
            </ul>

            {/* Stats row */}
            <div className="about__stats">
              {stats.map(s => (
                <div key={s.label} className="about__stat">
                  <strong className="about__stat-value">{s.value}</strong>
                  <span className="about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
