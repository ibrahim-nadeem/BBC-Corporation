import Icon from './Icon.jsx'
import { SERVICES } from '../data.js'
import './Services.css'

const MAIN = ['stage', 'rocket', 'party', 'pen', 'store']
const SOL = ['stage', 'store', 'board', 'rocket', 'trophy', 'dinner', 'mega', 'cal']

// Light follows the mouse inside a card
const glow = e => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="sv-head rv">
          <h2>Our <span className="hl">Services</span></h2>
          <a className="sv-link" href="#contact">Plan your event</a>
        </div>

        <div className="sv-grid">
          {SERVICES.list.map((s, i) => (
            <div key={s} className="sv-card rv" onPointerMove={glow}>
              <span className="sv-ic"><Icon name={MAIN[i]} size={30} /></span>
              <h3>{s}</h3>
              <span className="sv-mark" aria-hidden="true"><Icon name={MAIN[i]} size={150} /></span>
            </div>
          ))}
        </div>

        <div className="sv-show">
          <div className="sv-img rv"><img src={SERVICES.image} alt="Corporate event solutions from concept to perfect execution" loading="lazy" /></div>
          <ul className="sv-sol">
            {SERVICES.solutions.map((s, i) => (
              <li key={s} className="rv"><i><Icon name={SOL[i]} size={22} /></i><span>{s}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}