import { CLIENTS } from '../data.js'
import './Clients.css'

const half = Math.ceil(CLIENTS.length / 2)
const Row = ({ items, rev }) => (
  <div className={'cl-row' + (rev ? ' rev' : '')}>
    <div className="cl-track" style={{ '--t': `${Math.max(24, items.length * 5)}s` }}>
      {[...items, ...items].map((c, i) => {
        const copy = i >= items.length
        return (
          <figure key={i} className="cl-card" aria-hidden={copy || undefined}>
            <img src={c.src} alt={copy ? '' : c.name} loading="lazy" />
            <figcaption>{c.name}</figcaption>
          </figure>
        )
      })}
    </div>
  </div>
)

export default function Clients() {
  return (
    <section className="sec" id="clients">
      <div className="wrap"><h2 className="rv cl-title">Our <span className="hl">Clients</span></h2></div>
      <div className="cl-stage rv">
        <div className="cl-rows">
          <Row items={CLIENTS.slice(0, half)} />
          <Row items={CLIENTS.slice(half)} rev />
        </div>
      </div>
    </section>
  )
}