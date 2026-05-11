# Velvet Pixel Studio — Portfolio Site

A minimal, elegant portfolio landing page for a creative frontend studio.
Built with React + Vite, plain CSS modules, zero UI library dependencies.

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Project Structure

```
velvet-pixel-studio/
├── index.html              # Root HTML (the single page React mounts into)
├── vite.config.js          # Build tool config
├── package.json
└── src/
    ├── main.jsx            # Entry point — mounts React into #root
    ├── App.jsx             # Root component — composes all sections
    ├── styles/
    │   └── globals.css     # Design tokens, reset, utilities, grain texture
    └── components/
        ├── Navbar.jsx/.css — Scroll-aware transparent navbar
        ├── Hero.jsx/.css   — Full-viewport hero with staggered animation
        ├── Projects.jsx/.css — Bento grid project showcase
        ├── About.jsx/.css  — Asymmetric two-column story section
        ├── Skills.jsx/.css — Auto-fill capabilities grid
        └── Footer.jsx/.css — CTA block + footer bar
```

## Architecture Decisions

### Co-located CSS
Each component has its own `.css` file in the same folder. This is
intentional — when you delete a component, you delete its styles too.
No dead CSS accumulates. It's simpler than CSS Modules or styled-components
and works perfectly for a site of this scale.

### CSS Custom Properties as Design Tokens
All colors, fonts, spacing, and radii live in `:root` inside `globals.css`.
To retheme the entire site: change values there. Nowhere else.

### Data in JSX, not a CMS
Project and skill data is defined as plain JS arrays inside each component.
This is the right choice while the content is stable. When you're ready to
connect a headless CMS (Sanity, Contentful, etc.), replace the array with
a `fetch()` call — the rendering code stays identical.

### Zero dependencies (beyond React)
No animation library, no icon library, no UI component library. Every
visual effect is CSS. This keeps the bundle tiny and gives you full control.

## Customization Guide

### Change colors
Edit CSS variables in `src/styles/globals.css` → `:root { ... }`

### Update projects
Edit the `projects` array in `src/components/Projects.jsx`
Add real screenshot images by replacing `.project-card__visual` divs with `<img>` tags.

### Add real images to project cards
In `Projects.jsx`, replace the `.project-card__visual` div with:
```jsx
<div className="project-card__visual">
  <img src="/images/lumiere.jpg" alt="Lumière Atelier project" />
</div>
```

### Deploy to Vercel / Netlify
```bash
npm run build        # outputs to /dist
# Upload /dist to any static host
```

For Vercel: `npx vercel` in the project root.
For Netlify: drag the `/dist` folder into Netlify's deploy UI.

## Extending the Site

Suggested next additions:
- `src/components/Testimonials.jsx` — client quotes grid
- `src/components/Process.jsx` — numbered steps timeline
- `src/pages/CaseStudy.jsx` — individual project page (add React Router)
- Contact form with Formspree or a serverless function
