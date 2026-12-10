import { EMAIL, GITHUB_URL } from '../links'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let's <em>talk.</em></h2>
          <p>
            Open to research collaborations, internships, and conversations about computational physics or applied mathematics.
          </p>
          <div className="hero-actions">
            <a href={`mailto:${EMAIL}`} className="btn btn-primary">Email me</a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn btn-ghost">
              GitHub <span className="arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
