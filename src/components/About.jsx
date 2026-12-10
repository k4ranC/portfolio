const STACK = ['Python', 'JavaScript', 'React', 'three.js', 'WebGPU', 'NumPy', 'Astro', 'Vite']

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div>
          <span className="eyebrow">About</span>
          <h2 className="section-title">End to end, <em>for real use.</em></h2>
        </div>
        <div>
          <p className="about-lead">
            I'm a third-year Computer Science student at the University of Leeds who likes building things end to end: software people can use, simulations, and analysis of real data.
          </p>
          <p className="about-body">
            I work across web apps, Python and scientific computing, from a free tool for tradespeople to a black hole simulator. Currently applying to Masters programmes in computer science.
          </p>
          <div className="stack">
            {STACK.map(s => <span key={s} className="tag">{s}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
