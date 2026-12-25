import { BRAND } from '../data.js'
import './Footer.css'

const LINKS = ['Mission', 'Vision', 'Services', 'Clients', 'Portfolio', 'Team', 'Contact']

export default function Footer() {
  return (
    <footer className="ft">
      <h2 className="ft-big">Thank You</h2>
      <p className="ft-tag">“{BRAND.tagline}”</p>

      <div className="ft-panel">
        <a href="#top" aria-label="Back to top"><img className="ft-logo" src={BRAND.logoNav} alt={BRAND.name} /></a>
        <nav className="ft-links" aria-label="Footer">
          {LINKS.map(t => <a key={t} href={'#' + t.toLowerCase()}>{t}</a>)}
        </nav>
        <a className="ft-top" href="#top" aria-label="Back to top">↑</a>
      </div>

      <div className="ft-base">
        <span>© {new Date().getFullYear()} {BRAND.name}</span>
        <span>{BRAND.insta}</span>
      </div>
    </footer>
  )
}