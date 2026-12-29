"use client";

/**
 * @file Business Home-2 Hero Section
 * @module src/components/business/home-2/Home2BusinessHero
 * @description Reserved alternate homepage hero featuring Home2CompetencyOrbitCanvas.
 */

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { HOME2_HERO, type Home2CompetencyId } from "./home2Data";

const Home2CompetencyOrbitCanvas = dynamic(
  () =>
    import("./Home2CompetencyOrbitCanvas").then(
      (m) => m.Home2CompetencyOrbitCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="kgs-eco-loading" aria-hidden="true">
        <div className="kgs-eco-loading__ring kgs-eco-loading__ring--outer" />
        <div className="kgs-eco-loading__ring kgs-eco-loading__ring--inner" />
        <div className="kgs-eco-loading__core">
          <strong>360°</strong>
          <span>9 Competencies</span>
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

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    let rafId = 0;
    const startSec = performance.now() * 0.001;

    const draw = () => {
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
      if (!visible && !reducedMotion) return;
      const t = reducedMotion ? 0 : performance.now() * 0.001 - startSec;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cols = Math.min(54, Math.max(28, Math.round(w / 26)));
      const rows = 10;
      for (let r = 0; r < rows; r++) {
        const rn = r / (rows - 1);
        for (let c = 0; c < cols; c++) {
          const cn = c / (cols - 1);
          const x = cn * w;
          const waveY =
            Math.sin(cn * 5.2 + t * 0.7 + rn * 2.1) * 20 +
            Math.cos(cn * 3.1 - rn * 1.6 + t * 0.45) * 14;
          const baseY = h * (0.94 - rn * 0.13 - cn * 0.03 * (1 - cn));
          const y = baseY + waveY;

          const leftFocus = Math.max(0.18, 1 - cn * 0.35);
          const alpha = (0.12 + (1 - rn) * 0.4) * leftFocus;
          const radius = 1.1 + (1 - rn) * 1.05;

          ctx.fillStyle =
            rn < 0.35
              ? `rgba(103, 232, 249, ${alpha.toFixed(3)})`
              : `rgba(56, 189, 248, ${(alpha * 0.68).toFixed(3)})`;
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
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="kgs-hero__wave-canvas" />;
}

interface Home2BusinessHeroProps {
  onSelectCompetency: (id: Home2CompetencyId) => void;
}

export function Home2BusinessHero({
  onSelectCompetency,
}: Home2BusinessHeroProps) {
  const handleSelectCompetency = (id: Home2CompetencyId) => {
    onSelectCompetency(id);
    const targetId =
      id === "software-product" || id === "data-engineering" || id === "ai-ml"
        ? "how"
        : `cap-${id}`;
    const el = document.getElementById(targetId) ?? document.getElementById("how");
    if (el) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      el.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: targetId === "how" ? "start" : "center",
      });
    }
  };

  return (
    <section
      id="top"
      className="kgs-hero h2-hero"
      data-theme="deep"
      aria-label="Kaizentrix Global Solutions Nine Competencies"
    >
      <div className="kgs-hero__backdrop" aria-hidden="true">
        <div className="kgs-hero__glow kgs-hero__glow--left" />
        <div className="kgs-hero__glow kgs-hero__glow--right" />
        <HeroWaveFieldCanvas />
      </div>

      <div className="wrap kgs-hero__container">
        <div className="kgs-hero__copy">
          <p className="kgs-hero__eyebrow">{HOME2_HERO.eyebrow}</p>

          <h1 className="kgs-hero__title">
            <span>{HOME2_HERO.titleTop}</span>
            <span className="kgs-hero__title-accent">
              {HOME2_HERO.titleHighlight}
            </span>
          </h1>

          <p className="kgs-hero__sub">{HOME2_HERO.subtext}</p>

          <div className="kgs-hero__actions">
            <a
              href={HOME2_HERO.primaryCta.href}
              className="btn btn--lg kgs-hero__btn-primary whitespace-nowrap min-h-[44px]"
            >
              <span>{HOME2_HERO.primaryCta.label}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              className="btn btn--lg btn--outline kgs-hero__btn-secondary whitespace-nowrap min-h-[44px]"
              data-contact="true"
            >
              {HOME2_HERO.secondaryCta.label}
            </button>
          </div>
        </div>

        <div className="kgs-hero__visual">
          <Home2CompetencyOrbitCanvas
            onSelectCompetency={handleSelectCompetency}
          />
        </div>
      </div>
    </section>
  );
}
