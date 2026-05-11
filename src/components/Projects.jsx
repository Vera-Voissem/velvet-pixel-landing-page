import './Projects.css'

/**
 * Projects.jsx — Bento Grid Layout
 *
 * A "bento grid" is a CSS Grid layout where cards span different numbers
 * of columns and rows, creating a mosaic-like composition reminiscent of
 * Japanese bento boxes. It's become a popular pattern for portfolios and
 * product pages because:
 *   - It shows hierarchy (bigger card = more important project)
 *   - It's more visually dynamic than a uniform grid
 *   - It naturally draws the eye across the entire section
 *
 * Implementation:
 * The `.projects__grid` is a 12-column grid. Each card declares how many
 * columns it spans via a modifier class (e.g. `card--wide` spans 7,
 * `card--narrow` spans 5). On mobile we collapse all cards to full width.
 *
 * The accent color bar at the top of each card is purely decorative CSS —
 * no extra markup needed, just a border-top on the card element.
 *
 * DATA PATTERN: Notice that project data is defined as a plain JS array
 * of objects (`projects`). This is intentional — when you're ready to
 * connect a CMS or fetch from an API, you just replace this array with
 * an async fetch. The JSX rendering code (the .map()) doesn't need to
 * change at all.
 */

const projects = [
  {
    id: 1,
    tag: 'Brand & Web',
    title: 'Lumière Atelier',
    desc: 'Full identity system and e-commerce experience for a Parisian luxury fragrance house. Conversion up 38%.',
    year: '2024',
    size: 'wide',
    accent: '#c9745a',
    gradient: 'linear-gradient(135deg, #1a1410 0%, #2a1f18 100%)',
  },
  {
    id: 2,
    tag: 'Motion & UI',
    title: 'Orbit Dashboard',
    desc: 'Real-time analytics interface with fluid micro-interactions for a SaaS startup.',
    year: '2024',
    size: 'narrow',
    accent: '#7a9cc9',
    gradient: 'linear-gradient(135deg, #111520 0%, #192038 100%)',
  },
  {
    id: 3,
    tag: 'Web App',
    title: 'Verdant Co.',
    desc: 'Sustainable goods marketplace. Accessible, performant, beautifully minimal.',
    year: '2023',
    size: 'narrow',
    accent: '#6aab7e',
    gradient: 'linear-gradient(135deg, #101710 0%, #192614 100%)',
  },
  {
    id: 4,
    tag: 'Interactive',
    title: 'Nox Music',
    desc: 'Immersive audio-visual streaming experience. Web Audio API + Three.js.',
    year: '2023',
    size: 'wide',
    accent: '#b07ac9',
    gradient: 'linear-gradient(135deg, #160f20 0%, #221430 100%)',
  },
]

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">

        {/* Section header */}
        <div className="projects__header">
          <span className="section-tag">Selected Work</span>
          <h2 className="projects__title">
            Projects that<br /><em>moved the needle.</em>
          </h2>
        </div>

        {/* Bento grid */}
        <div className="projects__grid">
          {projects.map(project => (
            <article
              key={project.id}
              className={`project-card project-card--${project.size}`}
              style={{
                '--card-accent': project.accent,
                '--card-gradient': project.gradient,
              }}
            >
              {/* Visual area — placeholder for screenshots/mockups */}
              <div className="project-card__visual">
                <div className="project-card__orb" />
              </div>

              <div className="project-card__body">
                <span className="project-card__tag">{project.tag}</span>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.desc}</p>
                <div className="project-card__footer">
                  <span className="project-card__year">{project.year}</span>
                  <a href="#" className="project-card__link">
                    View case study →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
