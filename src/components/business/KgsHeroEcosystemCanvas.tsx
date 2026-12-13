"use client";

import React, { useEffect, useRef, useState } from "react";
import { type CompetencyNodeData } from "./svayamBusinessData";

const CX = 380;
const CY = 380;

function polar(cx: number, cy: number, r: number, clockDeg: number) {
  const rad = ((clockDeg - 90) * Math.PI) / 180;
  return {
    x: cx + Math.cos(rad) * r,
    y: cy + Math.sin(rad) * r,
  };
}

function sectorPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number
) {
  const p1 = polar(cx, cy, rOut, startDeg);
  const p2 = polar(cx, cy, rOut, endDeg);
  const p3 = polar(cx, cy, rIn, endDeg);
  const p4 = polar(cx, cy, rIn, startDeg);
  const span = (endDeg - startDeg + 360) % 360;
  const large = span > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOut} ${rOut} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rIn} ${rIn} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function SectorVectorIcon({
  iconKey,
  x,
  y,
}: {
  iconKey: CompetencyNodeData["iconKey"];
  x: number;
  y: number;
}) {
  const stroke = "#bae6fd";
  const common = {
    fill: "none",
    stroke,
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <g transform={`translate(${x}, ${y})`}>
      {iconKey === "code" && (
        <g {...common}>
          <polyline points="-7,-3 -11.5,1.5 -7,6" />
          <polyline points="7,-3 11.5,1.5 7,6" />
          <line x1="2.2" y1="-4.5" x2="-2.2" y2="8.5" />
        </g>
      )}
      {iconKey === "database" && (
        <g {...common}>
          <ellipse cx="-2" cy="-5.5" rx="7.5" ry="3" />
          <path d="M-9.5,-5.5 v10 c0,1.7 3.4,3 7.5,3 s7.5,-1.3 7.5,-3 v-10" />
          <path d="M-9.5,-0.5 c0,1.7 3.4,3 7.5,3 s7.5,-1.3 7.5,-3" />
          <circle cx="10" cy="-2.5" r="1.8" />
          <circle cx="10" cy="4.5" r="1.8" />
        </g>
      )}
      {iconKey === "brain" && (
        <g {...common}>
          <path d="M-1,-8.5 c-3.8,0 -5.6,2.8 -5.6,5.2 c-2.3,0.5 -3.7,2.8 -3.7,5.2 c0,3 2.2,5.1 5.1,5.1 c0.9,1.5 2.4,2.1 4.2,2.1" />
          <path d="M1,-8.5 c3.8,0 5.6,2.8 5.6,5.2 c2.3,0.5 3.7,2.8 3.7,5.2 c0,3 -2.2,5.1 -5.1,5.1 c-0.9,1.5 -2.4,2.1 -4.2,2.1" />
          <line x1="0" y1="-8.5" x2="0" y2="9.1" />
          <circle cx="-3.6" cy="-1" r="1.1" fill={stroke} stroke="none" />
          <circle cx="3.6" cy="-1" r="1.1" fill={stroke} stroke="none" />
        </g>
      )}
      {iconKey === "cloud" && (
        <g {...common}>
          <path d="M-8.5,5 h16 a5,5 0 0 0 1.2,-9.8 a6.8,6.8 0 0 0 -13,-1.5 a5.2,5.2 0 0 0 -4.2,11.3 z" />
          <path d="M-2.8,1.5 l2.8,-3 l2.8,3" />
          <line x1="0" y1="-1.2" x2="0" y2="5.8" />
        </g>
      )}
      {iconKey === "briefcase" && (
        <g {...common}>
          <rect x="-10.5" y="-3.5" width="21" height="13" rx="2.5" />
          <path d="M-4.5,-3.5 v-2.8 a2,2 0 0 1 2,-2 h5 a2,2 0 0 1 2,2 v2.8" />
          <line x1="-10.5" y1="2" x2="10.5" y2="2" />
        </g>
      )}
      {iconKey === "users" && (
        <g {...common}>
          <circle cx="0" cy="-4.5" r="3.8" />
          <path d="M-6.5,8 c0,-3.8 3,-6 6.5,-6 s6.5,2.2 6.5,6" />
          <circle cx="-8" cy="-2" r="2.6" />
          <path d="M-12.5,7.5 c0,-2.6 1.8,-4.5 4.2,-4.5" />
          <circle cx="8" cy="-2" r="2.6" />
          <path d="M12.5,7.5 c0,-2.6 -1.8,-4.5 -4.2,-4.5" />
        </g>
      )}
      {iconKey === "graduation" && (
        <g {...common}>
          <polygon points="0,-8.5 -11.5,-2.5 0,3.2 11.5,-2.5" />
          <path d="M-6.5,0.5 v5.8 c0,1.9 3,3.3 6.5,3.3 s6.5,-1.4 6.5,-3.3 v-5.8" />
          <line x1="10.5" y1="-2" x2="10.5" y2="5.8" />
        </g>
      )}
      {iconKey === "server" && (
        <g {...common}>
          <rect x="-10.5" y="-8" width="21" height="6.8" rx="2" />
          <rect x="-10.5" y="1.5" width="21" height="6.8" rx="2" />
          <circle cx="-5.5" cy="-4.6" r="1" fill={stroke} stroke="none" />
          <circle cx="-5.5" cy="4.9" r="1" fill={stroke} stroke="none" />
          <line x1="0" y1="-4.6" x2="6.5" y2="-4.6" />
          <line x1="0" y1="4.9" x2="6.5" y2="4.9" />
        </g>
      )}
      {iconKey === "shield" && (
        <g {...common}>
          <path d="M0,-9.5 L9,-5.8 V1 c0,5.5 -3.8,9 -9,10.5 C-5.2,10 -9,6.5 -9,1 V-5.8 Z" />
          <rect x="-2.8" y="-0.8" width="5.6" height="4.6" rx="1" />
          <path d="M-1.7,-0.8 v-1.8 a1.7,1.7 0 0 1 3.4,0 v1.8" />
        </g>
      )}
    </g>
  );
}

