"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { KGS_SVAYAM_DATA } from "./svayamBusinessData";

const KgsHeroEcosystemCanvas = dynamic(
  () =>
    import("./KgsHeroEcosystemCanvas").then((m) => m.KgsHeroEcosystemCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="kgs-eco-loading" aria-hidden="true">
        <div className="kgs-eco-loading__ring kgs-eco-loading__ring--outer" />
        <div className="kgs-eco-loading__ring kgs-eco-loading__ring--inner" />
        <div className="kgs-eco-loading__core">
          <strong>360°</strong>
          <span>Competency Ecosystem</span>
        </div>
      </div>
    ),
  }
);

function HeroWaveFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      w = Math.max(rect?.width ?? window.innerWidth, 320);
      h = Math.max(rect?.height ?? window.innerHeight, 480);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let rafId = 0;
    const startSec = performance.now() * 0.001;

    const draw = () => {
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
      const t = reducedMotion ? 0 : performance.now() * 0.001 - startSec;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Sweeping cyan fiber-optic wave mesh stretching from bottom-left across right
      const cols = Math.min(82, Math.max(40, Math.round(w / 18)));
      const rows = 14;
      for (let r = 0; r < rows; r++) {
        const rn = r / (rows - 1);
        for (let c = 0; c < cols; c++) {
          const cn = c / (cols - 1);
          const x = cn * w;
          const waveY =
            Math.sin(cn * 5.2 + t * 0.8 + rn * 2.1) * 24 +
            Math.cos(cn * 3.1 - rn * 1.6 + t * 0.5) * 16;
          const baseY = h * (0.94 - rn * 0.14 - cn * 0.03 * (1 - cn));
          const y = baseY + waveY;

          const leftFocus = Math.max(0.2, 1 - cn * 0.35);
          const alpha = (0.14 + (1 - rn) * 0.48) * leftFocus;
          const radius = 1.1 + (1 - rn) * 1.15;

          ctx.fillStyle =
            rn < 0.35
              ? `rgba(103, 232, 249, ${alpha.toFixed(3)})`
              : `rgba(56, 189, 248, ${(alpha * 0.72).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="kgs-hero__wave-canvas" />;
}

export function KgsBusinessHero() {
  const { hero } = KGS_SVAYAM_DATA;

  return (
    <section
      id="top"
      className="kgs-hero"
      data-theme="deep"
      aria-label="Kaizentrix Global Solutions Hero"
    >
      {/* Full-Width Decorative Hero Atmosphere: Glass Ribbons + Sweeping Cyan Particle Wave */}
      <div className="kgs-hero__backdrop" aria-hidden="true">
        <div className="kgs-hero__glow kgs-hero__glow--left" />
        <div className="kgs-hero__glow kgs-hero__glow--right" />
        <div className="kgs-hero__ribbon kgs-hero__ribbon--one" />
        <div className="kgs-hero__ribbon kgs-hero__ribbon--two" />
        <div className="kgs-hero__ribbon kgs-hero__ribbon--three" />
        <HeroWaveFieldCanvas />
      </div>

      <div className="kgs-hero__container wrap">
        {/* LEFT: Restored Original Content in Current Dark-Sapphire Hero Styling */}
        <div className="kgs-hero__copy">
          <p className="kgs-hero__eyebrow">{hero.eyebrow}</p>

          <h1 className="kgs-hero__title">
            <span>{hero.titleTop}</span>
            <span className="kgs-hero__title-accent">{hero.titleHighlight}</span>
          </h1>

          <p className="kgs-hero__sub">
            We help businesses{" "}
            <strong>develop software products</strong>,{" "}
            <strong>manage multi-cloud infrastructure</strong>,{" "}
            <strong>strengthen cybersecurity</strong>, and build{" "}
            <strong>AI solutions (Agentic AI &amp; AIOps)</strong> — alongside
            practical technology internships.
          </p>

          <div className="kgs-hero__actions">
            <a href={hero.primaryCta.href} className="btn btn--lg kgs-hero__btn-primary">
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              className="btn btn--lg btn--outline kgs-hero__btn-secondary"
              data-contact="true"
            >
              {hero.secondaryCta.label}
            </button>
          </div>

          <ul className="kgs-hero__pillars kgs-hero__metrics" aria-label="Key benchmarks">
            {hero.metrics.map((metric) => (
              <li key={metric.label} className="kgs-hero__pillar">
                <strong className="kgs-hero__metric-val">{metric.value}</strong>
                <span className="kgs-hero__metric-lbl">{metric.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT: 5-Layer Floating Holographic Competency Ecosystem Wheel (No Pedestal, No Bottom Box) */}
        <div className="kgs-hero__visual">
          <KgsHeroEcosystemCanvas />
        </div>
      </div>
    </section>
  );
}
