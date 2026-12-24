import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const GradientWaves = dynamic(() => import("@/comps/Global/GradientWaves/GradientWaves"), { ssr: false });

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 960);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-rings">
        <GradientWaves horizonColor="#6342AC" waveColor="#9F73E6" crestColor="#CEB5F8" />
      </div>
      <div className="hero-inner">
        <h1 className="syne">
          <span className="hero-title-word">Hiring agents for growing businesses</span>{" "}
          <br />
          <em className="hero-title-word">Your first role is always on us</em>
        </h1>
        <p className="hero-sub" style={{ fontFamily: "'Inter', sans-serif" }}>
          Agents designed to complement, not replace, human decision-making
        </p>
        <div
          className={`hero-banner${isMobile ? " hero-banner-mobile" : ""}`}
          onMouseMove={e => {
            const r = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            e.currentTarget.style.transform = `perspective(700px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) scale(1.015)`;
          }}
          onMouseLeave={e => { e.currentTarget.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)"; }}
        >
          <span className="hero-banner-text syne">No subscription. On-demand agents&nbsp;</span>
          <a href="#demo" className="hero-cta" style={{ fontFamily: "'Inter', sans-serif", textTransform: "none" }}>Request Demo</a>
        </div>
      </div>
    </section>
  );
}
