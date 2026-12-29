"use client";

/**
 * @file Kaizentrix Way 10 Principles Section
 * @module src/components/about/KaizentrixWayPrinciples
 * @description Two-stage pinned GSAP ScrollTrigger floating editorial composition with interactive card details.
 */

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Handshake,
  Layers,
  Lightbulb,
  RefreshCw,
  Rocket,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

interface PrincipleItem {
  num: number;
  title: string;
  shortDesc: string;
  supporting: string;
  stage: 1 | 2;
  accent: string;
  backing: string;
  badgeBg: string;
  restRot: number;
  // Stage anchor inside desktop pinned stage (% of stage box)
  anchorX: number;
  anchorY: number;
  // Physical directional exit (stage 1) or entry origin (stage 2) in px/deg
  travel: { x: number; y: number; rotation: number };
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    num: 1,
    title: "Customer First, Always",
    shortDesc: "Begin every decision with the customer in mind.",
    supporting:
      "Start with the customer's needs. Check that every feature, process and commitment helps the people who use it.",
    stage: 1,
    accent: "#3959A4",
    backing: "rgba(21, 171, 214, 0.16)",
    badgeBg: "rgba(57, 89, 164, 0.12)",
    restRot: -3.2,
    anchorX: 15,
    anchorY: 32,
    travel: { x: -460, y: -320, rotation: -18 },
    Icon: Users,
  },
  {
    num: 2,
    title: "Stay Curious",
    shortDesc: "Ask questions before making assumptions.",
    supporting:
      "Understand why a problem exists before deciding how to solve it. Ask follow-up questions, test assumptions and learn from colleagues and customers.",
    stage: 1,
    accent: "#3959A4",
    backing: "rgba(197, 98, 158, 0.13)",
    badgeBg: "rgba(57, 89, 164, 0.11)",
    restRot: 1.9,
    anchorX: 38,
    anchorY: 16,
    travel: { x: -60, y: -380, rotation: 11 },
    Icon: Lightbulb,
  },
  {
    num: 3,
    title: "Take Initiative",
    shortDesc: "Notice problems and propose a next step.",
    supporting:
      "Raise issues early and take responsibility for moving work forward. Propose a practical next step instead of waiting for someone else to act.",
    stage: 1,
    accent: "#C88A04",
    backing: "rgba(238, 183, 29, 0.22)",
    badgeBg: "rgba(238, 183, 29, 0.22)",
    restRot: -2.1,
    anchorX: 64,
    anchorY: 17,
    travel: { x: 400, y: -320, rotation: 16 },
    Icon: Rocket,
  },
  {
    num: 4,
    title: "Seek Better Ways",
    shortDesc: "Review how the work gets done.",
    supporting:
      "Question established processes when there is room for improvement. Test small changes, strengthen the results and keep improving.",
    stage: 1,
    accent: "#1F8A9C",
    backing: "rgba(51, 172, 191, 0.18)",
    badgeBg: "rgba(51, 172, 191, 0.18)",
    restRot: 3.0,
    anchorX: 85,
    anchorY: 55,
    travel: { x: 470, y: 260, rotation: 18 },
    Icon: TrendingUp,
  },
  {
    num: 5,
    title: "Focus on Solutions",
    shortDesc: "Turn problems into action plans.",
    supporting:
      "Describe the problem clearly, discuss possible solutions and agree on the next action. Make sure the people involved can see a way forward.",
    stage: 1,
    accent: "#15ABD6",
    backing: "rgba(21, 171, 214, 0.17)",
    badgeBg: "rgba(21, 171, 214, 0.16)",
    restRot: -2.5,
    anchorX: 24,
    anchorY: 79,
    travel: { x: -450, y: 270, rotation: -16 },
    Icon: Target,
  },
  {
    num: 6,
    title: "Own the Outcome",
    shortDesc: "Take responsibility from start to finish.",
    supporting:
      "Stay involved from planning through delivery. Track commitments, communicate delays and help resolve issues rather than passing responsibility elsewhere.",
    stage: 2,
    accent: "#3959A4",
    backing: "rgba(57, 89, 164, 0.14)",
    badgeBg: "rgba(57, 89, 164, 0.12)",
    restRot: 2.6,
    anchorX: 16,
    anchorY: 28,
    travel: { x: -560, y: -360, rotation: -18 },
    Icon: Layers,
  },
  {
    num: 7,
    title: "Build Trust Through Transparency",
    shortDesc: "Share progress, risks and uncertainties.",
    supporting:
      "Keep communication open and honest. Share relevant updates, acknowledge challenges and make information accessible to the people who need it.",
    stage: 2,
    accent: "#15ABD6",
    backing: "rgba(21, 171, 214, 0.17)",
    badgeBg: "rgba(21, 171, 214, 0.16)",
    restRot: -2.1,
    anchorX: 61,
    anchorY: 16,
    travel: { x: 460, y: -380, rotation: 15 },
    Icon: Handshake,
  },
  {
    num: 8,
    title: "Strive for Excellence",
    shortDesc: "Check the details before delivery.",
    supporting:
      "Review work against agreed requirements before handing it over. Test what matters, invite feedback and continuously improve the result.",
    stage: 2,
    accent: "#C88A04",
    backing: "rgba(238, 183, 29, 0.22)",
    badgeBg: "rgba(238, 183, 29, 0.22)",
    restRot: 2.9,
    anchorX: 85,
    anchorY: 48,
    travel: { x: 580, y: -40, rotation: 17 },
    Icon: Star,
  },
  {
    num: 9,
    title: "Make Decisions with Data",
    shortDesc: "Use evidence wherever possible.",
    supporting:
      "Measure what matters and check what changes actually improve results. Use operational insight and relevant information to make informed decisions.",
    stage: 2,
    accent: "#1F8A9C",
    backing: "rgba(51, 172, 191, 0.18)",
    badgeBg: "rgba(51, 172, 191, 0.18)",
    restRot: -2.7,
    anchorX: 67,
    anchorY: 81,
    travel: { x: 460, y: 400, rotation: 15 },
    Icon: Database,
  },
  {
    num: 10,
    title: "Repeat What Works",
    shortDesc: "Document and share useful practices.",
    supporting:
      "Identify approaches that consistently deliver good results. Document them, share them with the team and reuse them where appropriate.",
    stage: 2,
    accent: "#C5629E",
    backing: "rgba(197, 98, 158, 0.16)",
    badgeBg: "rgba(197, 98, 158, 0.16)",
    restRot: 2.8,
    anchorX: 21,
    anchorY: 77,
    travel: { x: -540, y: 370, rotation: -17 },
    Icon: RefreshCw,
  },
];