interface WheelSector {
  id: string;
  lines: string[];
  iconKey: CompetencyNodeData["iconKey"];
  angleDeg: number;
  startDeg: number;
  endDeg: number;
  radius: number;
}

// LAYER 2: 3 Core Competencies inside clockwise wheel (r = 88..178)
const CORE_WHEEL_SECTORS: WheelSector[] = [
  {
    id: "software-product",
    lines: ["Software /", "Product", "Development"],
    iconKey: "code",
    angleDeg: 0,
    startDeg: -60,
    endDeg: 60,
    radius: 134,
  },
  {
    id: "ai-ml",
    lines: ["Artificial", "Intelligence (AI) &", "ML"],
    iconKey: "brain",
    angleDeg: 120,
    startDeg: 60,
    endDeg: 180,
    radius: 134,
  },
  {
    id: "data-engineering",
    lines: ["Data", "Engineering"],
    iconKey: "database",
    angleDeg: 240,
    startDeg: 180,
    endDeg: 300,
    radius: 134,
  },
];

// LAYER 4: 6 Other Competencies inside anti-clockwise wheel (r = 214..326)
const OUTER_WHEEL_SECTORS: WheelSector[] = [
  {
    id: "it-consulting",
    lines: ["IT Consulting", "Services"],
    iconKey: "briefcase",
    angleDeg: 30,
    startDeg: 0,
    endDeg: 60,
    radius: 270,
  },
  {
    id: "talent-acquisition",
    lines: ["Talent", "Acquisition &", "Placement"],
    iconKey: "users",
    angleDeg: 90,
    startDeg: 60,
    endDeg: 120,
    radius: 270,
  },
  {
    id: "corporate-learning",
    lines: ["Corporate", "Learning &", "Development"],
    iconKey: "graduation",
    angleDeg: 150,
    startDeg: 120,
    endDeg: 180,
    radius: 270,
  },
  {
    id: "it-infrastructure",
    lines: ["IT Infra", "Management"],
    iconKey: "server",
    angleDeg: 210,
    startDeg: 180,
    endDeg: 240,
    radius: 270,
  },
  {
    id: "cybersecurity",
    lines: ["Cybersecurity"],
    iconKey: "shield",
    angleDeg: 270,
    startDeg: 240,
    endDeg: 300,
    radius: 270,
  },
  {
    id: "cloud-devops",
    lines: ["Cloud &", "DevOps"],
    iconKey: "cloud",
    angleDeg: 330,
    startDeg: 300,
    endDeg: 360,
    radius: 270,
  },
];

