import { Link } from 'react-router-dom'
import { BLOG_URL, BLOG_POSTS, KINDLING_URL, LANTERNFALL_URL, MILKY_WAY_POST_URL, GITHUB_URL } from '../links'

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

// The two browser games. Both repos are private, so the cards link to the live games only.
const games = [
  {
    id: 'lanternfall',
    title: 'Lanternfall',
    href: LANTERNFALL_URL,
    image: '/projects/lanternfall.webp',
    eyebrow: 'New · Browser game',
    tagline: 'Twelve winters ago, the Great Lantern went dark.',
    description: 'An original top-down pixel-art action RPG. Wash up with nothing, not even your name, and relight three beacons. In each act you choose whether the flame is given, bought or taken, and your choices decide which of five endings you reach. Thirteen weapon types, four fighting styles and nine multi-phase bosses, with every sprite and note of music generated in code.',
    stats: [['3', 'Acts'], ['9', 'Bosses'], ['5', 'Endings']],
    tags: ['JavaScript', 'Canvas', 'Procedural pixel art', 'Generative audio'],
    note: 'Keyboard and mouse · gamepad · touch',
    flip: true
  },
  {
    id: 'kindling',
    title: 'Kindling',
    href: KINDLING_URL,
    image: '/projects/kindling.webp',
    eyebrow: 'Browser game · 3D',
    tagline: 'A small fire in a large dark.',
    description: 'An original fantasy action RPG that runs in the browser. Wake with empty hands, craft your first axe, build a camp, take jobs in town, clear sealed ruins, and relight three beacons before facing the Unlit King. Fast, dodge-heavy combat with a sword, bow or staff.',
    stats: [['6', 'Regions'], ['12', 'Townsfolk'], ['4', 'Acts']],
    tags: ['three.js', 'JavaScript', 'Game design', 'Procedural audio'],
    note: 'Desktop · keyboard and mouse'
  }
]

function FeaturedGame({ game }) {
  return (
    <a href={game.href} target="_blank" rel="noreferrer" className={`feature feature-game feature-${game.id}${game.flip ? ' flip' : ''}`}>
      <div className="feature-art game-art" aria-hidden="true">
        <img src={game.image} alt="" width="1100" height="825" loading="lazy" />
        <div className="embers" />
      </div>
      <div className="feature-body">
        <span className="eyebrow">{game.eyebrow}</span>
        <h3 className="feature-title">{game.title}</h3>
        <p className="feature-tagline">{game.tagline}</p>
        <p className="feature-desc">{game.description}</p>
        <div className="feature-stats">
          {game.stats.map(([n, label]) => <div key={label}><b>{n}</b><span>{label}</span></div>)}
        </div>
        <div className="stack">
          {game.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
        <span className="feature-cta">
          Play in your browser <span className="arrow">↗</span>
          <span className="feature-note">{game.note}</span>
        </span>
      </div>
    </a>
  )
}

// The blog is a series now, so the feature lists its posts. The heading carries the main link,
// stretched over the card like the project cards, so the post links can sit inside it.
function FeaturedBlog() {
  return (
    <article className="feature feature-blog">
      <div className="feature-body">
        <span className="eyebrow">Emergent · Interactive blog</span>
        <h3 className="feature-title">
          <a href={BLOG_URL} target="_blank" rel="noreferrer" className="card-link">Simple rules, surprising results.</a>
        </h3>
        <p className="feature-desc">
          A weekly blog where every post is something you can play with: galaxies, game theory and life, built from scratch and explained in plain words.
        </p>
        <ul className="post-list">
          {BLOG_POSTS.map((p, i) => (
            <li key={p.href}>
              <a href={p.href} target="_blank" rel="noreferrer">
                <span className="post-num">{String(BLOG_POSTS.length - i).padStart(2, '0')}</span>
                <span className="post-text"><b>{p.title}</b><small>{p.blurb}</small></span>
                <span className="arrow">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <span className="feature-cta" aria-hidden="true">Read the blog <span className="arrow">↗</span></span>
      </div>
      <div className="feature-art" aria-hidden="true">
        <div className="galaxy-stars" />
        <div className="galaxy" />
      </div>
    </article>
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
          <p>Games you can play, tools people use, simulations to poke at, and analysis of real data.</p>
        </div>

        {games.map(g => <FeaturedGame key={g.id} game={g} />)}
        <FeaturedBlog />

        <div className="grid">
          {projects.map((proj, i) => <ProjectCard key={proj.id} proj={proj} index={i} />)}
        </div>
      </div>
    </section>
  )
}
