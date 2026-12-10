import { Link } from 'react-router-dom'
import { GALAXY_BLOG_URL } from '../links'

const projects = [
  {
    id: 'quotelet',
    title: 'Quotelet',
    tags: ['Web App', 'JavaScript', 'Product'],
    description: 'A free quote maker for UK tradespeople. Build a clean quote in two minutes, send it, and get a nudge to chase it. Live and in use.',
    status: 'live',
    link: 'https://k4ranc.github.io/quotelet',
    cta: 'Open app'
  },
  {
    id: 'accretion',
    title: 'Black Hole Accretion Simulator',
    tags: ['Three.js', 'Physics', 'Interactive'],
    description: 'A real-time 3D simulation of particle dynamics around a black hole. Particles orbit, spiral inward, and get absorbed by the event horizon. Fully interactive: spawn and launch particles with the mouse.',
    status: 'live',
    path: '/projects/accretion',
    cta: 'Launch simulator'
  },
  {
    id: 'exoplanet',
    title: 'Exoplanet Detection',
    tags: ['Python', 'NASA Data', 'Data Analysis'],
    description: 'Finds the orbital period of Kepler-22b from raw telescope data using the transit method, and checks the result against the published value.',
    status: 'live',
    link: 'https://github.com/k4ranC/exoplanet-detection',
    cta: 'View code'
  },
  {
    id: 'nbody',
    title: 'N-Body Gravity Simulator',
    tags: ['Python', 'Algorithms', 'Simulation'],
    description: 'A real-time gravity simulator using a Barnes-Hut quadtree for O(n log n) force calculation and leapfrog integration. The Python reference behind the galaxy blog.',
    status: 'live',
    link: 'https://github.com/k4ranC/n-body-gravity-simulator',
    cta: 'View code'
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

function CardBody({ proj, index }) {
  const coming = proj.status === 'coming'
  return (
    <>
      <div className="card-top">
        <span className="card-num">{String(index + 1).padStart(2, '0')}</span>
        <span className={`status${coming ? ' coming' : ''}`}>{coming ? 'In progress' : 'Live'}</span>
      </div>
      <h3>{proj.title}</h3>
      <p>{proj.description}</p>
      <div className="stack">
        {proj.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
      {!coming && (
        <span className="card-cta">
          {proj.cta} <span className="arrow">{proj.path ? '→' : '↗'}</span>
        </span>
      )}
    </>
  )
}

function FeaturedBlog() {
  return (
    <a href={GALAXY_BLOG_URL} target="_blank" rel="noreferrer" className="feature">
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
          {projects.map((proj, i) => {
            const body = <CardBody proj={proj} index={i} />
            if (proj.status === 'coming') {
              return <div key={proj.id} className="card is-coming">{body}</div>
            }
            if (proj.path) {
              return (
                <Link key={proj.id} to={proj.path} className="card" onMouseMove={trackPointer}>
                  {body}
                </Link>
              )
            }
            return (
              <a key={proj.id} href={proj.link} target="_blank" rel="noreferrer" className="card" onMouseMove={trackPointer}>
                {body}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
