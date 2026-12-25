import { useEffect, useRef, useState } from "react";
import { TEAM } from "../data.js";
import "./Team.css";

const PHOTOS = {
  ibrahim: "Project Manager bbc.webp",
  majid: "majid.webp",
  hasnain: "supervisor.webp",
};
const src = (f) => `/images/team/${PHOTOS[f] || `${f}.jpg`}`;
const N = TEAM.length;

export default function Team() {
  const [a, setA] = useState(0);
  const [hold, setHold] = useState(false);
  const startX = useRef(0);
  const step = (d) => setA((v) => (v + d + N) % N);
  const [name, role] = TEAM[a];

  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => step(1), 3500);
    return () => clearTimeout(id);
  }, [a, hold]);

  // Shortest distance from the active card, so the ring wraps both ways
  const offset = (i) => {
    let d = i - a;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    return d;
  };

  return (
    <section className="sec" id="team">
      <div className="wrap">
        <h2 className="rv tm-title">Our <span className="hl">Team</span></h2>
      </div>
      <div
        className="tm-show rv"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {/* huge name behind the cards */}
        <span key={"g" + a} className="tm-ghost" aria-hidden="true">{name.split(" ")[0]}</span>

        <div
          className="tm-ring"
          onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - startX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
          }}
        >
          {TEAM.map(([n, , f], i) => {
            const d = offset(i);
            return (
              <button
                key={n}
                type="button"
                className={"tm-card" + (d === 0 ? " on" : "") + (Math.abs(d) > 2 ? " far" : "")}
                style={{ "--d": d, "--ad": Math.abs(d) }}
                onClick={() => setA(i)}
                aria-label={n}
                tabIndex={Math.abs(d) > 2 ? -1 : 0}
              >
                <img src={src(f)} alt={n} loading="lazy" />
              </button>
            );
          })}
        </div>

        <div key={a} className="tm-info">
          <h3>{name}</h3>
          <p>{role}</p>
        </div>

        <div className="tm-nav">
          <button type="button" aria-label="Previous member" onClick={() => step(-1)}>‹</button>
          <span>{a + 1} / {N}</span>
          <button type="button" aria-label="Next member" onClick={() => step(1)}>›</button>
        </div>
      </div>
    </section>
  );
}