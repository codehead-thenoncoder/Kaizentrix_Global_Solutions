"use client";

/**
 * @file Business Home-2 Competency Orbit Canvas
 * @module src/components/business/home-2/Home2CompetencyOrbitCanvas
 * @description Reserved alternate interactive orbital diagram.
 */

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import { HOME2_COMPETENCIES, type Home2CompetencyId } from "./home2Data";

interface Home2CompetencyOrbitCanvasProps {
  onSelectCompetency?: (id: Home2CompetencyId) => void;
}

function NodeIcon({ id }: { id: Home2CompetencyId }) {
  const props = {
    className: "w-3.5 h-3.5 shrink-0",
    strokeWidth: 1.75 as const,
    "aria-hidden": true as const,
  };
  switch (id) {
    case "software-product":
      return <Code2 {...props} />;
    case "data-engineering":
      return <Database {...props} />;
    case "ai-ml":
      return <BrainCircuit {...props} />;
    case "cloud-devops":
      return <Cloud {...props} />;
    case "it-consulting":
      return <Briefcase {...props} />;
    case "talent-acquisition":
      return <Users {...props} />;
    case "corporate-learning":
      return <GraduationCap {...props} />;
    case "it-infrastructure":
      return <Server {...props} />;
    case "cybersecurity":
      return <ShieldCheck {...props} />;
  }
}

interface PositionedNode {
  id: Home2CompetencyId;
  xPct: number;
  yPct: number;
}

// Radial coordinates (% of square constellation stage) for crisp stationary legibility
const CORE_POSITIONS: PositionedNode[] = [
  { id: "software-product", xPct: 50, yPct: 26.5 },
  { id: "ai-ml", xPct: 71.5, yPct: 62.5 },
  { id: "data-engineering", xPct: 28.5, yPct: 62.5 },
];

const OTHER_POSITIONS: PositionedNode[] = [
  { id: "it-consulting", xPct: 79, yPct: 19 },
  { id: "talent-acquisition", xPct: 88, yPct: 48 },
  { id: "corporate-learning", xPct: 77, yPct: 80 },
  { id: "it-infrastructure", xPct: 23, yPct: 80 },
  { id: "cybersecurity", xPct: 12, yPct: 48 },
  { id: "cloud-devops", xPct: 21, yPct: 19 },
];

