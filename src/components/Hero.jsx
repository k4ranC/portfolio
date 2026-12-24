import { useEffect, useRef } from 'react'
import { BLOG_URL, LANTERNFALL_URL } from '../links'

const STAR_TINTS = ['255,255,255', '207,233,255', '255,226,192', '220,214,255']

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let stars = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round((w * h) / 5200)
      stars = Array.from({ length: count }, () => {
        const depth = Math.random()
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: depth * 1.3 + 0.25,
          base: depth * 0.6 + 0.25,
          phase: Math.random() * Math.PI * 2,
          twinkle: Math.random() * 0.002 + 0.0006,
          drift: depth * 0.06 + 0.01,
          tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
        }
      })
    }

    let animFrame
    const draw = (t = 0) => {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const a = s.base * (0.65 + 0.35 * Math.sin(t * s.twinkle + s.phase))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.tint},${a})`
        ctx.fill()
        if (!reduceMotion) {
          s.x -= s.drift
          if (s.x < -2) s.x = w + 2
        }
      }
      if (!reduceMotion) animFrame = requestAnimationFrame(draw)
    }

    resize()
    draw()
    const onResize = () => {
      resize()
      if (reduceMotion) draw()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section className="hero" id="top">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="container">
        <div className="hero-content">
          <a href={LANTERNFALL_URL} target="_blank" rel="noreferrer" className="chip reveal">
            <span className="chip-badge">New</span>
            Lanternfall: a pixel-art action RPG you can play in the browser
            <span className="arrow">→</span>
          </a>
          <h1 className="reveal" style={{ animationDelay: '0.08s' }}>
            Karan Chugani
            <span>builds things that move.</span>
          </h1>
          <p className="hero-sub reveal" style={{ animationDelay: '0.16s' }}>
            CS student at University of Leeds. I build software,
            simulations, tools and games, and ship them.
          </p>
          <div className="hero-actions reveal" style={{ animationDelay: '0.24s' }}>
            <a href="#projects" className="btn btn-primary">
              View projects <span className="arrow down">↓</span>
            </a>
            <a href={BLOG_URL} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Read the blog <span className="arrow">↗</span>
            </a>
          </div>
          <div className="hero-meta reveal" style={{ animationDelay: '0.32s' }}>
            <span>Software · Simulations · Games</span>
            <span><b>Leeds</b>, UK</span>
          </div>
        </div>
      </div>
    </section>
  )
}
