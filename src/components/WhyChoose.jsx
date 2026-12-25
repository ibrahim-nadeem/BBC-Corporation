import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { WHY } from '../data.js'
import './WhyChoose.css'

const IC = ['cal', 'bulb', 'trophy', 'person', 'pin', 'sound']

export default function WhyChoose() {
  const [a, setA] = useState(0)
  const [hold, setHold] = useState(false)
  const [t, d] = WHY.items[a]

  useEffect(() => {
    if (hold) return
    const id = setTimeout(() => setA(v => (v + 1) % WHY.items.length), 4000)
    return () => clearTimeout(id)
  }, [a, hold])

  return (
    <section className="sec" id="why">
      <div className="wrap">
        <h2 className="rv wy-title">Why Choose <span className="hl">Business Bridge Corporate?</span></h2>

        <div className="wy rv" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <div className="wy-stage">
            <i className="wy-rays" />
            <img src={WHY.image} alt="Business Bridge Corporate crystal award" loading="lazy" />
            <div key={a} className="wy-cap" aria-live="polite">
              <span><Icon name={IC[a]} size={30} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          </div>

          <div className="wy-list">
            {WHY.items.map(([name], i) => (
              <button key={name} type="button" className={a === i ? 'on' : ''} aria-pressed={a === i} onMouseEnter={() => setA(i)} onClick={() => setA(i)}>
                <Icon name={IC[i]} size={24} />
                <span>{name}</span>
                {a === i && !hold && <b />}
              </button>
            ))}
          </div>
        </div>

        <div className="wy-stats">
          {WHY.stats.map(([n, s, l]) => <div key={l} className="rv"><b data-n={n} data-s={s}>{n}{s}</b><span>{l}</span></div>)}
        </div>
      </div>
    </section>
  )
}