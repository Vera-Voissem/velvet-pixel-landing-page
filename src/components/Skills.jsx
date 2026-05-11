import './Skills.css'

/**
 * Skills.jsx — Capabilities Grid
 *
 * This section uses a uniform grid (unlike the bento grid in Projects).
 * Uniform grids work well for content where all items have equal weight —
 * no skill should feel more important than another here.
 *
 * Each skill category is a card with:
 *   - An emoji icon (lightweight — no icon library dependency)
 *   - A category title
 *   - An array of individual skill tags
 *
 * The skill tags inside each card are small <span> pills. They're styled
 * with a subtle border and hover state. Notice they use `flex-wrap: wrap`
 * so they naturally reflow as the card width changes.
 *
 * The hover lift effect on the cards is handled purely in CSS with
 * transform: translateY(-4px). Keeping hover effects in CSS (not JS)
 * means they work on any device and are GPU-accelerated by default.
 */

const skillCategories = [
  {
    icon: '✦',
    title: 'Design',
    skills: ['Figma', 'Design Systems', 'Prototyping', 'Typography', 'Brand Identity', 'Motion Design'],
  },
  {
    icon: '◈',
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'CSS Architecture'],
  },
  {
    icon: '⬡',
    title: 'Interaction',
    skills: ['GSAP', 'Three.js', 'Web Animations API', 'Scroll Effects', 'Micro-interactions'],
  },
  {
    icon: '◉',
    title: 'Performance',
    skills: ['Core Web Vitals', 'Lighthouse', 'Image Optimization', 'Lazy Loading', 'Accessibility (WCAG)'],
  },
]

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">

        <div className="skills__header">
          <span className="section-tag">Capabilities</span>
          <h2 className="skills__title">
            What we bring<br /><em>to the table.</em>
          </h2>
        </div>

        <div className="skills__grid">
          {skillCategories.map(cat => (
            <div key={cat.title} className="skill-card">
              <div className="skill-card__icon" aria-hidden="true">
                {cat.icon}
              </div>
              <h3 className="skill-card__title">{cat.title}</h3>
              <div className="skill-card__tags">
                {cat.skills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
