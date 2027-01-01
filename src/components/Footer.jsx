import { BLOG_URL, GITHUB_URL } from '../links'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Karan Chugani. All rights reserved.</span>
        <div className="footer-links">
          <a href={BLOG_URL} target="_blank" rel="noreferrer">Blog</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
