import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { BRAND } from '../data.js'
import './Navbar.css'

const LINKS = [['Mission', '#mission', 'hand'], ['Vision', '#vision', 'star'], ['Services', '#services', 'stage'], ['Clients', '#clients', 'people'], ['Portfolio', '#portfolio', 'board'], ['Team', '#team', 'person']]
const BREAK = 1100 // keep in sync with the media query in Navbar.css

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hover, setHover] = useState('')
  const [pill, setPill] = useState({ x: 0, w: 0 })
  const navRef = useRef(null)
  const linksRef = useRef(null)
  const close = () => setOpen(false)
  const target = hover || active

  // Scroll state, reading progress and current section
  useEffect(() => {
    const f = () => {
      setSolid(scrollY > 40)
      const max = document.documentElement.scrollHeight - innerHeight
      navRef.current?.style.setProperty('--p', max > 0 ? scrollY / max : 0)
      let now = '', best = -Infinity
      for (const [, h] of LINKS) {
        const top = document.querySelector(h)?.getBoundingClientRect().top
        if (top !== undefined && top <= innerHeight * 0.4 && top > best) { best = top; now = h }
      }
      setActive(now)
    }
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])

  // Move the highlight under the hovered or current link
  useLayoutEffect(() => {
    const box = linksRef.current
    const move = () => {
      const a = target && box.querySelector(`a[href="${target}"]`)
      setPill(p => (a ? { x: a.offsetLeft, w: a.offsetWidth } : { x: p.x, w: 0 }))
    }
    move()
    const ro = new ResizeObserver(move)
    ro.observe(box)
    return () => ro.disconnect()
  }, [target])

  // Lock page scroll while the menu is open; close on Escape or when resized to desktop
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    const key = e => e.key === 'Escape' && close()
    const size = () => innerWidth > BREAK && close()
    addEventListener('keydown', key); addEventListener('resize', size)
    return () => { document.documentElement.classList.remove('menu-open'); removeEventListener('keydown', key); removeEventListener('resize', size) }
  }, [open])

  const glow = e => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  }

  return (
    <>
      <nav ref={navRef} className={'nav' + (solid ? ' solid' : '') + (open ? ' open' : '')}>
        <div className="nav-bar" onPointerMove={glow}>
          <a href="#top" className="nav-brand" onClick={close} aria-label="Business Bridge Corporate, home"><img src={BRAND.logoNav} alt="Business Bridge Corporate" /></a>
          <div className="nav-links" ref={linksRef} onMouseLeave={() => setHover('')}>
            <i className="nav-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w, opacity: pill.w ? 1 : 0 }} />
            {LINKS.map(([t, h]) => (
              <a key={t} href={h} className={active === h ? 'on' : undefined} aria-current={active === h ? 'location' : undefined} onMouseEnter={() => setHover(h)}>{t}</a>
            ))}
          </div>
          <a href="#contact" className="nav-cta">Contact Us</a>
          <button className="nav-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(o => !o)}>
            <span /><span />
          </button>
          <b className="nav-progress" />
        </div>
      </nav>

      <div id="mobile-menu" className={'mm' + (open ? ' open' : '')} aria-hidden={!open} data-lenis-prevent>
        <div className="mm-in">
          <div className="mm-grid">
            {LINKS.map(([t, h, ic], i) => (
              <a key={t} href={h} className={active === h ? 'on' : undefined} style={{ '--i': i }} tabIndex={open ? 0 : -1} onClick={close}><Icon name={ic} size={26} /><span>{t}</span></a>
            ))}
          </div>
          <a href="#contact" className="mm-cta" style={{ '--i': LINKS.length }} tabIndex={open ? 0 : -1} onClick={close}>Contact Us</a>
          <p className="mm-foot" style={{ '--i': LINKS.length + 1 }}>{BRAND.insta}</p>
        </div>
      </div>
    </>
  )
}