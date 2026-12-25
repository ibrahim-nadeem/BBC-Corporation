import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND } from "../data.js";
import "./Loader.css";

export default function Loader({ onDone }) {
  const [n, setN] = useState(0);
  const ref = useRef();
  useEffect(() => {
    // context + revert keeps it correct under React StrictMode
    const ctx = gsap.context(() => {
      const o = { v: 0 };
      gsap
        .timeline()
        .from(".ld-frame", {
          scale: 0.8,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        })
        .to(
          o,
          {
            v: 100,
            duration: 2.2,
            ease: "power1.inOut",
            onUpdate: () => setN(Math.round(o.v)),
          },
          0,
        )
        .to(".ld-bar i", { scaleX: 1, duration: 2.2, ease: "power1.inOut" }, 0)
        .to(
          ".ld-in",
          { scale: 1.12, opacity: 0, duration: 0.5, ease: "power2.in" },
          "+=0.2",
        )
        .to(".ld-half.left", {
          xPercent: -101,
          duration: 1.2,
          ease: "power4.inOut",
          onStart: onDone,
        })
        .to(
          ".ld-half.right",
          { xPercent: 101, duration: 1.2, ease: "power4.inOut" },
          "<",
        )
        .set(ref.current, { display: "none" });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div className="loader" ref={ref} role="status" aria-label="Loading">
      <i className="ld-half left" />
      <i className="ld-half right" />
      <div className="ld-in">
        <div className="ld-frame">
          <img className="ld-logo" src={BRAND.logo} alt={BRAND.name} />
        </div>
        <div className="ld-n">
          {n}
          <small>%</small>
        </div>
        <div className="ld-bar">
          <i />
        </div>
      </div>
    </div>
  );
}
