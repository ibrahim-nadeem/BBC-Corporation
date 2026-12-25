import { useEffect } from 'react'
import gsap from 'gsap'
import { BRAND } from '../data.js'
import './Hero.css'

export default function Hero({ ready }) {
  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-in > *', { y: 60, opacity: 0, filter: 'blur(12px)', stagger: 0.14, duration: 1.2, ease: 'power3.out', delay: 0.5, clearProps: 'all' })
    })
    return () => ctx.revert()
  }, [ready])

  // Spotlight follows the pointer and the logo tilts toward it
  const move = e => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`)
    el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`)
  }

  return (
    <header className="hero" id="top" onPointerMove={move}>
      <div className="hero-aurora" />
      <div className="hero-grid" />
      <i className="beam b1" /><i className="beam b2" /><i className="beam b3" />
      <div className="hero-sparks" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 47) % 100}%`, animationDelay: `${-(i * 1.3)}s`, animationDuration: `${9 + (i % 6) * 2}s` }} />
        ))}
      </div>
      <div className="hero-spot" />

      <div className="hero-in wrap">
        <div className="hero-stage">
          <div className="hero-frame">
            <img className="hero-logo" src={BRAND.logo} alt={BRAND.name} />
          </div>
        </div>
        <p className="hero-tag">“{BRAND.tagline}”</p>
        <p className="hero-loc">Located in Lahore, Pakistan</p>
        <div className="hero-btns">
          <a className="btn" href="#portfolio">View Event Portfolio</a>
          <a className="btn ghost" href="#contact">Contact Us</a>
        </div>
        <span className="hero-scroll">Scroll</span>
      </div>
    </header>
  )
}