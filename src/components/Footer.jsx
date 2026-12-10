import { GALAXY_BLOG_URL, GITHUB_URL } from '../links'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Karan Chugani</span>
        <div className="footer-links">
          <a href={GALAXY_BLOG_URL} target="_blank" rel="noreferrer">Blog</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