export function KgsHeroEcosystemCanvas() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const coreWheelRef = useRef<SVGGElement | null>(null);
  const outerWheelRef = useRef<SVGGElement | null>(null);
  const coreLabelRefs = useRef<(SVGGElement | null)[]>([]);
  const outerLabelRefs = useRef<(SVGGElement | null)[]>([]);

  const [activeId, setActiveId] = useState<string | null>(null);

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

    let coreAngle = 0;
    let outerAngle = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!visible) return;

      // Layer 2: Core Competencies rotate slowly RIGHT (clockwise)
      coreAngle = (coreAngle + dt * 5.2) % 360;
      // Layer 4: Other Competencies rotate slowly ANTI-CLOCKWISE
      outerAngle = (outerAngle - dt * 3.6 + 360) % 360;

      if (coreWheelRef.current) {
        coreWheelRef.current.setAttribute(
          "transform",
          `rotate(${coreAngle.toFixed(3)}, ${CX}, ${CY})`
        );
      }
      CORE_WHEEL_SECTORS.forEach((sec, i) => {
        const g = coreLabelRefs.current[i];
        if (!g) return;
        const p = polar(CX, CY, sec.radius, sec.angleDeg);
        // Counter-rotate around local center so text stays upright while revolving around center
        g.setAttribute(
          "transform",
          `rotate(${(-coreAngle).toFixed(3)}, ${p.x.toFixed(2)}, ${p.y.toFixed(2)})`
        );
      });

      if (outerWheelRef.current) {
        outerWheelRef.current.setAttribute(
          "transform",
          `rotate(${outerAngle.toFixed(3)}, ${CX}, ${CY})`
        );
      }
      OUTER_WHEEL_SECTORS.forEach((sec, i) => {
        const g = outerLabelRefs.current[i];
        if (!g) return;
        const p = polar(CX, CY, sec.radius, sec.angleDeg);
        g.setAttribute(
          "transform",
          `rotate(${(-outerAngle).toFixed(3)}, ${p.x.toFixed(2)}, ${p.y.toFixed(2)})`
        );
      });
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  return (
    <div className="kgs-eco-stage kgs-eco-stage--wheel" ref={stageRef}>
      <svg
        viewBox="0 0 760 760"
        className="kgs-eco-svg"
        role="img"
        aria-label="5-Layer KGS 360 Degree Competency Ecosystem with counter-rotating Core and Other Competency wheels"
      >
        <defs>
          <filter id="kgs-cyan-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="6.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="kgs-core-glow" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="16" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <radialGradient id="kgs-ambient-back" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.28" />
            <stop offset="68%" stopColor="#072c6b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#04122d" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="kgs-outer-wheel-bg" cx="50%" cy="50%" r="50%">
            <stop offset="56%" stopColor="#083675" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#0d5bb5" stopOpacity="0.68" />
          </radialGradient>

          <radialGradient id="kgs-core-wheel-bg" cx="50%" cy="50%" r="50%">
            <stop offset="44%" stopColor="#0a4796" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#1479db" stopOpacity="0.80" />
          </radialGradient>

          <radialGradient id="kgs-orb-grad" cx="50%" cy="44%" r="56%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="54%" stopColor="#e6fbff" />
            <stop offset="82%" stopColor="#7ee7fa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </radialGradient>

          <radialGradient id="kgs-orb-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </radialGradient>

          {/* Curved Text Paths strictly inside Static Layer 3 & Static Layer 5 Heading Rings */}
          <path
            id="kgs-arc-other-heading"
            d={`M ${CX - 280},${CY - 196} A 342,342 0 0,1 ${CX + 280},${CY - 196}`}
          />
          <path
            id="kgs-arc-core-heading"
            d={`M ${CX - 156},${CY - 110} A 191,191 0 0,1 ${CX + 156},${CY - 110}`}
          />
        </defs>

        {/* Soft Ambient Atmospheric Aura */}
        <circle cx={CX} cy={CY} r="372" fill="url(#kgs-ambient-back)" />

        {/* ================================================================
            LAYER 5 (STATIC): Outer Heading Band ("OTHER COMPETENCIES")
            r = 326..364
        ================================================================ */}
        <g data-layer="5-other-heading-static">
          <path
            d={sectorPath(CX, CY, 326, 364, 0, 359.9)}
            fill="rgba(7, 45, 98, 0.72)"
          />
          <circle
            cx={CX}
            cy={CY}
            r="364"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="2.4"
            filter="url(#kgs-cyan-glow)"
          />
          <circle
            cx={CX}
            cy={CY}
            r="326"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <text
            fill="#eef8ff"
            fontSize="16"
            fontWeight="700"
            letterSpacing="4"
            style={{ pointerEvents: "none" }}
          >
            <textPath
              href="#kgs-arc-other-heading"
              startOffset="50%"
              textAnchor="middle"
            >
              OTHER COMPETENCIES
            </textPath>
          </text>
        </g>

        {/* ================================================================
            LAYER 4 (ROTATING ANTI-CLOCKWISE): Other Competencies Wheel
            r = 214..326
        ================================================================ */}
        <g data-layer="4-other-wheel-anticlockwise" ref={outerWheelRef}>
          <path
            d={sectorPath(CX, CY, 214, 326, 0, 359.9)}
            fill="url(#kgs-outer-wheel-bg)"
          />

          {OUTER_WHEEL_SECTORS.map((sec) => {
            const isSelected = activeId === sec.id;
            return (
              <path
                key={`outer-hit-${sec.id}`}
                d={sectorPath(CX, CY, 214, 326, sec.startDeg, sec.endDeg)}
                className={`kgs-eco-wedge${isSelected ? " is-selected" : ""}`}
                onMouseEnter={() => setActiveId(sec.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => setActiveId(activeId === sec.id ? null : sec.id)}
              />
            );
          })}

          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const pIn = polar(CX, CY, 214, deg);
            const pOut = polar(CX, CY, 326, deg);
            return (
              <line
                key={`outer-spoke-${deg}`}
                x1={pIn.x}
                y1={pIn.y}
                x2={pOut.x}
                y2={pOut.y}
                stroke="#67e8f9"
                strokeWidth="1.2"
                strokeOpacity="0.45"
                style={{ pointerEvents: "none" }}
              />
            );
          })}

          {OUTER_WHEEL_SECTORS.map((sec, idx) => {
            const p = polar(CX, CY, sec.radius, sec.angleDeg);
            return (
              <g
                key={`outer-lbl-${sec.id}`}
                ref={(el) => {
                  outerLabelRefs.current[idx] = el;
                }}
                style={{ pointerEvents: "none" }}
              >
                <SectorVectorIcon iconKey={sec.iconKey} x={p.x} y={p.y - 14} />
                <text
                  x={p.x}
                  y={p.y + 8}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11.5"
                  fontWeight="500"
                >
                  {sec.lines.map((line, i) => (
                    <tspan key={line} x={p.x} dy={i === 0 ? "0" : "13.5"}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
        </g>

        {/* ================================================================
            LAYER 3 (STATIC): Core Competencies Heading Band ("CORE COMPETENCIES")
            r = 178..214
        ================================================================ */}
        <g data-layer="3-core-heading-static">
          <path
            d={sectorPath(CX, CY, 178, 214, 0, 359.9)}
            fill="rgba(7, 54, 118, 0.86)"
          />
          <circle
            cx={CX}
            cy={CY}
            r="214"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.4"
            filter="url(#kgs-cyan-glow)"
          />
          <circle
            cx={CX}
            cy={CY}
            r="178"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="1.4"
            strokeOpacity="0.65"
          />
          <text
            fill="#67e8f9"
            fontSize="12.5"
            fontWeight="800"
            letterSpacing="2.4"
            style={{ pointerEvents: "none" }}
          >
            <textPath
              href="#kgs-arc-core-heading"
              startOffset="50%"
              textAnchor="middle"
            >
              CORE COMPETENCIES
            </textPath>
          </text>
        </g>

        {/* ================================================================
            LAYER 2 (ROTATING CLOCKWISE / RIGHT): Core Competencies Wheel
            r = 88..178
        ================================================================ */}
        <g data-layer="2-core-wheel-clockwise" ref={coreWheelRef}>
          <path
            d={sectorPath(CX, CY, 88, 178, 0, 359.9)}
            fill="url(#kgs-core-wheel-bg)"
          />

          {CORE_WHEEL_SECTORS.map((sec) => {
            const isSelected = activeId === sec.id;
            return (
              <path
                key={`core-hit-${sec.id}`}
                d={sectorPath(CX, CY, 88, 178, sec.startDeg, sec.endDeg)}
                className={`kgs-eco-wedge${isSelected ? " is-selected" : ""}`}
                onMouseEnter={() => setActiveId(sec.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => setActiveId(activeId === sec.id ? null : sec.id)}
              />
            );
          })}

          {[60, 180, 300].map((deg) => {
            const pIn = polar(CX, CY, 88, deg);
            const pOut = polar(CX, CY, 178, deg);
            return (
              <line
                key={`core-spoke-${deg}`}
                x1={pIn.x}
                y1={pIn.y}
                x2={pOut.x}
                y2={pOut.y}
                stroke="#7dd3fc"
                strokeWidth="1.2"
                strokeOpacity="0.45"
                style={{ pointerEvents: "none" }}
              />
            );
          })}

          {CORE_WHEEL_SECTORS.map((sec, idx) => {
            const p = polar(CX, CY, sec.radius, sec.angleDeg);
            return (
              <g
                key={`core-lbl-${sec.id}`}
                ref={(el) => {
                  coreLabelRefs.current[idx] = el;
                }}
                style={{ pointerEvents: "none" }}
              >
                <SectorVectorIcon iconKey={sec.iconKey} x={p.x} y={p.y - 14} />
                <text
                  x={p.x}
                  y={p.y + 7}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11.2"
                  fontWeight="600"
                >
                  {sec.lines.map((line, i) => (
                    <tspan key={line} x={p.x} dy={i === 0 ? "0" : "12.5"}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
        </g>

        {/* ================================================================
            LAYER 1 (STATIC CENTER): "360° Competency Ecosystem" Glowing Orb
            r = 0..84
        ================================================================ */}
        <g data-layer="1-center-orb-static">
          <circle cx={CX} cy={CY} r="118" fill="url(#kgs-orb-halo)" />
          <circle
            cx={CX}
            cy={CY}
            r="84"
            fill="url(#kgs-orb-grad)"
            stroke="#ffffff"
            strokeWidth="2.4"
            filter="url(#kgs-core-glow)"
          />
          <text
            x={CX}
            y={CY - 12}
            textAnchor="middle"
            fill="#061938"
            fontSize="31"
            fontWeight="800"
            letterSpacing="-1"
          >
            360°
          </text>
          <text
            x={CX}
            y={CY + 11}
            textAnchor="middle"
            fill="#082046"
            fontSize="13.5"
            fontWeight="700"
          >
            Competency
          </text>
          <text
            x={CX}
            y={CY + 28}
            textAnchor="middle"
            fill="#082046"
            fontSize="13.5"
            fontWeight="700"
          >
            Ecosystem
          </text>
        </g>
      </svg>
    </div>
  );
}