export function Home2CompetencyOrbitCanvas({
  onSelectCompetency,
}: Home2CompetencyOrbitCanvasProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sweepOuterRef = useRef<SVGGElement | null>(null);
  const sweepInnerRef = useRef<SVGGElement | null>(null);
  const pausedRef = useRef(false);

  const [hoveredId, setHoveredId] = useState<Home2CompetencyId | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(stage);

    let outerDeg = 0;
    let innerDeg = 180;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!visible || pausedRef.current) return;

      outerDeg = (outerDeg + dt * 14) % 360;
      innerDeg = (innerDeg - dt * 18 + 360) % 360;

      if (sweepOuterRef.current) {
        sweepOuterRef.current.setAttribute(
          "transform",
          `rotate(${outerDeg.toFixed(2)}, 300, 300)`
        );
      }
      if (sweepInnerRef.current) {
        sweepInnerRef.current.setAttribute(
          "transform",
          `rotate(${innerDeg.toFixed(2)}, 300, 300)`
        );
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  const activeItem = HOME2_COMPETENCIES.find((c) => c.id === hoveredId) ?? null;
  const coreItems = HOME2_COMPETENCIES.filter((c) => c.tier === "core");
  const otherItems = HOME2_COMPETENCIES.filter((c) => c.tier === "other");

  return (
    <div
      className="w-full flex flex-col items-center"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        setHoveredId(null);
      }}
    >
      {/* DESKTOP / TABLET STATIONARY CONSTELLATION (md+) */}
      <div className="hidden md:block w-full">
        <div className="h2-constellation" ref={stageRef}>
          {/* Ambient Orbital Geometry & Smooth Sweeping Arcs */}
          <svg
            viewBox="0 0 600 600"
            className="h2-constellation__svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="h2-const-bg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.22" />
                <stop offset="65%" stopColor="#082f6d" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#040d21" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="h2-sweep-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#67e8f9" stopOpacity="0" />
                <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#a5f3fc" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            <circle cx="300" cy="300" r="292" fill="url(#h2-const-bg)" />

            {/* Outer Ring Track (6 Other Competencies) */}
            <circle
              cx="300"
              cy="300"
              r="258"
              fill="none"
              stroke="rgba(125, 211, 252, 0.24)"
              strokeWidth="1.25"
              strokeDasharray="4 6"
            />
            <circle
              cx="300"
              cy="300"
              r="224"
              fill="none"
              stroke="rgba(56, 189, 248, 0.16)"
              strokeWidth="1"
            />

            {/* Inner Ring Track (3 Core Disciplines) */}
            <circle
              cx="300"
              cy="300"
              r="142"
              fill="rgba(14, 165, 233, 0.06)"
              stroke="rgba(103, 232, 249, 0.42)"
              strokeWidth="1.5"
            />

            {/* Radial spokes to Core + Outer nodes */}
            {CORE_POSITIONS.map((pos) => (
              <line
                key={`spoke-${pos.id}`}
                x1="300"
                y1="300"
                x2={pos.xPct * 6}
                y2={pos.yPct * 6}
                stroke="rgba(103, 232, 249, 0.22)"
                strokeWidth="1"
              />
            ))}
            {OTHER_POSITIONS.map((pos) => (
              <line
                key={`spoke-${pos.id}`}
                x1="300"
                y1="300"
                x2={pos.xPct * 6}
                y2={pos.yPct * 6}
                stroke="rgba(125, 211, 252, 0.12)"
                strokeWidth="1"
                strokeDasharray="2 5"
              />
            ))}

            {/* Animated Sweeping Orbital Arcs */}
            <g ref={sweepOuterRef}>
              <path
                d="M 300 42 A 258 258 0 0 1 524 171"
                fill="none"
                stroke="url(#h2-sweep-grad)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
            <g ref={sweepInnerRef}>
              <path
                d="M 300 158 A 142 142 0 0 1 423 229"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </svg>

          {/* Center Core Hub */}
          <div className="h2-constellation__hub" aria-hidden="true">
            <strong>360°</strong>
            <span>9 Competencies</span>
          </div>

          {/* 3 Stationary Core Competency Nodes */}
          {CORE_POSITIONS.map((pos) => {
            const item = HOME2_COMPETENCIES.find((c) => c.id === pos.id);
            if (!item) return null;
            const active = hoveredId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => onSelectCompetency?.(item.id)}
                style={{ left: `${pos.xPct}%`, top: `${pos.yPct}%` }}
                className={`h2-const-node h2-const-node--core ${
                  active ? "is-active" : ""
                }`}
              >
                <span className="h2-const-node__tag">Core · {item.code}</span>
                <span className="h2-const-node__main">
                  <NodeIcon id={item.id} />
                  <span>{item.shortTitle}</span>
                </span>
              </button>
            );
          })}

          {/* 6 Stationary Other Competency Nodes */}
          {OTHER_POSITIONS.map((pos) => {
            const item = HOME2_COMPETENCIES.find((c) => c.id === pos.id);
            if (!item) return null;
            const active = hoveredId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => onSelectCompetency?.(item.id)}
                style={{ left: `${pos.xPct}%`, top: `${pos.yPct}%` }}
                className={`h2-const-node h2-const-node--other ${
                  active ? "is-active" : ""
                }`}
              >
                <span className="h2-const-node__main">
                  <NodeIcon id={item.id} />
                  <span>{item.shortTitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Fixed-Height Live Readout Bar */}
        <div className="h2-orbit-caption w-full" role="status" aria-live="polite">
          {activeItem ? (
            <div className="flex items-center justify-between gap-3 w-full text-left">
              <div className="min-w-0">
                <span className="block text-[11px] font-mono text-[#67e8f9]">
                  {activeItem.tierLabel} · {activeItem.code}
                </span>
                <p className="text-xs text-[#eef8ff] truncate">
                  <strong>{activeItem.title}</strong>: {activeItem.navCue}
                </p>
              </div>
              <ArrowDownRight
                className="w-4 h-4 text-[#67e8f9] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
          ) : (
            <p className="text-xs text-[#dbeafe]">
              Select any Core (3) or Enterprise (6) competency to inspect its blueprint
            </p>
          )}
        </div>
      </div>

      {/* MOBILE COMPACT CONSTELLATION (< 768px) */}
      <div className="md:hidden w-full max-w-[440px] rounded-[24px] border border-cyan-300/20 bg-[#061530]/92 p-4 text-left space-y-3.5">
        <div>
          <span className="block text-xs font-mono font-semibold text-[#67e8f9] mb-2">
            Core Disciplines (03)
          </span>
          <div className="grid grid-cols-1 gap-2">
            {coreItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCompetency?.(item.id)}
                className="min-h-[44px] rounded-[14px] border border-cyan-300/35 bg-cyan-400/12 px-3.5 py-2.5 text-left text-xs font-semibold text-white flex items-center justify-between gap-2 hover:bg-cyan-400/20 transition-colors"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <NodeIcon id={item.id} />
                  <span className="truncate">{item.shortTitle}</span>
                </span>
                <ArrowDownRight
                  className="w-4 h-4 text-[#67e8f9] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-mono font-semibold text-[#bae6fd] mb-2">
            Enterprise Capabilities (06)
          </span>
          <div className="grid grid-cols-2 gap-2">
            {otherItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCompetency?.(item.id)}
                className="min-h-[44px] rounded-[14px] border border-white/15 bg-white/10 px-3 py-2 text-left text-xs font-semibold text-white flex items-center gap-1.5 hover:bg-white/15 transition-colors"
              >
                <NodeIcon id={item.id} />
                <span className="truncate">{item.shortTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