export default function KaizentrixWayPrinciples() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const raysRef = useRef<HTMLDivElement | null>(null);
  const cardMotionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [selectedNum, setSelectedNum] = useState<number | null>(null);
  const [compactStage, setCompactStage] = useState<1 | 2>(1);

  const selectedPrinciple =
    selectedNum !== null
      ? PRINCIPLES.find((p) => p.num === selectedNum) ?? null
      : null;

  // Escape key closes expanded principle detail card cleanly
  useEffect(() => {
    if (selectedNum === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedNum(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedNum]);

  // Two-stage pinned GSAP scroll storytelling (desktop >= 1024px & motion allowed)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktopPinned: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.desktopPinned) return;

        const stage1Els = PRINCIPLES.filter((p) => p.stage === 1).map(
          (p) => cardMotionRefs.current[p.num - 1]
        );
        const stage2Els = PRINCIPLES.filter((p) => p.stage === 2).map(
          (p) => cardMotionRefs.current[p.num - 1]
        );

        // Ensure clean starting states before ScrollTrigger scrub attaches
        stage1Els.forEach((el) => {
          if (el) {
            gsap.set(el, {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              autoAlpha: 1,
            });
          }
        });

        PRINCIPLES.filter((p) => p.stage === 2).forEach((p) => {
          const el = cardMotionRefs.current[p.num - 1];
          if (el) {
            gsap.set(el, {
              x: p.travel.x,
              y: p.travel.y,
              rotation: p.travel.rotation,
              scale: 0.78,
              autoAlpha: 0,
            });
          }
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=230%",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        // Hold 0.0 -> 2.0 (First 20%): Stage 1 cards stay cleanly composed
        tl.to({}, { duration: 2.0 }, 0);

        // Phase A (2.0 -> 4.5, 25%): Stage 1 cards travel outward in distinct directions
        PRINCIPLES.filter((p) => p.stage === 1).forEach((p, idx) => {
          const el = cardMotionRefs.current[p.num - 1];
          if (!el) return;
          tl.fromTo(
            el,
            { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1 },
            {
              x: p.travel.x,
              y: p.travel.y,
              rotation: p.travel.rotation,
              scale: 0.82,
              autoAlpha: 0,
              duration: 2.1,
              ease: "power2.in",
              immediateRender: false,
            },
            2.0 + idx * 0.12
          );
        });

        // Phase B (4.2 -> 5.4): Central typography breathing transition & subtle accent shift
        if (headlineRef.current) {
          tl.to(
            headlineRef.current,
            {
              scale: 0.94,
              opacity: 0.74,
              duration: 0.55,
              ease: "power2.inOut",
            },
            4.2
          ).to(
            headlineRef.current,
            {
              scale: 1,
              opacity: 1,
              duration: 0.65,
              ease: "power2.out",
            },
            4.8
          );
        }

        if (raysRef.current) {
          tl.to(
            raysRef.current,
            {
              scale: 1.07,
              rotation: 3,
              duration: 0.6,
              ease: "power1.inOut",
            },
            4.3
          ).to(
            raysRef.current,
            {
              scale: 1,
              rotation: -1.5,
              duration: 0.7,
              ease: "power2.out",
            },
            4.95
          );
        }

        // Phase C (4.5 -> 9.0, overlapping transition): Stage 2 cards physically scroll/travel in from viewport perimeter
        PRINCIPLES.filter((p) => p.stage === 2).forEach((p, idx) => {
          const el = cardMotionRefs.current[p.num - 1];
          if (!el) return;
          tl.fromTo(
            el,
            {
              x: p.travel.x,
              y: p.travel.y,
              rotation: p.travel.rotation,
              scale: 0.78,
              autoAlpha: 0,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 3.1,
              ease: "power3.out",
              immediateRender: false,
            },
            4.55 + idx * 0.28
          );
        });

        // Hold settled Stage 2 briefly before releasing pin (9.0 -> 10.0)
        tl.to({}, { duration: 1.0 }, 9.0);

        // Keep refs referenced cleanly
        void stage2Els;
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  const compactCards = PRINCIPLES.filter((p) => p.stage === compactStage);

  const stepSelected = (dir: -1 | 1) => {
    if (selectedNum === null) return;
    const next = ((selectedNum - 1 + dir + 10) % 10) + 1;
    setSelectedNum(next);
  };

  return (
    <section
      id="principles"
      ref={sectionRef}
      aria-labelledby="kaizentrix-way-heading"
      className="relative overflow-hidden border-b border-[#DCD7CD] bg-[#FAF6EE] text-[#162038]"
    >
      {/* Warm Editorial Paper Texture + Subtle Ambient Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 22% 18%, rgba(57, 89, 164, 0.045), transparent 46%),
            radial-gradient(circle at 82% 80%, rgba(51, 172, 191, 0.045), transparent 44%),
            radial-gradient(rgba(22, 32, 56, 0.035) 1px, transparent 0)
          `,
          backgroundSize: "100% 100%, 100% 100%, 22px 22px",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1340px] flex-col px-4 py-12 sm:px-6 lg:min-h-[100dvh] lg:justify-between lg:px-8 lg:pt-20 lg:pb-6">
        {/* Top Editorial Header */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#3959A4]">
            THE KAIZENTRIX WAY
          </span>

          <h2
            id="kaizentrix-way-heading"
            className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#162038] sm:text-4xl lg:text-[2.65rem]"
          >
            <span className="relative inline-block">
              10 Principles
              <span
                aria-hidden="true"
                className="absolute inset-x-1 -bottom-0.5 h-2 rounded-full bg-[#3959A4]/12 -rotate-1"
              />
            </span>
          </h2>

          <p className="mt-2 max-w-[54ch] text-xs leading-relaxed text-[#4E5968] sm:text-sm">
            The beliefs and behaviours that guide how we build products, solve
            problems and work together at KGS.
          </p>
        </div>

        {/* =================================================================
            DESKTOP PINNED STAGE (>= 1024px): Two-Stage Floating Editorial Cards
            Notice hover dims sibling cards gently without fighting GSAP motion transforms
        ================================================================= */}
        <div className="hidden lg:block relative mx-auto my-auto h-[min(68vh,590px)] min-h-[500px] w-full max-w-[1220px] [&:has(.kw-card-btn:hover)_.kw-card-btn:not(:hover)]:opacity-65">
          {/* Central Visual Anchor Statement */}
          <div
            ref={headlineRef}
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[min(43%,490px)] -translate-x-1/2 -translate-y-1/2 select-none text-center"
          >
            <div ref={raysRef} className="relative px-6 py-4">
              {/* Expressive Left KGS Rays */}
              <svg
                aria-hidden="true"
                viewBox="0 0 42 54"
                className="absolute -left-5 bottom-4 h-12 w-10 text-[#3959A4]"
                fill="currentColor"
              >
                <rect
                  x="8"
                  y="4"
                  width="24"
                  height="6"
                  rx="3"
                  transform="rotate(-24 20 7)"
                />
                <rect
                  x="2"
                  y="23"
                  width="28"
                  height="6.5"
                  rx="3.2"
                  transform="rotate(-6 16 26)"
                />
                <rect
                  x="10"
                  y="40"
                  width="24"
                  height="6"
                  rx="3"
                  transform="rotate(24 22 43)"
                />
              </svg>

              {/* Expressive Right KGS Rays */}
              <svg
                aria-hidden="true"
                viewBox="0 0 42 54"
                className="absolute -right-5 top-3 h-12 w-10 text-[#15ABD6]"
                fill="currentColor"
              >
                <rect
                  x="8"
                  y="6"
                  width="24"
                  height="6"
                  rx="3"
                  transform="rotate(-28 20 9)"
                />
                <rect
                  x="10"
                  y="26"
                  width="28"
                  height="6.5"
                  rx="3.2"
                  transform="rotate(6 24 29)"
                />
              </svg>

              <p className="font-display text-[2.45rem] xl:text-[3.15rem] font-black italic uppercase leading-[0.95] tracking-[-0.03em] text-[#141E36]">
                BUILT ON
                <br />
                PRINCIPLES
                <br />
                THAT DELIVER
              </p>

              {/* Expressive Hand-Drawn Underline Brush */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 18"
                className="mx-auto mt-2.5 h-3.5 w-52 text-[#3959A4]/45"
                fill="none"
              >
                <path
                  d="M6 12C74 4 196 3 274 9"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* All 10 Floating Principle Cards (Stage 1 on canvas, Stage 2 starts off-screen & scrolls in) */}
          {PRINCIPLES.map((p, index) => {
            const Icon = p.Icon;
            const isSelected = selectedNum === p.num;

            return (
              <div
                key={p.num}
                style={{
                  left: `${p.anchorX}%`,
                  top: `${p.anchorY}%`,
                }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              >
                {/* GSAP motion target (exclusively owns GSAP x/y/rotation/scale/autoAlpha) */}
                <div
                  ref={(el) => {
                    cardMotionRefs.current[index] = el;
                  }}
                  className="will-change-transform"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedNum(isSelected ? null : p.num)}
                    aria-expanded={isSelected}
                    aria-label={`Principle ${String(p.num).padStart(2, "0")}: ${p.title}. ${p.shortDesc}`}
                    style={
                      {
                        "--rest-rot": `${p.restRot}deg`,
                      } as React.CSSProperties
                    }
                    className={`kw-card-btn group relative block w-[216px] xl:w-[238px] text-left cursor-pointer focus:outline-none transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:rotate(var(--rest-rot))] hover:[transform:rotate(0deg)_translateY(-6px)_scale(1.03)] active:scale-[0.98] ${
                      isSelected ? "[transform:rotate(0deg)_translateY(-6px)_scale(1.03)]" : ""
                    }`}
                  >
                    {/* Subtle Pastel Backing Offset Shape */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-2 -right-2.5 inset-x-1.5 top-2.5 rounded-[22px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      style={{ backgroundColor: p.backing }}
                    />

                    {/* Crisp Cream-White Floating Card Face */}
                    <span
                      className={`relative block rounded-[20px] border bg-white/95 p-4 xl:p-4.5 transition-shadow duration-300 ${
                        isSelected
                          ? "border-[#3959A4] ring-2 ring-[#3959A4]/25 shadow-[0_22px_44px_-14px_rgba(22,32,56,0.24)]"
                          : "border-[#162038]/[0.07] shadow-[0_14px_30px_-14px_rgba(22,32,56,0.16)] group-hover:border-[#3959A4]/40 group-hover:shadow-[0_22px_42px_-12px_rgba(22,32,56,0.22)]"
                      } group-focus-visible:ring-2 group-focus-visible:ring-[#3959A4]`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex h-6 min-w-[34px] items-center justify-center rounded-full px-2 font-mono text-[11px] font-extrabold text-[#162038]"
                          style={{ backgroundColor: p.badgeBg }}
                        >
                          {String(p.num).padStart(2, "0")}
                        </span>
                        <span
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6"
                          style={{ color: p.accent }}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.9} />
                        </span>
                      </span>

                      <span className="mt-2.5 block text-[14px] xl:text-[15px] font-extrabold leading-snug text-[#162038] group-hover:text-[#3959A4] transition-colors">
                        {p.title}
                      </span>

                      <span className="mt-1 block text-[11.5px] xl:text-[12px] leading-relaxed text-[#525B68]">
                        {p.shortDesc}
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* =================================================================
            TABLET & MOBILE / ACCESSIBLE ADAPTATION (< 1024px)
            Clean 2-chapter segmented view — zero scroll hijacking, zero overflow
        ================================================================= */}
        <div className="mt-8 space-y-6 lg:hidden">
          <div className="rounded-2xl border border-[#162038]/8 bg-white/70 px-5 py-6 text-center shadow-[0_12px_28px_-16px_rgba(22,32,56,0.12)]">
            <p className="font-display text-2xl sm:text-3xl font-black italic uppercase leading-tight tracking-tight text-[#141E36]">
              BUILT ON PRINCIPLES THAT DELIVER
            </p>
            <div className="mt-4 inline-flex items-center rounded-full border border-[#162038]/10 bg-[#FAF6EE] p-1">
              <button
                type="button"
                onClick={() => setCompactStage(1)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  compactStage === 1
                    ? "bg-[#3959A4] text-white shadow-sm"
                    : "text-[#525B68] hover:text-[#162038]"
                }`}
              >
                01–05 / 10
              </button>
              <button
                type="button"
                onClick={() => setCompactStage(2)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  compactStage === 2
                    ? "bg-[#3959A4] text-white shadow-sm"
                    : "text-[#525B68] hover:text-[#162038]"
                }`}
              >
                06–10 / 10
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {compactCards.map((p) => {
              const Icon = p.Icon;
              const isSelected = selectedNum === p.num;
              return (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => setSelectedNum(isSelected ? null : p.num)}
                  aria-expanded={isSelected}
                  className="relative text-left focus:outline-none group"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 -right-1.5 inset-x-1 top-1.5 rounded-[20px]"
                    style={{ backgroundColor: p.backing }}
                  />
                  <span
                    className={`relative block rounded-[18px] border bg-white p-4 transition-all ${
                      isSelected
                        ? "border-[#3959A4] ring-2 ring-[#3959A4]/20 shadow-md"
                        : "border-[#162038]/8 shadow-sm"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      <span
                        className="inline-flex h-6 min-w-[34px] items-center justify-center rounded-full px-2 font-mono text-[11px] font-extrabold text-[#162038]"
                        style={{ backgroundColor: p.badgeBg }}
                      >
                        {String(p.num).padStart(2, "0")}
                      </span>
                      <span style={{ color: p.accent }}>
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                    </span>
                    <span className="mt-2.5 block text-sm font-extrabold text-[#162038]">
                      {p.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#525B68]">
                      {p.shortDesc}
                    </span>
                    {isSelected && (
                      <span className="mt-3 block border-t border-[#162038]/10 pt-2.5 text-xs leading-relaxed text-[#334155]">
                        {p.supporting}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Subtle Footer Hint */}
        <p className="hidden lg:block text-center font-mono text-[11px] tracking-wider text-[#525B68]/80">
          SCROLL TO EXPLORE, CLICK ANY PRINCIPLE CARD FOR FULL CONTEXT
        </p>
      </div>

      {/* Desktop Expanded Principle Detail Panel (non-jumping fixed-inside-stage overlay) */}
      {selectedPrinciple && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kw-detail-title"
          className="hidden lg:flex fixed inset-0 z-50 items-center justify-center bg-[#162038]/28 backdrop-blur-[2px] p-4"
          onClick={() => setSelectedNum(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-[26px] border border-[#162038]/10 bg-[#FAF6EE] p-7 shadow-[0_32px_72px_-16px_rgba(22,32,56,0.34)]"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -right-2.5 inset-x-3 top-3 -z-10 rounded-[26px]"
              style={{ backgroundColor: selectedPrinciple.backing }}
            />

            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex h-8 min-w-[44px] items-center justify-center rounded-full px-3 font-mono text-xs font-extrabold text-[#162038]"
                  style={{ backgroundColor: selectedPrinciple.badgeBg }}
                >
                  {String(selectedPrinciple.num).padStart(2, "0")} / 10
                </span>
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm"
                  style={{ color: selectedPrinciple.accent }}
                >
                  <selectedPrinciple.Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedNum(null)}
                aria-label="Close principle details"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#525B68] hover:text-[#162038] shadow-sm transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="kw-detail-title"
              className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#162038]"
            >
              {selectedPrinciple.title}
            </h3>

            <p className="mt-1.5 text-sm font-semibold text-[#3959A4]">
              {selectedPrinciple.shortDesc}
            </p>

            <p className="mt-4 border-t border-[#162038]/10 pt-4 text-sm leading-relaxed text-[#4E5968]">
              {selectedPrinciple.supporting}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-[#162038]/10 pt-4">
              <button
                type="button"
                onClick={() => stepSelected(-1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#162038] shadow-sm hover:bg-[#3959A4] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => stepSelected(1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#162038] shadow-sm hover:bg-[#3959A4] hover:text-white transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
