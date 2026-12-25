import { useEffect, useRef, useState } from "react";
import { PORTFOLIO } from "../data.js";
import "./Portfolio.css";

const N = PORTFOLIO.length;

// Rows of 4+2, then 2+2+2. The last row is stretched so there is no empty gap.
const size = (i) => {
  const r = N % 5,
    tail = i >= N - (r || 0);
  if (tail && r === 1) return " full";
  if (tail && r === 3 && i === N - 1) return " full";
  if (tail && r === 4 && i >= N - 2) return " half";
  return i % 5 === 0 ? " wide" : "";
};

export default function Portfolio() {
  const [at, setAt] = useState(null);
  const startX = useRef(0);
  const isOpen = at !== null;
  const item = isOpen ? PORTFOLIO[at] : null;
  const step = (d) => setAt((v) => (v + d + N) % N);

  useEffect(() => {
    if (!isOpen) return;
    const k = (e) => {
      if (e.key === "Escape") setAt(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", k);
    return () => {
      removeEventListener("keydown", k);
      document.documentElement.style.overflow = prev;
    };
  }, [isOpen]);

  return (
    <section className="sec" id="portfolio">
      <div className="wrap">
        <h2 className="rv pf-title">
          Event <span className="hl">Portfolio</span>
        </h2>
        <div className="pf-grid">
          {PORTFOLIO.map((e, i) => (
            <button
              key={e.client + i}
              type="button"
              className={"pf-card rv" + size(i)}
              onClick={() => setAt(i)}
            >
              <img
                className="pf-img"
                src={e.src}
                alt={`${e.client}: ${e.title}`}
                loading="lazy"
              />
              <span className="pf-zoom" aria-hidden="true">
                +
              </span>
              <span className="pf-cap">
                <span className="pf-logo">
                  <img src={e.logo} alt="" />
                </span>
                <span>
                  <b>{e.client}</b>
                  <small>{e.title}</small>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {item && (
        <div
          className="pf-lb"
          role="dialog"
          aria-modal="true"
          aria-label={item.client}
          data-lenis-prevent
          onClick={() => setAt(null)}
          onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - startX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <img
            key={at}
            src={item.src}
            alt={item.title}
            onClick={(e) => e.stopPropagation()}
          />
          <p>
            <b>{item.client}</b>
            {item.title}
            <small>
              {at + 1} of {N}
            </small>
          </p>
          <button type="button" className="pf-x" aria-label="Close" autoFocus>
            ×
          </button>
          <button
            type="button"
            className="pf-nav prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="pf-nav next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
