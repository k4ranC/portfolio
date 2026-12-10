import { useEffect, useState } from 'react'
import { GALAXY_BLOG_URL } from '../links'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Karan Chugani, back to top">
          <span className="brand-mark" aria-hidden="true" />
          Karan Chugani
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="#about" className="hide-sm">About</a>
          <a href="#projects" className="hide-sm">Projects</a>
          <a href="#contact" className="hide-sm">Contact</a>
          <a href={GALAXY_BLOG_URL} target="_blank" rel="noreferrer" className="nav-cta">
            Blog <span className="arrow">↗</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
