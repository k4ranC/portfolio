import { Link } from 'react-router-dom'
import { MILKY_WAY_POST_URL, GITHUB_URL } from '../links'

const projects = [
  {
    id: 'quotelet',
    title: 'Quotelet',
    tags: ['Web App', 'JavaScript', 'Product'],
    description: 'A free quote maker for UK tradespeople. Build a clean quote in two minutes, send it, and get a nudge to chase it. Live and in use.',
    status: 'live',
    link: 'https://k4ranc.github.io/quotelet',
    cta: 'Open app',
    extra: [{ label: 'Code', href: `${GITHUB_URL}/quotelet` }]
  },
  {
    id: 'accretion',
    title: 'Black Hole Accretion Simulator',
    tags: ['Three.js', 'Physics', 'Interactive'],
    description: 'A real-time 3D simulation of particle dynamics around a black hole. Particles orbit, spiral inward, and get absorbed by the event horizon. Fully interactive: spawn and launch particles with a mouse or a finger.',
    status: 'live',
    path: '/projects/accretion',
    cta: 'Launch simulator',
    extra: [{ label: 'Code', href: `${GITHUB_URL}/accretion-simulator` }]
  },
  {
    id: 'exoplanet',
    title: 'Exoplanet Detection',
    tags: ['Python', 'NASA Data', 'Data Analysis'],
    description: 'Finds the orbital period of Kepler-22b from raw telescope data using the transit method, and checks the result against the published value.',
    status: 'live',
    link: `${GITHUB_URL}/exoplanet-detection`,
    cta: 'View code'
  },
  {
    id: 'nbody',
    title: 'N-Body Gravity Simulator',
    tags: ['Python', 'Algorithms', 'Simulation'],
    description: 'A real-time gravity simulator using a Barnes-Hut quadtree for O(n log n) force calculation and leapfrog integration. The Python reference behind the galaxy blog.',
    status: 'live',
    link: `${GITHUB_URL}/n-body-gravity-simulator`,
    cta: 'View code',
    extra: [{ label: 'Read the blog', href: MILKY_WAY_POST_URL }]
  },
  {
    id: 'gravitational-waves',
    title: 'Gravitational Wave Analyser',
    tags: ['Python', 'LIGO Data', 'Signal Processing'],
    description: 'Analysing real LIGO data to identify gravitational wave signals from black hole and neutron star mergers.',
    status: 'coming'
  }
]

// Moves the card's hover glow to follow the pointer.
const trackPointer = e => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

// The title carries the card's main link, stretched over the whole card (see .card-link in index.css),
// so the card stays one big target while secondary links like Code can sit inside it.
function MainLink({ proj, children }) {
  if (proj.path) return <Link to={proj.path} className="card-link">{children}</Link>
  return <a href={proj.link} target="_blank" rel="noreferrer" className="card-link">{children}</a>
}

function ProjectCard({ proj, index }) {
  const coming = proj.status === 'coming'
  return (
    <article className={`card${coming ? ' is-coming' : ''}`} onMouseMove={coming ? undefined : trackPointer}>
      <div className="card-top">
        <span className="card-num">{String(index + 1).padStart(2, '0')}</span>
        <span className={`status${coming ? ' coming' : ''}`}>{coming ? 'In progress' : 'Live'}</span>
      </div>
      <h3>{coming ? proj.title : <MainLink proj={proj}>{proj.title}</MainLink>}</h3>
      <p>{proj.description}</p>
      <div className="stack">
        {proj.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
      {!coming && (
        <div className="card-actions">
          <span className="card-cta" aria-hidden="true">
            {proj.cta} <span className="arrow">{proj.path ? '→' : '↗'}</span>
          </span>
          {proj.extra?.map(x => (
            <a key={x.label} href={x.href} target="_blank" rel="noreferrer" className="card-extra">
              {x.label} <span className="arrow">↗</span>
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

function FeaturedBlog() {
  return (
    <a href={MILKY_WAY_POST_URL} target="_blank" rel="noreferrer" className="feature">
      <div className="feature-body">
        <span className="eyebrow">Featured · Interactive blog</span>
        <h3 className="feature-title">From Two Stars to a Million: Building the Milky Way</h3>
        <p className="feature-desc">
          A long-form write-up with ten live simulators: from a two-body orbit to a million-star galaxy on the GPU, the four times the simulation broke, and what the last break says about dark matter.
        </p>
        <div className="feature-stats">
          <div><b>10</b><span>Live sims</span></div>
          <div><b>1M</b><span>Stars</span></div>
          <div><b>GPU</b><span>WebGPU</span></div>
        </div>
        <span className="feature-cta">Read the blog <span className="arrow">↗</span></span>
      </div>
      <div className="feature-art" aria-hidden="true">
        <div className="galaxy-stars" />
        <div className="galaxy" />
      </div>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-head">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2 className="section-title">Projects &amp; <em>experiments.</em></h2>
          </div>
          <p>Tools people use, simulations you can play with, and analysis of real data.</p>
        </div>

        <FeaturedBlog />

        <div className="grid">
          {projects.map((proj, i) => <ProjectCard key={proj.id} proj={proj} index={i} />)}
        </div>
      </div>
    </section>
  )
}
