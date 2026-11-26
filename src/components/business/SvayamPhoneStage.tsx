"use client";

import React, { useLayoutEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KGS_SVAYAM_DATA } from "./svayamBusinessData";
import { ensureGsapPlugins, smoothScrollTo } from "./SvayamControllers";

const KgsHeroEcosystemCanvas = dynamic(
  () => import("./KgsHeroEcosystemCanvas").then((m) => m.KgsHeroEcosystemCanvas),
  { ssr: false }
);

interface EdgeSpec {
  x: number;
  y: number;
  l: number;
  a: number;
  btn?: boolean;
  h?: number;
}

function buildPhoneEdges(cornerSegments = 6): EdgeSpec[] {
  const list: EdgeSpec[] = [
    { x: 0.5, y: 0, l: 0.66, a: 0 },
    { x: 1, y: 1.025, l: 1.71, a: 90 },
    { x: 0.5, y: 2.05, l: 0.66, a: 180 },
    { x: 0, y: 1.025, l: 1.71, a: 270 },
  ];
  const stepDeg = 90 / cornerSegments;
  const halfRad = ((stepDeg / 2) * Math.PI) / 180;
  const segLen = 0.344 * Math.sin(halfRad);
  const radOffset = 0.172 * Math.cos(halfRad);

  const corners = [
    { cx: 1 - 0.172, cy: 0.172, from: 0 },
    { cx: 1 - 0.172, cy: 1.878, from: 90 },
    { cx: 0.172, cy: 1.878, from: 180 },
    { cx: 0.172, cy: 0.172, from: 270 },
  ];

  for (const c of corners) {
    for (let i = 0; i < cornerSegments; i++) {
      const a = c.from + stepDeg * (i + 0.5);
      const rad = (a * Math.PI) / 180;
      list.push({
        x: c.cx + radOffset * Math.sin(rad),
        y: c.cy - radOffset * Math.cos(rad),
        l: 1.06 * segLen,
        a,
      });
    }
  }

  const btn = (posY: number, len: number, side: "l" | "r"): EdgeSpec => ({
    x: side === "l" ? -0.006 : 1.006,
    y: 2.05 * posY,
    l: 2.05 * len,
    a: side === "l" ? 270 : 90,
    btn: true,
    h: 0.42,
  });

  list.push(
    btn(0.205, 0.045, "l"),
    btn(0.29, 0.07, "l"),
    btn(0.375, 0.07, "l"),
    btn(0.33, 0.11, "r")
  );
  return list;
}

const PHONE_EDGES = buildPhoneEdges(6);
const DEG2RAD = Math.PI / 180;

const normVec = (v: [number, number, number]): [number, number, number] => {
  const len = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / len, v[1] / len, v[2] / len];
};

const LIGHT_KEY = normVec([-0.42, -0.66, 0.62]);
const LIGHT_HALF = normVec([LIGHT_KEY[0], LIGHT_KEY[1], LIGHT_KEY[2] + 1]);

// Timeline beat ranges matching Svayam AI 12.7 units
const SEGMENTS: Record<string, [number, number]> = {
  hero: [0, 0.1],
  toS1: [0.1, 0.9],
  s1: [0.9, 1.85],
  toS1b: [1.85, 2.15],
  s1b: [2.15, 3.25],
  toS2: [3.25, 3.65],
  s2: [3.65, 4.7],
  toS3: [4.7, 5.1],
  s3: [5.1, 6.3],
  toS4: [6.3, 6.7],
  s4: [6.7, 7.8],
  toS5: [7.8, 8.35],
  s5: [8.35, 9.65],
  toSys: [9.65, 10.25],
  sys: [10.25, 11.15],
  toRes: [11.15, 11.7],
  res: [11.7, 12.6],
  end: [12.6, 12.7],
};

const SEGMENT_KEYS = Object.keys(SEGMENTS);
const midOf = (k: string) => (SEGMENTS[k][0] + SEGMENTS[k][1]) / 2;

const MARK_UNITS = {
  light: midOf("toS1"),
  dark: midOf("toS5"),
  how: SEGMENTS.s1[0] + 0.12,
};

const STEP_BANDS: [number, number, number][] = [
  [1, midOf("toS1"), midOf("toS2")],
  [2, midOf("toS2"), midOf("toS3")],
  [3, midOf("toS3"), midOf("toS4")],
  [4, midOf("toS4"), midOf("toS5")],
  [5, midOf("toS5"), midOf("toSys")],
];

const REDUCED_STOPS = [
  { at: 0, until: midOf("toS1") },
  { at: SEGMENTS.s1[1] - 0.02, until: midOf("toS1b") },
  { at: SEGMENTS.s1b[1] - 0.02, until: midOf("toS2") },
  { at: SEGMENTS.s2[1] - 0.02, until: midOf("toS3") },
  { at: SEGMENTS.s3[1] - 0.02, until: midOf("toS4") },
  { at: SEGMENTS.s4[1] - 0.02, until: midOf("toS5") },
  { at: SEGMENTS.s5[1] - 0.02, until: midOf("toSys") },
  { at: SEGMENTS.sys[1] - 0.02, until: midOf("toRes") },
  { at: 12.7, until: Infinity },
];

const WHITE_GLOW = "rgba(255, 255, 255, 0.95)";
const GLOW_COLORS: Record<string, string> = {
  hero: "rgba(255, 255, 255, 0.07)",
  s1: WHITE_GLOW,
  s1b: WHITE_GLOW,
  s2: WHITE_GLOW,
  s3: WHITE_GLOW,
  s4: WHITE_GLOW,
  s5: "rgba(255, 255, 255, 0.06)",
  res: "rgba(114, 192, 44, 0.22)",
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
let introPlayedOnce = false;

function renderStrongCopy(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? <strong key={i}>{part}</strong> : part
  );
}

// Micro SVG Icons inside Phone UIs
const IconSignal = () => (
  <svg className="sb__signal" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
    <rect x="0" y="8" width="3" height="4" rx="0.8" />
    <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
    <rect x="10" y="3" width="3" height="9" rx="0.8" />
    <rect x="15" y="0" width="3" height="12" rx="0.8" />
  </svg>
);

const IconWifi = () => (
  <svg className="sb__wifi" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true">
    <path d="M8 2.3c2.3 0 4.4.9 6 2.4l1.1-1.2A10.2 10.2 0 0 0 8 .6C5.3.6 2.8 1.6.9 3.5L2 4.7a8.6 8.6 0 0 1 6-2.4Z" />
    <path d="M8 5.6c1.4 0 2.6.5 3.6 1.4l1.1-1.2A7 7 0 0 0 8 3.9c-1.8 0-3.5.7-4.7 1.9L4.4 7A5.3 5.3 0 0 1 8 5.6Z" />
    <path d="M8 8.8c.6 0 1.1.2 1.5.6L8 11.1 6.5 9.4c.4-.4.9-.6 1.5-.6Z" />
  </svg>
);

const IconBattery = () => (
  <svg className="sb__battery" viewBox="0 0 27 13" fill="none" aria-hidden="true">
    <rect x="0.5" y="0.5" width="23" height="12" rx="3.6" stroke="currentColor" opacity="0.4" />
    <rect x="2.2" y="2.2" width="19.6" height="8.6" rx="2.2" fill="currentColor" />
    <path d="M25 4.4v4.2a2.2 2.2 0 0 0 0-4.2Z" fill="currentColor" opacity="0.45" />
  </svg>
);

const StatusBar = ({ time = "9:41", tone = "dark" }: { time?: string; tone?: "dark" | "light" }) => (
  <div className={`sb sb--${tone}`}>
    <span className="sb__time">{time}</span>
    <span className="sb__icons">
      <IconSignal />
      <IconWifi />
      <IconBattery />
    </span>
  </div>
);

const Monogram = ({ ring = false }: { ring?: boolean }) => (
  <span className={ring ? "mono mono--ring" : "mono"} aria-hidden="true">
    <span>K</span>
  </span>
);

const StarRow = () => (
  <span className="site__stars">
    {[0, 1, 2, 3, 4].map((k) => (
      <svg key={k} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="m12 2.8 2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17l-5.7 3.1 1.2-6.3L2.9 9.4l6.3-.8L12 2.8Z" />
      </svg>
    ))}
  </span>
);

const ChevRight = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 5 7 7-7 7" />
  </svg>
);

const ChevLeft = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m15 5-7 7 7 7" />
  </svg>
);

const SparkleSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5c.5 4.6 2.3 7.6 7.5 9.5-5.2 1.9-7 4.9-7.5 9.5-.5-4.6-2.3-7.6-7.5-9.5 5.2-1.9 7-4.9 7.5-9.5Z" />
  </svg>
);

const PhoneSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.6 3.5h2.6l1.4 4.1-2 1.4a12 12 0 0 0 6.4 6.4l1.4-2 4.1 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
  </svg>
);

const WhatsAppSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.4 20.6l1.3-4.6a8.6 8.6 0 1 1 3.4 3.3l-4.7 1.3z" />
    <path d="M9 8.3c-.3 2.9 3.1 6.5 6.3 6.7l1.2-1.3-2.1-1.2-.9.8c-.9-.4-2-1.5-2.5-2.5l.8-.9-1.2-2.1L9 8.3z" fill="currentColor" stroke="none" />
  </svg>
);

