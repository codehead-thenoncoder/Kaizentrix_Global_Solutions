"use client";

/**
 * @file Business Homepage Competency Hero
 * @module src/components/business/KgsBusinessHero
 * @description Hero section featuring the 360-degree Competency Ecosystem and hover-revealed particle mesh.
 */

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { KGS_BUSINESS_DATA } from "./kgsBusinessData";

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

function HeroWaveFieldCanvas({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let dpr = 1;

    interface Particle {
      hx: number;
      hy: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      phase: number;
      speed: number;
      angleOffset: number;
      colorIdx: number;
    }

    const PALETTE = [
      [103, 232, 249], // cyan-300
      [56, 189, 248],  // sky-400
      [129, 140, 248], // indigo-400
      [165, 243, 252], // cyan-200
    ];

    let particles: Particle[] = [];

    const buildGrid = () => {
      particles = [];
      const step = Math.max(42, Math.min(58, Math.round(w / 26)));
      const cols = Math.ceil(w / step) + 1;
      const rows = Math.ceil(h / step) + 1;
      let seed = 1337;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jx = (rand() - 0.5) * step * 0.72;
          const jy = (rand() - 0.5) * step * 0.72;
          const hx = c * step + jx;
          const hy = r * step + jy;
          particles.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            r: 1.2 + rand() * 1.15,
            phase: rand() * Math.PI * 2,
            speed: 0.65 + rand() * 0.75,
            angleOffset: (rand() - 0.5) * 0.5,
            colorIdx: Math.floor(rand() * PALETTE.length),
          });
        }
      }
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      w = Math.max(rect.width || window.innerWidth, 320);
      h = Math.max(rect.height || window.innerHeight, 480);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      buildGrid();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(section);

    let rafId = 0;
    let pointerInside = false;
    let hoverFade = 0;
    let mx = w * 0.5;
    let my = h * 0.5;
    let smx = mx;
    let smy = my;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const targetFade = pointerInside ? 1 : 0;
      hoverFade += (targetFade - hoverFade) * (1 - Math.exp(-8.5 * dt));

      smx += (mx - smx) * (1 - Math.exp(-14 * dt));
      smy += (my - smy) * (1 - Math.exp(-14 * dt));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (hoverFade <= 0.004) {
        hoverFade = 0;
        rafId = 0;
        return;
      }

      const t = now * 0.001;
      const influenceR = Math.max(260, Math.min(380, w * 0.28));

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const driftX = Math.sin(t * p.speed + p.phase) * 5.0;
        const driftY = Math.cos(t * p.speed * 0.85 + p.phase) * 5.0;
        const restX = p.hx + driftX;
        const restY = p.hy + driftY;

        const dx = restX - smx;
        const dy = restY - smy;
        const dist = Math.hypot(dx, dy);
        let proximity = 0;

        if (dist < influenceR && dist > 0.001) {
          proximity = 1 - dist / influenceR;
          const easeProx = proximity * proximity;
          // Radial push + subtle Antigravity tangential swirl around cursor
          const nx = dx / dist;
          const ny = dy / dist;
          const tx = -ny;
          const ty = nx;
          const push = easeProx * 26;
          const swirl = easeProx * 12;
          const targetX = restX + nx * push + tx * swirl;
          const targetY = restY + ny * push + ty * swirl;
          p.x += (targetX - p.x) * (1 - Math.exp(-12 * dt));
          p.y += (targetY - p.y) * (1 - Math.exp(-12 * dt));
        } else {
          p.x += (restX - p.x) * (1 - Math.exp(-8 * dt));
          p.y += (restY - p.y) * (1 - Math.exp(-8 * dt));
        }

        const alpha = hoverFade * (0.14 + proximity * 0.72);
        if (alpha <= 0.01) continue;

        const [cr, cg, cb] = PALETTE[p.colorIdx];
        ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
        ctx.fillStyle = ctx.strokeStyle;

        // Antigravity capsule dash orientation near cursor, soft dot across outer field
        const len = 1.6 + proximity * 6.5;
        const ang =
          proximity > 0.02
            ? Math.atan2(dy, dx) + p.angleOffset * (1 - proximity * 0.5)
            : p.angleOffset;
        const hxLen = Math.cos(ang) * len * 0.5;
        const hyLen = Math.sin(ang) * len * 0.5;

        if (proximity > 0.08) {
          ctx.lineWidth = p.r * (1.0 + proximity * 0.45);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p.x - hxLen, p.y - hyLen);
          ctx.lineTo(p.x + hxLen, p.y + hyLen);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const ensureLoop = () => {
      if (!rafId && !reducedMotion) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(draw);
      }
    };

    const onPointerEnter = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      smx = mx;
      smy = my;
      pointerInside = true;
      ensureLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      if (!pointerInside) {
        smx = mx;
        smy = my;
        pointerInside = true;
      }
      ensureLoop();
    };

    const onPointerLeave = () => {
      pointerInside = false;
      ensureLoop();
    };

    section.addEventListener("pointerenter", onPointerEnter, { passive: true });
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      section.removeEventListener("pointerenter", onPointerEnter);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [sectionRef]);

  return <canvas ref={canvasRef} className="kgs-hero__wave-canvas" />;
}

export function KgsBusinessHero() {
  const { hero } = KGS_BUSINESS_DATA;
  const heroSectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="top"
      ref={heroSectionRef}
      className="kgs-hero"
      data-theme="deep"
      aria-label="Kaizentrix Global Solutions Hero"
    >
      {/* Full-Width Decorative Hero Atmosphere: Glass Ribbons + Interactive Antigravity Dot Field */}
      <div className="kgs-hero__backdrop" aria-hidden="true">
        <div className="kgs-hero__glow kgs-hero__glow--left" />
        <div className="kgs-hero__glow kgs-hero__glow--right" />
        <div className="kgs-hero__ribbon kgs-hero__ribbon--one" />
        <div className="kgs-hero__ribbon kgs-hero__ribbon--two" />
        <div className="kgs-hero__ribbon kgs-hero__ribbon--three" />
        <HeroWaveFieldCanvas sectionRef={heroSectionRef} />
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
            <strong>AI solutions (Agentic AI &amp; AIOps)</strong>.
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