const StillStage = ({ tall = false, ad = false }: { tall?: boolean; ad?: boolean }) => (
  <div className={["still", tall && "still--tall", ad && "still--ad"].filter(Boolean).join(" ")} aria-hidden="true">
    <svg className="still__svg" viewBox="0 0 320 220" fill="none">
      <defs>
        <radialGradient id={ad ? "kgsStillAd" : "kgsStillMain"} cx="68%" cy="42%" r="62%">
          <stop offset="0%" stopColor={ad ? "#72c02c" : "#38bdf8"} stopOpacity="0.45" />
          <stop offset="55%" stopColor="#0071e3" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#050b16" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="220" fill={`url(#${ad ? "kgsStillAd" : "kgsStillMain"})`} />
      <ellipse cx="216" cy="108" rx="92" ry="44" stroke="rgba(125,211,252,0.28)" strokeWidth="1" transform="rotate(-12 216 108)" />
      <ellipse cx="216" cy="108" rx="64" ry="28" stroke="rgba(114,192,44,0.34)" strokeWidth="1" strokeDasharray="3 5" transform="rotate(14 216 108)" />
      <circle cx="216" cy="108" r="14" fill="rgba(56,189,248,0.22)" stroke="rgba(224,242,254,0.6)" strokeWidth="1.2" />
      <circle cx="136" cy="96" r="4" fill="#38bdf8" />
      <circle cx="272" cy="72" r="3.5" fill="#72c02c" />
      <circle cx="268" cy="144" r="3.5" fill="#818cf8" />
    </svg>
  </div>
);

export function SvayamPhoneStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { hero, steps, system, result, demo, stepNames } = KGS_SVAYAM_DATA;

  const jumpToStep = (stepIndex: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const total = sec.offsetHeight - window.innerHeight;
    if (total <= 0) return;
    const targetUnits = [
      midOf("s1"),
      midOf("s2"),
      midOf("s3"),
      midOf("s4"),
      midOf("s5"),
    ][stepIndex];
    const targetY = sec.offsetTop + (targetUnits / 12.7) * total;
    smoothScrollTo(targetY, { duration: 1.4 });
  };

  useLayoutEffect(() => {
    ensureGsapPlugins();
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    const desktopQuery = "(min-width: 900px) and (min-aspect-ratio: 1/1)";

    mm.add(
      {
        wide: desktopQuery,
        narrow: `not all and ${desktopQuery}`,
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { wide = false, reduce = false } = ctx.conditions ?? {};

        const qAll = <T extends HTMLElement = HTMLElement>(sel: string) =>
          Array.from(root.querySelectorAll<T>(sel));

        const stage = root.querySelector<HTMLElement>(".story__stage");
        const device = root.querySelector<HTMLElement>(".story__device");
        const heroEl = root.querySelector<HTMLElement>(".story__hero");
        const heroEcoEl = root.querySelector<HTMLElement>(".hero-eco-wrap");
        const mover = root.querySelector<HTMLElement>(".ph-mover");
        const phone = root.querySelector<HTMLElement>(".ph");
        const face = root.querySelector<HTMLElement>(".ph__face");

        if (!stage || !device || !heroEl || !mover || !phone || !face) return;

        // 3D Phone Pose & Real-Time Facet Lighting Renderer
        const pose = { x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0 };
        const intro = { y: 0, dist: 0 };
        const edges = Array.from(phone.querySelectorAll<HTMLElement>(".ph__edge"));
        const edgeNormals = PHONE_EDGES.map((e) => [
          Math.sin(e.a * DEG2RAD),
          -Math.cos(e.a * DEG2RAD),
          0,
        ]);
        let lastPoseKey = "";

        const renderPhone = () => {
          const curY = pose.y + intro.y * intro.dist;
          const key = `${pose.x.toFixed(1)}|${curY.toFixed(1)}|${pose.s.toFixed(4)}|${pose.rx.toFixed(2)}|${pose.ry.toFixed(2)}|${pose.rz.toFixed(2)}`;
          if (key === lastPoseKey) return;
          lastPoseKey = key;

          mover.style.transform = `translate3d(${pose.x.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${pose.s.toFixed(4)})`;
          phone.style.transform = `rotateZ(${pose.rz.toFixed(3)}deg) rotateY(${pose.ry.toFixed(3)}deg) rotateX(${pose.rx.toFixed(3)}deg)`;

          const cx = Math.cos(pose.rx * DEG2RAD),
            sx = Math.sin(pose.rx * DEG2RAD);
          const cy = Math.cos(pose.ry * DEG2RAD),
            sy = Math.sin(pose.ry * DEG2RAD);
          const cz = Math.cos(pose.rz * DEG2RAD),
            sz = Math.sin(pose.rz * DEG2RAD);

          for (let i = 0; i < edges.length && i < edgeNormals.length; i++) {
            let [nx, ny, nz] = edgeNormals[i];
            [ny, nz] = [ny * cx - nz * sx, ny * sx + nz * cx];
            [nx, nz] = [nx * cy + nz * sy, -nx * sy + nz * cy];
            [nx, ny] = [nx * cz - ny * sz, nx * sz + ny * cz];
            if (nz < -0.02) continue;
            const lum = Math.min(
              1,
              0.12 +
                0.52 *
                  Math.max(
                    0,
                    nx * LIGHT_KEY[0] + ny * LIGHT_KEY[1] + nz * LIGHT_KEY[2]
                  ) +
                0.8 *
                  Math.pow(
                    Math.max(
                      0,
                      nx * LIGHT_HALF[0] +
                        ny * LIGHT_HALF[1] +
                        nz * LIGHT_HALF[2]
                    ),
                    26
                  )
            );
            edges[i].style.setProperty("--lum", lum.toFixed(3));
          }

          face.style.setProperty(
            "--sheen",
            `${(132 + 2.4 * pose.ry - 1.4 * pose.rx).toFixed(1)}deg`
          );
          face.style.setProperty(
            "--glare",
            `${(52 - 2.2 * pose.ry + 0.8 * pose.rx).toFixed(1)}%`
          );
        };

        const finePointer = window.matchMedia("(pointer: fine)").matches;
        const scrEl = (name: string) =>
          root.querySelector<HTMLElement>(`.scr-wrap[data-s="${name}"]`)!;
        const popEl = (name: string) =>
          root.querySelector<HTMLElement>(`.pop[data-pop="${name}"]`)!;
        const beatChildren = (id: string) => qAll(`.beat[data-beat="${id}"] > *`);
        const sysChildren = qAll(".story__sys > *");
        const progressEl = root.querySelector<HTMLElement>(".story__progress")!;
        const bars = qAll(".sp b");
        const capC = root.querySelector<HTMLElement>(".cap--c")!;
        const capY = root.querySelector<HTMLElement>(".cap--y")!;
        const glowEl = root.querySelector<HTMLElement>(".ph-glow")!;
        const siriEl = root.querySelector<HTMLElement>(".ph__siri")!;
        const flowEl = root.querySelector<HTMLElement>(".story__flow")!;
        const fadeEl = root.querySelector<HTMLElement>(".story__fade")!;
        const frameParts = [
          ...qAll(".ph__edge"),
          root.querySelector<HTMLElement>(".ph__frame")!,
          root.querySelector<HTMLElement>(".ph__island")!,
          root.querySelector<HTMLElement>(".ph__glare")!,
          root.querySelector<HTMLElement>(".ph-shadow")!,
          glowEl,
        ];

        root.classList.toggle("is-reduced", reduce);

        const calcCenterCoords = () => {
          const sw = stage.clientWidth;
          const sh = stage.clientHeight;
          const dx = device.offsetLeft + device.offsetWidth / 2;
          const dy = device.offsetTop + device.offsetHeight / 2;
          const dh = device.offsetHeight;
          const hBot = heroEl.offsetTop + heroEl.offsetHeight;
          const scaleHero = wide ? 1.1 : 1;
          return {
            heroX: sw / 2 - dx,
            heroY:
              Math.min(
                hBot + (wide ? 0.04 * sh : 18),
                sh - dh * scaleHero * (wide ? 0.3 : 0.22)
              ) +
              (dh * scaleHero) / 2 -
              dy,
            centerX: sw / 2 - dx,
            centerY: (wide ? 0.6 : 0.575) * sh - dy,
          };
        };

        const amp = wide ? 1 : 0.6;
        type PoseCfg = {
          x?: number | (() => number);
          y?: number | (() => number);
          s?: number;
          rx: number;
          ry: number;
          rz?: number;
        };

        const POSES: Record<string, PoseCfg> = {
          hero: {
            x: () => calcCenterCoords().heroX,
            y: () => calcCenterCoords().heroY,
            s: wide ? 1.1 : 1,
            rx: 13,
            ry: 0,
          },
          s1: { rx: 4 * amp, ry: -14 * amp },
          s1d: { rx: 3 * amp, ry: -8 * amp },
          s1b: { rx: 3 * amp, ry: 12 * amp },
          s1bd: { rx: 2 * amp, ry: 7 * amp },
          s2: { rx: 3 * amp, ry: -11 * amp },
          s2d: { rx: 2 * amp, ry: -6 * amp },
          s3: { rx: 2 * amp, ry: 12 * amp },
          s3e: { rx: 4 * amp, ry: 24 * amp },
          s3d: { rx: 2 * amp, ry: 9 * amp },
          s4: { rx: 3 * amp, ry: -10 * amp },
          s4d: { rx: 2 * amp, ry: -5 * amp },
          s5: { rx: 1 * amp, ry: 0 },
          s5d: { rx: 1 * amp, ry: -5 * amp },
          sys: {
            x: () => calcCenterCoords().centerX,
            y: () => calcCenterCoords().centerY,
            rx: 0,
            ry: 0,
          },
          sysd: {
            x: () => calcCenterCoords().centerX,
            y: () => calcCenterCoords().centerY,
            rx: wide ? 2 : 0,
            ry: wide ? -7 : 0,
          },
          res: { rx: 3 * amp, ry: -11 * amp },
          resd: { rx: 2 * amp, ry: -6 * amp },
        };

        const normPose = (p: PoseCfg) => ({
          x: p.x ?? 0,
          y: p.y ?? 0,
          s: p.s ?? 1,
          rx: p.rx,
          ry: p.ry,
          rz: p.rz ?? 0,
        });

        const resolvePose = (p: PoseCfg) => {
          const n = normPose(p);
          return {
            x: typeof n.x === "function" ? n.x() : n.x,
            y: typeof n.y === "function" ? n.y() : n.y,
            s: n.s,
            rx: n.rx,
            ry: n.ry,
            rz: n.rz,
          };
        };

        // Reset Initial State
        gsap.set(heroEl, { autoAlpha: 1, y: 0 });
        if (heroEcoEl) gsap.set(heroEcoEl, { autoAlpha: 1, scale: 1 });
        gsap.set(
          [...qAll(".beat > *"), ...sysChildren, progressEl, capC, capY, siriEl, flowEl],
          { autoAlpha: 0 }
        );
        gsap.set(bars, { scaleX: 0 });
        gsap.set(qAll(".scr-wrap"), { autoAlpha: 0 });
        gsap.set(scrEl("site"), { autoAlpha: 1 });
        gsap.set(qAll(".pop"), { autoAlpha: 0, "--pz": 0 });
        gsap.set(qAll(".tap"), { autoAlpha: 0, scale: 0.4 });
        gsap.set(glowEl, { "--glow": GLOW_COLORS.hero });
        gsap.set(frameParts, { autoAlpha: 1 });

        const siteScroll = root.querySelector<HTMLElement>(".site__scroll")!;
        const siteOffer = root.querySelector<HTMLElement>(".site__offer")!;
        const siteBook = root.querySelector<HTMLElement>(".site__book")!;
        gsap.set(siteScroll, { "--sy": 0 });
        gsap.set(siteOffer, { "--oh": 0 });

        const admPages = root.querySelector<HTMLElement>(".adm__pages")!;
        const admTyped = root.querySelector<HTMLElement>(".adm__typed")!;
        const admToggle = root.querySelector<HTMLElement>(".toggle")!;
        const admPublished = root.querySelector<HTMLElement>(".adm__published")!;
        gsap.set(admPages, { "--nav": 0 });
        gsap.set(admToggle, { "--on": 0 });
        gsap.set(admPublished, { autoAlpha: 0 });
        admTyped.textContent = "";

        const searchQ = root.querySelector<HTMLElement>(".scr--search .g__q")!;
        const searchYou = root.querySelector<HTMLElement>(".g__res--you")!;
        const ghost = (r: string) =>
          root.querySelector<HTMLElement>(
            `.scr--search .g__res--ghost[data-r="${r}"]`
          )!;
        const months = qAll(".g__month b");
        const searchItems = [ghost("a"), ghost("b"), ghost("c"), ghost("d"), searchYou];
        searchQ.textContent = "";
        gsap.set(searchItems, { autoAlpha: 0, "--rise": 1 });
        [0, 1, 2, 4].forEach((slot, idx) =>
          gsap.set(searchItems[idx], { "--slot": slot })
        );
        gsap.set(searchYou, { "--slot": 3, "--lift": 0, "--hl": 0 });
        gsap.set(months, { autoAlpha: 0 });

        const igClip = root.querySelector<HTMLElement>(".ig__clip")!;
        const igRaw = root.querySelector<HTMLElement>(".ig__raw")!;
        const igRawBar = root.querySelector<HTMLElement>(".ig__raw-bar i")!;
        const igEdit = root.querySelector<HTMLElement>(".ig__shot--edit")!;
        const igCaption = root.querySelector<HTMLElement>(".ig__caption")!;
        const igLogo = root.querySelector<HTMLElement>(".ig__logo")!;
        const igMusic = root.querySelector<HTMLElement>(".ig__music")!;
        const igChrome = [
          root.querySelector<HTMLElement>(".ig__top")!,
          root.querySelector<HTMLElement>(".ig__below")!,
          root.querySelector<HTMLElement>(".ig__sound")!,
          root.querySelector<HTMLElement>(".ig__vbar")!,
        ];
        const igSpon = root.querySelector<HTMLElement>(".ig__spon")!;
        const igVbar = root.querySelector<HTMLElement>(".ig__vbar")!;
        const igHeartOn = root.querySelector<HTMLElement>(".ig__heart-on")!;
        gsap.set(igClip, { "--ct": 0, "--cb": 0 });
        gsap.set(igSpon, { "--hl": 0 });
        gsap.set(igVbar, { "--vp": 0 });
        gsap.set([igEdit, igLogo, igMusic, ...igChrome, igHeartOn], { autoAlpha: 0 });
        gsap.set(igCaption, { autoAlpha: 0, "--rise": 1 });
        gsap.set(igRaw, { autoAlpha: 1 });
        gsap.set(igRawBar, { scaleX: 0.12 });

        const adsQ = root.querySelector<HTMLElement>(".scr--ads .g__q")!;
        const adsCard = root.querySelector<HTMLElement>(".g__sp")!;
        const adsOrganic = qAll(".g__organic .g__res");
        adsQ.textContent = "";
        gsap.set(adsCard, { autoAlpha: 0, "--drop": 1 });
        gsap.set(adsOrganic, { autoAlpha: 0 });

        const msgSlot = (n: string) =>
          root.querySelector<HTMLElement>(`.wa__body [data-m="${n}"]`)!;
        const m1 = msgSlot("1"),
          m2 = msgSlot("2"),
          m3 = msgSlot("3"),
          m4 = msgSlot("4");
        const m2Typing = m2.querySelector<HTMLElement>(".wa__typing")!;
        const m2Bubble = m2.querySelector<HTMLElement>(".wa__m")!;
        const m4Typing = m4.querySelector<HTMLElement>(".wa__typing")!;
        const m4Bubble = m4.querySelector<HTMLElement>(".wa__m")!;
        gsap.set([m1, m2Bubble, m3, m4Bubble], { autoAlpha: 0, "--rise": 1 });
        gsap.set([m2Typing, m4Typing], { autoAlpha: 0 });

        const lockSlots = qAll(".lk__slot");
        gsap.set(lockSlots, { autoAlpha: 0, "--rise": 1, "--slot": 0 });

        // 5-screen Horizontal Fan-Out Renderer
        const fanScreens = ["site", "search", "ad", "ads", "chat"].map(scrEl);
        const fanLabels = fanScreens.map(
          (s) => s.querySelector<HTMLElement>(".scr__label")!
        );
        const fanState = { p: 0, o: wide ? 2 : 0 };
        const fanEase = gsap.parseEase("power2.inOut");
        let lastFanKey = "";

        const renderFan = () => {
          const key = `${fanState.p.toFixed(4)}|${fanState.o.toFixed(4)}`;
          if (key === lastFanKey) return;
          lastFanKey = key;

          for (let i = 0; i < fanScreens.length; i++) {
            const el = fanScreens[i];
            if (fanState.p <= 1e-4) {
              el.style.transform = "";
              fanLabels[i].style.opacity = "0";
              continue;
            }
            const off = i - fanState.o;
            const dist = Math.abs(off);
            const sign = Math.sign(off);
            const stagger = wide ? 0.07 * Math.abs(i - 2) : 0;
            const prog = fanEase(
              clamp01((fanState.p - stagger) / (1 - 0.14 * (wide ? 1 : 0)))
            );

            let tx: number, tz: number, rotY: number, sc: number;
            if (wide) {
              tx = 16.6 * off;
              tz = -(7.5 * Math.pow(dist, 1.25));
              rotY = -(15 * off);
              sc = 0.6;
            } else {
              tx = sign * (12.5 * Math.min(dist, 1) + 4.5 * Math.max(0, dist - 1));
              tz = -(11 * Math.min(dist, 2));
              rotY = -(52 * Math.max(-1, Math.min(1, off)));
              sc = 0.5;
            }

            el.style.transform = `translate3d(${(tx * prog).toFixed(3)}em, 0, ${(tz * prog).toFixed(3)}em) rotateY(${(rotY * prog).toFixed(2)}deg) scale(${(1 + (sc - 1) * prog).toFixed(4)})`;
            const lblOp =
              clamp01((fanState.p - 0.72) / 0.28) *
              (wide ? 1 : clamp01(1 - 1.6 * dist));
            fanLabels[i].style.opacity = lblOp.toFixed(3);
          }
        };

        // Master Scrubbed GSAP Timeline (12.7 units)
        const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });

        const tweenPose = (
          from: PoseCfg,
          to: PoseCfg,
          at: number,
          end: number,
          ease = "power2.inOut"
        ) =>
          tl.fromTo(
            pose,
            normPose(from),
            { ...normPose(to), duration: end - at, ease, immediateRender: false },
            at
          );

        const tweenAlpha = (
          target: gsap.TweenTarget,
          from: number,
          to: number,
          at: number,
          dur = 0.12,
          ease = "power1.inOut"
        ) =>
          tl.fromTo(
            target,
            { autoAlpha: from },
            { autoAlpha: to, duration: dur, ease, immediateRender: false },
            at
          );

        const beatIn = (targets: gsap.TweenTarget, at: number, dur = 0.26) =>
          tl.fromTo(
            targets,
            { autoAlpha: 0, y: 30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: dur,
              ease: "power2.out",
              stagger: 0.035,
              immediateRender: false,
            },
            at
          );

        const beatOut = (targets: gsap.TweenTarget, at: number, dur = 0.18) =>
          tl.fromTo(
            targets,
            { autoAlpha: 1, y: 0 },
            {
              autoAlpha: 0,
              y: -24,
              duration: dur,
              ease: "power2.in",
              stagger: 0.02,
              immediateRender: false,
            },
            at
          );

        const tweenVar = (
          target: gsap.TweenTarget,
          prop: string,
          from: string | number,
          to: string | number,
          at: number,
          end: number,
          ease = "power2.inOut"
        ) =>
          tl.fromTo(
            target,
            { [prop]: from },
            { [prop]: to, duration: end - at, ease, immediateRender: false },
            at
          );

        const swapScreen = (fromName: string, toName: string, at: number, dur = 0.14) => {
          tweenAlpha(scrEl(fromName), 1, 0, at, dur);
          tweenAlpha(scrEl(toName), 0, 1, at, dur);
        };

        const popIn = (name: string, at: number, dur = 0.14) =>
          tl.fromTo(
            popEl(name),
            { autoAlpha: 0, "--pz": 0 },
            { autoAlpha: 1, "--pz": 1, duration: dur, ease: "power3.out", immediateRender: false },
            at
          );

        const popOut = (name: string, at: number, dur = 0.1) =>
          tl.fromTo(
            popEl(name),
            { autoAlpha: 1, "--pz": 1 },
            { autoAlpha: 0, "--pz": 1.6, duration: dur, ease: "power2.in", immediateRender: false },
            at
          );

        const flashLayerPop = (name: string, at: number) => {
          tl.fromTo(
            popEl(name),
            { autoAlpha: 0, "--pz": 2.8 },
            { autoAlpha: 1, "--pz": 1, duration: 0.09, ease: "power2.out", immediateRender: false },
            at
          );
          tl.fromTo(
            popEl(name),
            { autoAlpha: 1, "--pz": 1 },
            { autoAlpha: 0, "--pz": 0, duration: 0.05, ease: "power2.in", immediateRender: false },
            at + 0.09
          );
        };

        const tapRipple = (name: string, at: number) => {
          const el = root.querySelector<HTMLElement>(`.tap[data-tap="${name}"]`);
          if (!el) return;
          tl.fromTo(
            el,
            { autoAlpha: 0, scale: 0.4 },
            { autoAlpha: 1, scale: 1, duration: 0.025, ease: "power2.out", immediateRender: false },
            at
          );
          tl.fromTo(
            el,
            { autoAlpha: 1, scale: 1 },
            { autoAlpha: 0, scale: 1.8, duration: 0.07, ease: "power1.out", immediateRender: false },
            at + 0.025
          );
        };

        const typeChars = (
          el: HTMLElement,
          text: string,
          at: number,
          end: number,
          reverse = false
        ) => {
          const state = { n: reverse ? text.length : 0 };
          tl.fromTo(
            state,
            { n: reverse ? text.length : 0 },
            {
              n: reverse ? 0 : text.length,
              duration: end - at,
              ease: "none",
              immediateRender: false,
              onUpdate: () => {
                el.textContent = text.slice(0, Math.round(state.n));
              },
            },
            at
          );
        };

        const tweenGlow = (from: string, to: string, at: number, end: number) =>
          tweenVar(glowEl, "--glow", GLOW_COLORS[from], GLOW_COLORS[to], at, end, "power1.inOut");

        const fillBar = (idx: number, at: number, end: number) =>
          tl.fromTo(
            bars[idx],
            { scaleX: 0 },
            { scaleX: 1, duration: end - at, ease: "none", immediateRender: false },
            at
          );

        const liftRank = (el: HTMLElement, at: number, end: number) => {
          const mid = at + (end - at) * 0.4;
          tweenVar(el, "--lift", 0, 1, at, mid, "power2.out");
          tweenVar(el, "--lift", 1, 0, mid, end, "power2.inOut");
        };

        const riseMessage = (el: HTMLElement, at: number) =>
          tl.fromTo(
            el,
            { autoAlpha: 0, "--rise": 1 },
            { autoAlpha: 1, "--rise": 0, duration: 0.06, ease: "power2.out", immediateRender: false },
            at
          );

        // === HERO -> STEP 1a ===
        tl.fromTo(
          heroEl,
          { autoAlpha: 1, y: 0 },
          { autoAlpha: 0, y: -70, duration: 0.36, ease: "power1.in", immediateRender: false },
          0.12
        );
        if (heroEcoEl) {
          tl.fromTo(
            heroEcoEl,
            { autoAlpha: 1, scale: 1 },
            { autoAlpha: 0, scale: 1.06, duration: 0.42, ease: "power1.inOut", immediateRender: false },
            0.12
          );
        }
        tweenPose(POSES.hero, POSES.s1, 0.12, SEGMENTS.toS1[1]);
        tweenGlow("hero", "s1", 0.3, 0.8);
        beatIn(beatChildren("s1"), 0.46);
        tweenAlpha(progressEl, 0, 1, 0.62, 0.2);
        tweenAlpha(capC, 0, 1, 0.72, 0.14);
        fillBar(0, SEGMENTS.s1[0], SEGMENTS.s1b[1]);

        tweenPose(POSES.s1, POSES.s1d, SEGMENTS.s1[0], SEGMENTS.s1[1], "none");
        tweenVar(siteScroll, "--sy", 0, 15, 0.98, 1.44, "power1.inOut");
        tapRipple("book", 1.49);
        tl.fromTo(siteBook, { scale: 1 }, { scale: 0.92, duration: 0.02, ease: "power2.out", immediateRender: false }, 1.49);
        tl.fromTo(siteBook, { scale: 0.92 }, { scale: 1, duration: 0.05, ease: "power2.out", immediateRender: false }, 1.51);
        popIn("enquiry", 1.55);
        popOut("enquiry", 1.85);
        beatOut(beatChildren("s1"), 1.85);

        // === STEP 1b (ADMIN CONSOLE) ===
        swapScreen("site", "admin", 1.92);
        tweenAlpha(capC, 1, 0, 1.92, 0.08);
        tweenAlpha(capY, 0, 1, 2.0, 0.1);
        tweenVar(siteScroll, "--sy", 15, 0, 2.08, 2.1, "none");
        tweenPose(POSES.s1d, POSES.s1b, SEGMENTS.toS1b[0], SEGMENTS.toS1b[1] + 0.05);
        tweenGlow("s1", "s1b", 1.9, 2.15);
        beatIn(beatChildren("s1b"), 1.98);
        tweenPose(POSES.s1b, POSES.s1bd, SEGMENTS.s1b[0] + 0.05, SEGMENTS.s1b[1], "none");
        tapRipple("offer", 2.2);
        tweenVar(admPages, "--nav", 0, 1, 2.26, 2.39, "power2.inOut");
        typeChars(admTyped, demo.offer, 2.44, 2.68);
        tapRipple("toggle", 2.71);
        tweenVar(admToggle, "--on", 0, 1, 2.73, 2.78, "power2.inOut");
        tapRipple("publish", 2.83);
        tweenAlpha(admPublished, 0, 1, 2.86, 0.04);
        popIn("live", 2.9);
        swapScreen("admin", "site", 3.04, 0.1);
        tweenAlpha(capY, 1, 0, 3.04, 0.08);
        tweenAlpha(capC, 0, 1, 3.1, 0.08);
        tweenVar(siteOffer, "--oh", 0, 1, 3.1, 3.2, "power2.out");
        popOut("live", 3.25);
        beatOut(beatChildren("s1b"), 3.25);

        // === STEP 2 (BENCHMARK RANK CLIMB) ===
        swapScreen("site", "search", 3.34);
        tweenPose(POSES.s1bd, POSES.s2, SEGMENTS.toS2[0], SEGMENTS.toS2[1]);
        tweenGlow("s1b", "s2", 3.3, 3.6);
        beatIn(beatChildren("s2"), 3.47);
        fillBar(1, SEGMENTS.s2[0], SEGMENTS.s2[1]);
        tweenPose(POSES.s2, POSES.s2d, SEGMENTS.s2[0], SEGMENTS.s2[1], "none");
        typeChars(searchQ, demo.seoQuery, 3.67, 3.8);
        tl.fromTo(searchItems, { autoAlpha: 0, "--rise": 1 }, { autoAlpha: 1, "--rise": 0, duration: 0.08, stagger: 0.015, ease: "power2.out", immediateRender: false }, 3.82);
        tweenAlpha(months[0], 0, 1, 3.9, 0.04);
        tweenAlpha(months[0], 1, 0, 4.0, 0.04);
        tweenAlpha(months[1], 0, 1, 4.02, 0.04);
        tweenVar(searchYou, "--slot", 3, 1, 4.02, 4.2);
        liftRank(searchYou, 4.02, 4.2);
        tweenVar(ghost("b"), "--slot", 1, 2, 4.06, 4.2);
        tweenVar(ghost("c"), "--slot", 2, 3, 4.06, 4.2);
        tweenAlpha(months[1], 1, 0, 4.22, 0.04);
        tweenAlpha(months[2], 0, 1, 4.24, 0.04);
        tweenVar(searchYou, "--slot", 1, 0, 4.24, 4.42);
        liftRank(searchYou, 4.24, 4.42);
        tweenVar(ghost("a"), "--slot", 0, 1, 4.28, 4.42);
        tweenVar(searchYou, "--hl", 0, 1, 4.4, 4.48);
        popIn("rank", 4.45);
        popOut("rank", SEGMENTS.toS3[0]);
        beatOut(beatChildren("s2"), SEGMENTS.toS3[0]);

        // === STEP 3 (CLOUD MODERNIZATION TRANSFORM) ===
        swapScreen("search", "ad", 4.8);
        tweenPose(POSES.s2d, POSES.s3, SEGMENTS.toS3[0], SEGMENTS.toS3[1]);
        tweenGlow("s2", "s3", 4.75, 5.05);
        beatIn(beatChildren("s3"), 4.92);
        fillBar(2, SEGMENTS.s3[0], SEGMENTS.s3[1]);
        tweenPose(POSES.s3, POSES.s3e, SEGMENTS.s3[0], 5.62, "power1.inOut");
        tweenPose(POSES.s3e, POSES.s3d, 5.62, SEGMENTS.s3[1], "power1.inOut");
        tl.fromTo(igRawBar, { scaleX: 0.12 }, { scaleX: 0.5, duration: 0.14, immediateRender: false }, 5.11);
        tweenAlpha(igRaw, 1, 0, 5.24, 0.06);
        flashLayerPop("colour", 5.25);
        tweenAlpha(igEdit, 0, 1, 5.38, 0.1);
        flashLayerPop("captions", 5.36);
        tl.fromTo(igCaption, { autoAlpha: 0, "--rise": 1 }, { autoAlpha: 1, "--rise": 0, duration: 0.06, ease: "power2.out", immediateRender: false }, 5.49);
        flashLayerPop("logo", 5.47);
        tweenAlpha(igLogo, 0, 1, 5.6, 0.05);
        flashLayerPop("music", 5.58);
        tweenAlpha(igMusic, 0, 1, 5.71, 0.05);
        tweenVar(igClip, "--ct", 0, 6.15, 5.84, 6.02);
        tweenVar(igClip, "--cb", 0, 25.9, 5.84, 6.02);
        tweenAlpha(igChrome, 0, 1, 5.9, 0.12);
        tweenVar(igVbar, "--vp", 0, 0.7, 5.98, SEGMENTS.s3[1], "none");
        tweenVar(igSpon, "--hl", 0, 1, 6.04, 6.1, "power2.out");
        tl.fromTo(igHeartOn, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.05, ease: "back.out(3)", immediateRender: false }, 6.08);
        popIn("adlive", 6.12);
        popOut("adlive", SEGMENTS.toS4[0]);
        beatOut(beatChildren("s3"), SEGMENTS.toS4[0]);

        // === STEP 4 (TALENT ACQUISITION & CWDP / CSAP) ===
        swapScreen("ad", "ads", 6.4);
        tweenPose(POSES.s3d, POSES.s4, SEGMENTS.toS4[0], SEGMENTS.toS4[1]);
        tweenGlow("s3", "s4", 6.35, 6.65);
        beatIn(beatChildren("s4"), 6.52);
        fillBar(3, SEGMENTS.s4[0], SEGMENTS.s4[1]);
        tweenPose(POSES.s4, POSES.s4d, SEGMENTS.s4[0], SEGMENTS.s4[1], "none");
        const queryStarts = [6.73, 7.02, 7.31];
        demo.adQueries.forEach((qry, idx) => {
          const t0 = queryStarts[idx];
          if (idx > 0) {
            typeChars(adsQ, demo.adQueries[idx - 1], t0, t0 + 0.035, true);
            tweenAlpha(adsCard, 1, 0, t0, 0.03);
            tweenAlpha(adsOrganic, 1, 0, t0, 0.03);
          }
          typeChars(adsQ, qry, t0 + 0.04, t0 + 0.11);
          tl.fromTo(adsOrganic, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, stagger: 0.012, immediateRender: false }, t0 + 0.11);
          tl.fromTo(adsCard, { autoAlpha: 0, "--drop": 1 }, { autoAlpha: 1, "--drop": 0, duration: 0.07, ease: "power3.out", immediateRender: false }, t0 + 0.14);
        });
        popIn("first", 7.58);
        popOut("first", SEGMENTS.toS5[0]);
        beatOut(beatChildren("s4"), SEGMENTS.toS5[0]);

        // === STEP 5 (AUTONOMOUS AI AGENTS & SIRI GLOW — DARK CROSSFADE) ===
        swapScreen("ads", "chat", 7.95, 0.16);
        tweenPose(POSES.s4d, POSES.s5, SEGMENTS.toS5[0], SEGMENTS.toS5[1]);
        tweenGlow("s4", "s5", 7.9, 8.3);
        tweenAlpha(siriEl, 0, 1, 8.06, 0.2);
        beatIn(beatChildren("s5"), 8.15);
        fillBar(4, SEGMENTS.s5[0], SEGMENTS.s5[1]);
        tweenPose(POSES.s5, POSES.s5d, SEGMENTS.s5[0], SEGMENTS.s5[1], "none");
        riseMessage(m1, 8.4);
        tweenAlpha(m2Typing, 0, 1, 8.48, 0.03);
        tweenAlpha(m2Typing, 1, 0, 8.58, 0.02);
        riseMessage(m2Bubble, 8.58);
        popIn("fast", 8.63);
        riseMessage(m3, 8.82);
        tweenAlpha(m4Typing, 0, 1, 8.9, 0.03);
        tweenAlpha(m4Typing, 1, 0, 9.0, 0.02);
        riseMessage(m4Bubble, 9.0);
        popOut("fast", 9.08, 0.08);
        popIn("booked", 9.12);
        popOut("booked", SEGMENTS.toSys[0]);
        beatOut(beatChildren("s5"), SEGMENTS.toSys[0]);

        // === SYSTEM OVERVIEW 5-SCREEN FAN-OUT ===
        tweenAlpha(progressEl, 1, 0, 9.68, 0.12);
        tweenAlpha(capC, 1, 0, 9.65, 0.08);
        tweenAlpha(siriEl, 1, 0, 9.66, 0.12);
        tweenPose(POSES.s5d, POSES.sys, SEGMENTS.toSys[0], 10.02);
        tweenAlpha(frameParts, 1, 0, 9.96, 0.12);
        tweenAlpha(fadeEl, 1, 0, 9.96, 0.12);
        tweenAlpha([scrEl("site"), scrEl("search"), scrEl("ad"), scrEl("ads")], 0, 1, 9.98, 0.04);
        tl.fromTo(fanState, { p: 0 }, { p: 1, duration: 0.34, ease: "power3.inOut", immediateRender: false }, 9.98);
        beatIn(sysChildren, 10.08);
        tweenAlpha(flowEl, 0, 1, 10.18, 0.12);
        tweenPose(POSES.sys, POSES.sysd, SEGMENTS.sys[0], SEGMENTS.sys[1], "none");
        if (!wide) {
          tl.fromTo(fanState, { o: 0 }, { o: 4, duration: 0.82, ease: "power1.inOut", immediateRender: false }, 10.28);
        }

        // === RESULTS LOCK SCREEN ===
        tweenAlpha(flowEl, 1, 0, SEGMENTS.toRes[0], 0.08);
        beatOut(sysChildren, SEGMENTS.toRes[0]);
        tl.fromTo(fanState, { p: 1 }, { p: 0, duration: 0.3, ease: "power3.inOut", immediateRender: false }, 11.2);
        tweenVar(glowEl, "--glow", GLOW_COLORS.s5, GLOW_COLORS.res, 11.2, 11.3, "none");
        tweenAlpha(frameParts, 0, 1, 11.34, 0.12);
        tweenAlpha(fadeEl, 0, 1, 11.34, 0.12);
        tweenAlpha(
          [scrEl("site"), scrEl("search"), scrEl("ad"), scrEl("ads"), scrEl("chat")],
          1,
          0,
          11.44,
          0.06
        );
        tweenAlpha(scrEl("lock"), 0, 1, 11.42, 0.1);
        tweenPose(POSES.sysd, POSES.res, 11.3, SEGMENTS.toRes[1]);
        tweenAlpha(capY, 0, 1, 11.55, 0.12);
        beatIn(beatChildren("res"), 11.5);
        tweenPose(POSES.res, POSES.resd, SEGMENTS.res[0], SEGMENTS.end[1], "none");

        [11.76, 11.92, 12.08, 12.24].forEach((tAt, idx) => {
          tl.fromTo(
            lockSlots[idx],
            { autoAlpha: 0, "--rise": 1 },
            { autoAlpha: 1, "--rise": 0, duration: 0.08, ease: "power3.out", immediateRender: false },
            tAt
          );
          for (let j = 0; j < idx; j++) {
            tweenVar(lockSlots[j], "--slot", idx - 1 - j, idx - j, tAt, tAt + 0.08, "power2.out");
          }
        });
        tl.set({}, {}, 12.7);

        let lastLive = "",
          lastStep = -1,
          lastReducedStop = -1;

        const updateDatasets = (u: number) => {
          const live = SEGMENT_KEYS.find((k) => u < SEGMENTS[k][1]) ?? "end";
          if (live !== lastLive) {
            lastLive = live;
            stage.dataset.live = live;
          }
          const band = STEP_BANDS.find(([, s, e]) => u >= s && u < e)?.[0] ?? 0;
          if (band !== lastStep) {
            lastStep = band;
            stage.dataset.step = String(band);
          }
        };

        const snapReduced = (u: number) => {
          const idx = REDUCED_STOPS.findIndex((s) => u < s.until);
          if (idx !== lastReducedStop) {
            lastReducedStop = idx;
            tl.progress(REDUCED_STOPS[idx].at / 12.7);
          }
        };

        Object.assign(pose, resolvePose(POSES.hero));
        intro.dist = 0.42 * stage.clientHeight;

        const st = ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          animation: reduce ? undefined : tl,
          scrub: !reduce && (finePointer ? true : 0.4),
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const u = 12.7 * self.progress;
            updateDatasets(u);
            if (reduce) snapReduced(u);
          },
          onRefresh: (self) => {
            intro.dist = 0.42 * stage.clientHeight;
            const u = 12.7 * self.progress;
            updateDatasets(u);
            if (reduce) {
              lastReducedStop = -1;
              snapReduced(u);
            }
            if (tl.progress() < 1e-4) {
              Object.assign(pose, resolvePose(POSES.hero));
            }
          },
        });

        const tickerTick = () => {
          renderPhone();
          renderFan();
        };
        gsap.ticker.add(tickerTick);

        let introTl: gsap.core.Timeline | null = null;
        const powerScreen = root.querySelector<HTMLElement>(".ph__power")!;
        if (reduce || introPlayedOnce) {
          gsap.set(powerScreen, { autoAlpha: 0 });
          intro.y = 0;
        } else {
          intro.y = 1;
          introTl = gsap
            .timeline({
              delay: 0.02,
              onComplete: () => {
                introPlayedOnce = true;
              },
            })
            .to(intro, { y: 0, duration: 1.4, ease: "expo" }, 0.02)
            .from(
              root.querySelector(".sh__eyebrow")!,
              { autoAlpha: 0, y: 8, duration: 0.55 },
              0.04
            )
            .from(
              qAll(".sh__line > span"),
              { yPercent: 108, duration: 0.85, ease: "expo", stagger: 0.08 },
              0.08
            )
            .from(
              root.querySelector(".sh__sub")!,
              { autoAlpha: 0, y: 12, duration: 0.7 },
              0.22
            )
            .from(
              root.querySelector(".sh__actions")!,
              { autoAlpha: 0, y: 12, duration: 0.7 },
              0.3
            )
            .from(
              root.querySelector(".sh__metrics")!,
              { autoAlpha: 0, y: 10, duration: 0.65 },
              0.36
            )
            .fromTo(
              powerScreen,
              { autoAlpha: 1 },
              { autoAlpha: 0, duration: 0.9, ease: "power2.inOut" },
              0.35
            )
            .fromTo(
              face,
              { "--sweep": -1.2 },
              { "--sweep": 1.4, duration: 1.5, ease: "power2.inOut" },
              0.4
            );
        }

        renderPhone();
        renderFan();

        return () => {
          gsap.ticker.remove(tickerTick);
          introTl?.kill();
          st.kill();
          tl.kill();
          lastPoseKey = "";
          mover.style.transform = "";
          phone.style.transform = "";
          fanState.p = 0;
          lastFanKey = "";
          fanScreens.forEach((s) => (s.style.transform = ""));
          fanLabels.forEach((l) => (l.style.opacity = ""));
          qAll(".ph__edge").forEach((el) => el.style.removeProperty("--lum"));
          [admTyped, searchQ, adsQ].forEach((el) => (el.textContent = ""));
          delete stage.dataset.live;
          delete stage.dataset.step;
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      className="story"
      data-theme="dark"
      ref={sectionRef}
      style={{ "--units": 12.7 } as React.CSSProperties}
      aria-label="What we do"
    >
      {/* Dynamic Scroll-Linked Theme Markers */}
      <i
        className="story__mark"
        data-theme="light"
        style={{ "--u": MARK_UNITS.light } as React.CSSProperties}
        aria-hidden="true"
      />
      <i
        className="story__mark"
        data-theme="dark"
        style={{ "--u": MARK_UNITS.dark } as React.CSSProperties}
        aria-hidden="true"
      />
      <span
        id="how"
        className="story__anchor"
        style={{ "--u": MARK_UNITS.how } as React.CSSProperties}
        aria-hidden="true"
      />

      <div className="story__stage" data-live="hero" data-step="0">
        {/* INTEGRATED 3D CONNECTED ECOSYSTEM */}
        <div className="hero-eco-wrap" aria-hidden="true">
          <KgsHeroEcosystemCanvas />
        </div>

        {/* HERO CENTERED BLOCK */}
        <div className="story__hero">
          <p className="sh__eyebrow">{hero.eyebrow}</p>
          <h1 className="sh__title">
            {hero.title.map((line, i) => (
              <span className="sh__line" key={line}>
                <span className={i < hero.title.length - 1 ? "t-muted" : undefined}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="sh__sub">{renderStrongCopy(hero.sub)}</p>
          <div className="sh__actions">
            <a href="#how" className="btn btn--lg">
              {hero.cta}
            </a>
            <button type="button" className="btn btn--lg btn--outline" data-contact="true">
              {hero.secondaryCta}
            </button>
          </div>
          <ul className="sh__metrics" aria-label="Key Kaizentrix company metrics">
            {hero.metrics.map((m) => (
              <li key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ACCESSIBLE SCREEN-READER SEMANTIC SUMMARY */}
        <div className="vh">
          <h2>How it works</h2>
          <ol>
            {steps.map((s) => (
              <li key={s.id}>
                <h3>{s.title}</h3>
                <p>{s.body.replace(/\*\*/g, "")}</p>
              </li>
            ))}
          </ol>
          <p>
            {system.title.join(" ")} {system.body}
          </p>
        </div>

        {/* 5+1 LEFT COLUMN SCROLL-DRIVEN BEATS + RESULT BEAT */}
        <div className="story__copy">
          {steps.map((s) => (
            <div className="beat" data-beat={s.id} key={s.id} aria-hidden="true">
              <p className="beat__eyebrow">{s.eyebrow}</p>
              <p className="beat__title">{s.title}</p>
              <p className="beat__body">{renderStrongCopy(s.body)}</p>
            </div>
          ))}

          <div className="beat beat--res" data-beat="res">
            <h2 className="beat__title beat__title--res">
              {result.title.map((line, i) => (
                <span
                  key={line}
                  className={i < result.title.length - 1 ? "t-muted" : undefined}
                >
                  {line}
                </span>
              ))}
            </h2>
            <div className="beat__cta">
              <button type="button" className="btn btn--lg" data-contact="true">
                {result.cta}
              </button>
            </div>
            <p className="beat__note">{result.note}</p>
          </div>
        </div>

        {/* 5-SCREEN FAN-OUT HEADLINE & ANIMATED LIGHT BEAM */}
        <div className="story__sys" aria-hidden="true">
          <p className="story__sys-title">
            {system.title.map((line, i) => (
              <span
                key={line}
                className={i < system.title.length - 1 ? "t-muted" : undefined}
              >
                {line}
              </span>
            ))}
          </p>
          <p className="story__sys-body">{system.body}</p>
        </div>
        <div className="story__flow" aria-hidden="true" />

        {/* 3D TITANIUM PHONE DEVICE WITH 32 EDGE FACETS & 7 INTERNAL SCREENS */}
        <div className="story__device" aria-hidden="true">
          <p className="story__caption">
            <span className="cap cap--c">Your enterprise portal</span>
            <span className="cap cap--y">Your executive phone</span>
          </p>

          <div className="ph-mover">
            <div className="ph-glow" />
            <div className="ph-shadow" />
            <div className="ph">
              {PHONE_EDGES.map((edge, idx) => (
                <i
                  key={idx}
                  className={edge.btn ? "ph__edge ph__edge--btn" : "ph__edge"}
                  style={
                    {
                      "--x": edge.x.toFixed(4),
                      "--y": edge.y.toFixed(4),
                      "--l": edge.l.toFixed(4),
                      "--a": `${edge.a.toFixed(2)}deg`,
                      "--h": edge.h ?? 1,
                    } as React.CSSProperties
                  }
                />
              ))}

              <div className="ph__face">
                <div className="ph__frame" />
                <div className="ph__screen">
                  {/* SCREEN 1: CLIENT PORTAL (.site) */}
                  <div className="scr-wrap" data-s="site">
                    <div className="scr scr--site" data-ui="light" style={{ "--i": 0 } as React.CSSProperties}>
                      <div className="site">
                        <StatusBar />
                        <header className="site__bar">
                          <Monogram />
                          <span className="site__name">{demo.business}</span>
                          <span className="site__book">
                            Consult<i className="tap" data-tap="book" />
                          </span>
                          <svg className="site__menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 8h16M4 16h16" />
                          </svg>
                        </header>
                        <div className="site__offer">
                          <span>
                            <SparkleSvg />
                            {demo.offer}
                          </span>
                        </div>
                        <div className="site__page">
                          <div className="site__scroll">
                            <div className="site__hero">
                              <StillStage />
                              <div className="site__hero-copy">
                                <p>Cloud · Security · AI</p>
                                <h4>
                                  Welcome to
                                  <br />
                                  {demo.business}.
                                </h4>
                              </div>
                            </div>
                            <div className="site__ctas">
                              <span className="site__btn">Explore Scope</span>
                              <span className="site__btn site__btn--ghost">
                                <WhatsAppSvg />
                                WhatsApp
                              </span>
                            </div>
                            <p className="site__rating">
                              <StarRow />
                              80+ Projects · 98% Security Score
                            </p>
                            <p className="site__h">Core architecture</p>
                            <div className="site__list">
                              <div className="site__row">
                                <span className="site__ic">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20.5 12a8.5 8.5 0 0 1-12.4 7.6L3.5 21l1.4-4.4A8.5 8.5 0 1 1 20.5 12Z" />
                                  </svg>
                                </span>
                                <span className="site__txt">
                                  <b>WMS Application</b>
                                  <small>Every Item Tracked &amp; Connected</small>
                                </span>
                                <ChevRight className="site__chev" />
                              </div>
                              <div className="site__row">
                                <span className="site__ic site__ic--orange">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.7 6.7a1.4 1.4 0 0 1-2 0L3.5 12.2Z" />
                                    <circle cx="8" cy="8" r="1.4" fill="currentColor" />
                                  </svg>
                                </span>
                                <span className="site__txt">
                                  <b>Kaizen Defense</b>
                                  <small>Unified Cloud Threat Visibility</small>
                                </span>
                                <ChevRight className="site__chev" />
                              </div>
                              <div className="site__row">
                                <span className="site__ic site__ic--pink">
                                  <SparkleSvg />
                                </span>
                                <span className="site__txt">
                                  <b>AI Gateway</b>
                                  <small>Unified Model Access &amp; Guardrails</small>
                                </span>
                                <ChevRight className="site__chev" />
                              </div>
                            </div>
                            <p className="site__h">The Kaizentrix Way</p>
                            <div className="site__review">
                              <StarRow />
                              <p>“We plan changes carefully, communicate progress and review results with the teams who use what we build.”</p>
                              <span className="site__src">Kaizentrix Global Solutions</span>
                            </div>
                            <p className="site__h">Bengaluru headquarters</p>
                            <div className="site__map">
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Z" fill="#0071e3" />
                                <circle cx="12" cy="10" r="2.6" fill="#fff" />
                              </svg>
                            </div>
                            <p className="site__hours">Chandra Layout · Bengaluru 560056</p>
                          </div>
                        </div>
                        <div className="safari">
                          <span>
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M7 10V7.5a5 5 0 0 1 10 0V10h.5A1.5 1.5 0 0 1 19 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-8A1.5 1.5 0 0 1 6.5 10H7Zm2 0h6V7.5a3 3 0 0 0-6 0V10Z" />
                            </svg>
                            {demo.domain}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="scr__label">
                      <b>1</b>
                      {system.labels[0]}
                    </p>
                  </div>

                  {/* SCREEN 1b: CLIENT ADMIN CONTROL PLANE (.adm) */}
                  <div className="scr-wrap" data-s="admin">
                    <div className="scr scr--admin" data-ui="light" style={{ "--i": 1 } as React.CSSProperties}>
                      <div className="adm">
                        <StatusBar />
                        <div className="adm__pages">
                          <div className="adm__page adm__list">
                            <p className="adm__live">
                              <i />
                              {demo.domain} · Live
                            </p>
                            <h4 className="adm__title">Admin panel</h4>
                            <p className="adm__cap">Your platform</p>
                            <div className="adm__group">
                              <div className="adm__row adm__row--offer">
                                <span className="adm__ic adm__ic--orange">
                                  <SparkleSvg />
                                </span>
                                <span className="adm__label">Release banner</span>
                                <span className="adm__val">Off</span>
                                <ChevRight className="adm__chev" />
                                <i className="tap" data-tap="offer" />
                              </div>
                              <div className="adm__row">
                                <span className="adm__ic adm__ic--blue">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.7 6.7a1.4 1.4 0 0 1-2 0L3.5 12.2Z" />
                                    <circle cx="8" cy="8" r="1.4" fill="currentColor" />
                                  </svg>
                                </span>
                                <span className="adm__label">Cloud budgets</span>
                                <ChevRight className="adm__chev" />
                              </div>
                              <div className="adm__row">
                                <span className="adm__ic adm__ic--pink">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4.5" width="18" height="15" rx="3" />
                                    <circle cx="9" cy="10" r="1.8" />
                                    <path d="m21 16-5-5-9 8.5" />
                                  </svg>
                                </span>
                                <span className="adm__label">Managed IT</span>
                                <ChevRight className="adm__chev" />
                              </div>
                              <div className="adm__row">
                                <span className="adm__ic adm__ic--green">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="8.5" />
                                    <path d="M12 7.5V12l3 2" />
                                  </svg>
                                </span>
                                <span className="adm__label">Cloud Readiness</span>
                                <ChevRight className="adm__chev" />
                              </div>
                            </div>
                            <p className="adm__cap">Delivery</p>
                            <div className="adm__group">
                              <div className="adm__row">
                                <span className="adm__ic adm__ic--violet">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3.5 13.5 6 5h12l2.5 8.5v5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-5Z" />
                                    <path d="M3.5 13.5H8l1.5 2.5h5l1.5-2.5h4.5" />
                                  </svg>
                                </span>
                                <span className="adm__label">Release reviews</span>
                                <span className="adm__badge">3</span>
                                <ChevRight className="adm__chev" />
                              </div>
                            </div>
                          </div>

                          <div className="adm__page adm__detail">
                            <p className="adm__back">
                              <ChevLeft />
                              Admin panel
                            </p>
                            <h4 className="adm__title">Release banner</h4>
                            <p className="adm__cap">Status broadcast</p>
                            <div className="adm__field">
                              <span className="adm__typed" data-text={demo.offer} />
                              <i className="caret" />
                            </div>
                            <p className="adm__hint">Updates your live platform announcement cleanly.</p>
                            <div className="adm__group adm__group--gap">
                              <div className="adm__row adm__row--toggle">
                                <span className="adm__label">Publish to cluster</span>
                                <span className="toggle">
                                  <i />
                                </span>
                                <i className="tap" data-tap="toggle" />
                              </div>
                            </div>
                            <div className="adm__publish">
                              <span>Publish Update</span>
                              <span className="adm__published">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                                </svg>
                                Published
                              </span>
                              <i className="tap" data-tap="publish" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SCREEN 2: BENCHMARK & SEARCH CLIMB (.g) */}
                  <div className="scr-wrap" data-s="search">
                    <div className="scr scr--search" data-ui="light" style={{ "--i": 2 } as React.CSSProperties}>
                      <div className="g">
                        <StatusBar />
                        <p className="g__logo">
                          <span className="gw" aria-label="Cloud">
                            <b>K</b><b>G</b><b>S</b><b>·</b><b>O</b><b>P</b><b>S</b>
                          </span>
                        </p>
                        <div className="g__bar">
                          <svg className="g__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="6.5" />
                            <path d="m20 20-4.2-4.2" />
                          </svg>
                          <span className="g__q" data-text={demo.seoQuery} />
                          <i className="caret" />
                          <svg className="g__ic g__mic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <rect x="9" y="3" width="6" height="11" rx="3" />
                            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                          </svg>
                        </div>
                        <div className="g__meta">
                          <span>Cloud readiness &amp; architecture</span>
                          <span className="g__month">
                            <b>AWS</b>
                            <b>Azure</b>
                            <b>GCP</b>
                          </span>
                        </div>
                        <div className="g__list">
                          {["a", "b", "c", "d"].map((r) => (
                            <div className="g__res g__res--ghost" data-r={r} key={r}>
                              <span className="g__ghost-site">
                                <i />
                                <span><b /><b /></span>
                              </span>
                              <b className="g__ghost-title" />
                              <b className="g__ghost-line" />
                            </div>
                          ))}
                          <div className="g__res g__res--you">
                            <div className="g__card">
                              <span className="g__site">
                                <Monogram />
                                <span>
                                  <b>{demo.business}</b>
                                  <small>{demo.domain}</small>
                                </span>
                              </span>
                              <p className="g__title">
                                {demo.business} · Cloud &amp; Infrastructure
                              </p>
                              <p className="g__desc">
                                <StarRow />
                                Architecture · Migration · Cost Review
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="scr__label">
                      <b>2</b>
                      {system.labels[1]}
                    </p>
                  </div>

                  {/* SCREEN 3: LEGACY TO CLOUD-NATIVE TRANSFORM (.ig) */}
                  <div className="scr-wrap" data-s="ad">
                    <div className="scr scr--ad" data-ui="light" style={{ "--i": 3 } as React.CSSProperties}>
                      <div className="ig">
                        <div className="ig__clip">
                          <div className="ig__shot ig__shot--raw">
                            <StillStage tall ad />
                          </div>
                          <div className="ig__shot ig__shot--edit">
                            <StillStage tall ad />
                          </div>
                          <span className="ig__logo">
                            <Monogram />
                            <span>{demo.business}</span>
                          </span>
                          <p className="ig__caption">
                            <span>Kaizen Defense</span>
                            <b>24/7 Threat Visibility</b>
                          </p>
                          <span className="ig__music">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                              <path d="M9 17.5V6.2l10-2.2v11.2a2.8 2.8 0 1 1-1.8-2.6V7.3L10.8 8.7v8.8a2.8 2.8 0 1 1-1.8-2.6v2.6Z" />
                            </svg>
                            <span>Zero-Trust &amp; Posture Controls</span>
                          </span>
                          <span className="ig__sound" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z" fill="currentColor" />
                              <path d="m16.5 9.5 5 5M21.5 9.5l-5 5" />
                            </svg>
                          </span>
                          <i className="ig__vbar"><b /></i>
                        </div>

                        <div className="ig__raw">
                          <StatusBar tone="light" />
                          <p className="ig__raw-top">
                            <ChevLeft />
                            <span>
                              Existing Systems<small>security assessment</small>
                            </span>
                            <em>Audit</em>
                          </p>
                          <div className="ig__raw-bar"><i /></div>
                        </div>

                        <div className="ig__top">
                          <StatusBar />
                          <div className="ig__head">
                            <Monogram ring />
                            <span className="ig__who">
                              <b>{demo.handle}</b>
                              <small className="ig__spon">Security &amp; Compliance</small>
                            </span>
                            <svg className="ig__more" viewBox="0 0 24 24" fill="currentColor">
                              <circle cx="5.5" cy="12" r="1.7" />
                              <circle cx="12" cy="12" r="1.7" />
                              <circle cx="18.5" cy="12" r="1.7" />
                            </svg>
                          </div>
                        </div>

                        <div className="ig__below">
                          <div className="ig__cta">
                            <span>Assess Security</span>
                            <ChevRight />
                          </div>
                          <div className="ig__actions">
                            <span className="ig__like">
                              <svg className="ig__heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 20s-7.5-4.6-9.3-9.2C1.6 7.9 3.4 4.5 6.8 4.5c2 0 3.4 1.1 4.2 2.4.8-1.3 2.2-2.4 4.2-2.4 3.4 0 5.2 3.4 4.1 6.3C19.5 15.4 12 20 12 20Z" />
                              </svg>
                              <svg className="ig__heart-on" viewBox="0 0 24 24">
                                <path d="M12 20s-7.5-4.6-9.3-9.2C1.6 7.9 3.4 4.5 6.8 4.5c2 0 3.4 1.1 4.2 2.4.8-1.3 2.2-2.4 4.2-2.4 3.4 0 5.2 3.4 4.1 6.3C19.5 15.4 12 20 12 20Z" fill="#72c02c" />
                              </svg>
                            </span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20.5 12a8.5 8.5 0 0 1-12.4 7.6L3.5 21l1.4-4.4A8.5 8.5 0 1 1 20.5 12Z" />
                            </svg>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z" />
                            </svg>
                            <svg className="ig__save" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                              <path d="M6 3.5h12v17l-6-4.2-6 4.2v-17Z" />
                            </svg>
                          </div>
                          <p className="ig__text">
                            <b>{demo.handle}</b> Threat modelling, vulnerability monitoring and SOC 2, HIPAA, GDPR &amp; ISO 27001 readiness.
                          </p>
                          <div className="ig__next">
                            <i /><b />
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="scr__label">
                      <b>3</b>
                      {system.labels[2]}
                    </p>
                  </div>

                  {/* SCREEN 4: TALENT ACQUISITION & CWDP / CSAP (.ads) */}
                  <div className="scr-wrap" data-s="ads">
                    <div className="scr scr--ads" data-ui="light" style={{ "--i": 4 } as React.CSSProperties}>
                      <div className="g">
                        <StatusBar />
                        <p className="g__logo">
                          <span className="gw" aria-label="Talent">
                            <b>K</b><b>G</b><b>S</b><b>·</b><b>H</b><b>I</b><b>R</b><b>E</b>
                          </span>
                        </p>
                        <div className="g__bar">
                          <svg className="g__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="6.5" />
                            <path d="m20 20-4.2-4.2" />
                          </svg>
                          <span className="g__q" />
                          <i className="caret" />
                          <svg className="g__ic g__mic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <rect x="9" y="3" width="6" height="11" rx="3" />
                            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                          </svg>
                        </div>
                        <div className="g__ads">
                          <div className="g__sp">
                            <p className="g__sp-tag">Contract · C2H · Permanent Staffing</p>
                            <span className="g__site">
                              <Monogram />
                              <span>
                                <b>KGS Talent &amp; Internships</b>
                                <small>Python · Java · Data · AI / ML · CWDP</small>
                              </span>
                            </span>
                            <p className="g__title">Talent-as-a-Service · {demo.business}</p>
                            <p className="g__desc">AI/ML, Cloud, DevOps &amp; Full-Stack Specialists</p>
                            <div className="g__btns">
                              <span>
                                <PhoneSvg />Call
                              </span>
                              <span>
                                <WhatsAppSvg />WhatsApp
                              </span>
                              <span>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Z" fill="#0071e3" />
                                  <circle cx="12" cy="10" r="2.6" fill="#fff" />
                                </svg>
                                Review Profile
                              </span>
                            </div>
                          </div>
                          <div className="g__organic">
                            {["a", "b", "c"].map((r) => (
                              <div className="g__res g__res--ghost" data-r={r} key={r}>
                                <span className="g__ghost-site">
                                  <i />
                                  <span><b /><b /></span>
                                </span>
                                <b className="g__ghost-title" />
                                <b className="g__ghost-line" />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="scr__label">
                      <b>4</b>
                      {system.labels[3]}
                    </p>
                  </div>

                  {/* SCREEN 5: AUTONOMOUS AI AGENTS CHAT (.wa) */}
                  <div className="scr-wrap" data-s="chat">
                    <div className="scr scr--chat" data-ui="dark" style={{ "--i": 5 } as React.CSSProperties}>
                      <div className="wa">
                        <StatusBar time="11:47" tone="light" />
                        <div className="wa__head">
                          <ChevLeft className="wa__back" />
                          <Monogram />
                          <span className="wa__who">
                            <b>KGS AI Gateway</b>
                            <small>routing &amp; guardrails active</small>
                          </span>
                          <svg className="wa__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2.5" y="6" width="13" height="12" rx="3" />
                            <path d="m15.5 10.5 6-3.5v10l-6-3.5" />
                          </svg>
                          <PhoneSvg className="wa__ic" />
                        </div>

                        <div className="wa__body">
                          <p className="wa__day">
                            <span>Today</span>
                          </p>
                          <div className="wa__m wa__m--out" data-m="1">
                            <div className="wa__bub">
                              Review cloud posture &amp; route multi-step AI workflows
                              <span className="wa__meta">
                                11:47 am
                                <svg className="wa__ticks" viewBox="0 0 18 11" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                                  <path d="m1 6 3.2 3.2L11 2" />
                                  <path d="m7.4 9.2.4.4L14.6 2" />
                                </svg>
                              </span>
                            </div>
                          </div>

                          <div className="wa__slot" data-m="2">
                            <div className="wa__typing"><i /><i /><i /></div>
                            <div className="wa__m wa__m--in">
                              <div className="wa__bub">
                                <span className="wa__doc">
                                  <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6.5 2h7.6L19 6.9V20a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="#ff453a" />
                                    <path d="M14 2v5h5" fill="#ffb4ae" />
                                    <text x="11.8" y="17.6" textAnchor="middle" fontSize="5.4" fontWeight="700" fill="#fff">PDF</text>
                                  </svg>
                                  <span>
                                    <b>Architecture_Brief.pdf</b>
                                    <small>Data, Agentic AI &amp; AIOps</small>
                                  </span>
                                </span>
                                Posture assessment ready. AI Gateway routing and guardrails enabled.
                                <span className="wa__meta">11:47 am</span>
                              </div>
                            </div>
                          </div>

                          <div className="wa__m wa__m--out" data-m="3">
                            <div className="wa__bub">
                              Great — let&apos;s book an architecture discovery session.
                              <span className="wa__meta">
                                11:48 am
                                <svg className="wa__ticks" viewBox="0 0 18 11" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                                  <path d="m1 6 3.2 3.2L11 2" />
                                  <path d="m7.4 9.2.4.4L14.6 2" />
                                </svg>
                              </span>
                            </div>
                          </div>

                          <div className="wa__slot" data-m="4">
                            <div className="wa__typing"><i /><i /><i /></div>
                            <div className="wa__m wa__m--in">
                              <div className="wa__bub">
                                Request received — KGS Bengaluru engineering team notified.
                                <span className="wa__meta">11:48 am</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="wa__input">
                          <span className="wa__field">Ask AI Gateway</span>
                          <span className="wa__mic">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                              <rect x="9" y="3" width="6" height="11" rx="3" />
                              <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="scr__label">
                      <b>5</b>
                      {system.labels[4]}
                    </p>
                  </div>

                  {/* SCREEN 6: ENTERPRISE ECOSYSTEM LOCK SCREEN (.lk) */}
                  <div className="scr-wrap" data-s="lock">
                    <div className="scr scr--lock" data-ui="dark" style={{ "--i": 6 } as React.CSSProperties}>
                      <div className="lk">
                        <div className="lk__wall" />
                        <StatusBar time="" tone="light" />
                        <div className="lk__head">
                          <svg className="lk__lock" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M7 10V7.5a5 5 0 0 1 10 0V10h.5A1.5 1.5 0 0 1 19 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-8A1.5 1.5 0 0 1 6.5 10H7Zm2 0h6V7.5a3 3 0 0 0-6 0V10Z" />
                          </svg>
                          <p className="lk__date">Kaizentrix Global · Uptime SLA</p>
                          <p className="lk__time">99.9%</p>
                        </div>

                        <div className="lk__stack">
                          {[
                            { n: 1, kind: "wa", app: "WMS Application", when: "showcase", title: "Inventory Visibility Active", body: "Every item tracked, smarter dispatch", ic: <WhatsAppSvg /> },
                            { n: 2, kind: "ig", app: "AI Gateway", when: "AI & AIOps", title: "Agentic AI & Routing", body: "Unified models, guardrails & cost view", ic: <SparkleSvg /> },
                            { n: 3, kind: "web", app: "Cloud Posture", when: "AWS · Azure · GCP", title: "Cloud Readiness Assessed", body: "Architecture, migration & compliance", ic: <ChevRight /> },
                            { n: 4, kind: "sec", app: "Kaizen Defense", when: "98% score", title: "Threat Visibility Connected", body: "See threats earlier, secure smarter", ic: <IconSignal /> },
                          ].map((item) => (
                            <div className="lk__slot" data-n={item.n} key={item.n}>
                              <div className="lk__n">
                                <span className={`lk__app lk__app--${item.kind}`}>{item.ic}</span>
                                <span className="lk__txt">
                                  <span className="lk__row">
                                    <span>{item.app}</span>
                                    <span>{item.when}</span>
                                  </span>
                                  <b>{item.title}</b>
                                  <span className="lk__body">{item.body}</span>
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="lk__dock">
                          <span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                              <path d="M8 3h8v3.5l-2 3V21h-4V9.5l-2-3V3Z" />
                              <path d="M12 13v2" />
                            </svg>
                          </span>
                          <span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4.5 7.5h3l1.6-2.5h5.8l1.6 2.5h3a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9a1.5 1.5 0 0 1 1.5-1.5Z" />
                              <circle cx="12" cy="13" r="3.4" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* OVERLAY LAYERS: DYNAMIC ISLAND, SIRI RING, GLARE, POWER CURTAIN */}
                  <div className="ph__island" />
                  <div className="ph__siri">
                    <i className="ph__siri-ring"><b /></i>
                    <i className="ph__siri-soft"><b /></i>
                  </div>
                  <div className="ph__glare" />
                  <div className="ph__power" />

                  {/* 3D Z-POP FLOATING NOTIFICATIONS */}
                  <div className="ph__pops">
                    <div className="pop" data-pop="enquiry">
                      <span className="pop__ic pop__ic--blue">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3.5 13.5 6 5h12l2.5 8.5v5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-5Z" />
                        </svg>
                      </span>
                      <span className="pop__t">
                        <b>New requirement logged</b>
                        <small>Kaizentrix enterprise portal</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="live">
                      <span className="pop__ic pop__ic--green">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="pop__t">
                        <b>WMS workflow live</b>
                        <small>inventory &amp; dispatch synced</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="rank">
                      <span className="pop__ic pop__ic--rank">KGS</span>
                      <span className="pop__t">
                        <b>Multi-cloud ready</b>
                        <small>AWS · Azure · Google Cloud</small>
                      </span>
                    </div>

                    <div className="pop pop--layer" data-pop="colour">Threat Model</div>
                    <div className="pop pop--layer" data-pop="captions">Zero-Trust</div>
                    <div className="pop pop--layer" data-pop="logo">SOC 2</div>
                    <div className="pop pop--layer" data-pop="music">ISO 27001</div>

                    <div className="pop" data-pop="adlive">
                      <span className="pop__ic pop__ic--green">
                        <SparkleSvg />
                      </span>
                      <span className="pop__t">
                        <b>Kaizen Defense active</b>
                        <small>unified cloud threat visibility</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="first">
                      <span className="pop__ic pop__ic--blue">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 19V5M6 11l6-6 6 6" />
                        </svg>
                      </span>
                      <span className="pop__t">
                        <b>Talent &amp; Internships</b>
                        <small>Contract · C2H · Permanent hiring</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="fast">
                      <span className="pop__ic pop__ic--ai">
                        <SparkleSvg />
                      </span>
                      <span className="pop__t">
                        <b>Agentic AI &amp; AIOps</b>
                        <small>AI Gateway routing &amp; guardrails</small>
                      </span>
                    </div>

                    <div className="pop pop--card" data-pop="booked">
                      <span className="pop__ic pop__ic--green">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
                          <path d="M3.5 10h17M8 3v4M16 3v4" />
                        </svg>
                      </span>
                      <span className="pop__t">
                        <b>Discovery call requested</b>
                        <small>Bengaluru · 560056</small>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="story__fade" aria-hidden="true" />

        {/* BOTTOM SCRUBBING PROGRESS BARS */}
        <div className="story__progress" aria-hidden="true">
          {stepNames.map((label, idx) => (
            <button
              type="button"
              className="sp"
              data-i={idx + 1}
              key={label}
              onClick={() => jumpToStep(idx)}
            >
              <i>
                <b />
              </i>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
