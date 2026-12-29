"use client";

/**
 * @file Business Homepage 7-Step Competency Stage
 * @module src/components/business/KgsCompetencyStage
 * @description Scroll-driven GSAP stage presenting all 7 KGS Core and Other Competencies.
 */

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KGS_BUSINESS_DATA } from "./kgsBusinessData";
import { ensureGsapPlugins, smoothScrollTo } from "./KgsMotionControllers";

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

// One smooth scroll step per competency across all 7 competencies (3 Core + 4 Other)
const TOTAL_UNITS = 8.95;

const SEGMENTS: Record<string, [number, number]> = {
  s1: [0, 0.80],
  toS2: [0.80, 1.00],
  s2: [1.00, 1.80],
  toS3: [1.80, 2.00],
  s3: [2.00, 2.80],
  toS4: [2.80, 3.00],
  s4: [3.00, 3.80],
  toS5: [3.80, 4.00],
  s5: [4.00, 4.80],
  toS6: [4.80, 5.00],
  s6: [5.00, 5.80],
  toS7: [5.80, 6.00],
  s7: [6.00, 6.80],
  toSys: [6.80, 7.20],
  sys: [7.20, 7.95],
  toRes: [7.95, 8.25],
  res: [8.25, 8.80],
  end: [8.80, TOTAL_UNITS],
};

const SEGMENT_KEYS = Object.keys(SEGMENTS);
const midOf = (k: string) => (SEGMENTS[k][0] + SEGMENTS[k][1]) / 2;

const MARK_UNITS = {
  light: midOf("toS2"),
  secondary: midOf("toS7"),
};

const STEP_BANDS: [number, number, number][] = [
  [1, 0, midOf("toS2")],
  [2, midOf("toS2"), midOf("toS3")],
  [3, midOf("toS3"), midOf("toS4")],
  [4, midOf("toS4"), midOf("toS5")],
  [5, midOf("toS5"), midOf("toS6")],
  [6, midOf("toS6"), midOf("toS7")],
  [7, midOf("toS7"), midOf("toSys")],
];

const REDUCED_STOPS = [
  { at: 0, until: midOf("toS2") },
  { at: SEGMENTS.s2[1] - 0.02, until: midOf("toS3") },
  { at: SEGMENTS.s3[1] - 0.02, until: midOf("toS4") },
  { at: SEGMENTS.s4[1] - 0.02, until: midOf("toS5") },
  { at: SEGMENTS.s5[1] - 0.02, until: midOf("toS6") },
  { at: SEGMENTS.s6[1] - 0.02, until: midOf("toS7") },
  { at: SEGMENTS.s7[1] - 0.02, until: midOf("toSys") },
  { at: SEGMENTS.sys[1] - 0.02, until: midOf("toRes") },
  { at: TOTAL_UNITS, until: Infinity },
];

const WHITE_GLOW = "rgba(255, 255, 255, 0.95)";
const GLOW_COLORS: Record<string, string> = {
  s1: WHITE_GLOW,
  s2: WHITE_GLOW,
  s3: WHITE_GLOW,
  s4: WHITE_GLOW,
  s5: WHITE_GLOW,
  s6: WHITE_GLOW,
  s7: "rgba(56, 189, 248, 0.18)",
  res: "rgba(114, 192, 44, 0.22)",
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function renderStrongCopy(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? <strong key={i}>{part}</strong> : part
  );
}

// Micro SVG Icons inside Phone / Monitor UIs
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

const CheckBadgeSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const SparkleSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5c.5 4.6 2.3 7.6 7.5 9.5-5.2 1.9-7 4.9-7.5 9.5-.5-4.6-2.3-7.6-7.5-9.5 5.2-1.9 7-4.9 7.5-9.5Z" />
  </svg>
);

const CodeSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const CloudSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z" />
  </svg>
);

const ShieldSvg = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
  </svg>
);

const CompetencyVisualCard = ({
  imageSrc,
  badge,
  title,
  chips,
  tone = "dark",
}: {
  imageSrc: string;
  badge: string;
  title: string;
  chips: string[];
  tone?: "dark" | "light";
}) => (
  <div className={`kgs-vis kgs-vis--${tone}`}>
    <img src={imageSrc} alt="" className="kgs-vis__img" />
    <div className="kgs-vis__scrim" />
    <div className="kgs-vis__top">
      <span className="kgs-vis__badge">
        <i />
        {badge}
      </span>
    </div>
    <div className="kgs-vis__hud">
      <p className="kgs-vis__title">{title}</p>
      <div className="kgs-vis__chips">
        {chips.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </div>
  </div>
);

export function KgsCompetencyStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { steps, system, result, stepNames } = KGS_BUSINESS_DATA;

  const jumpToStep = (stepIndex: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const total = sec.offsetHeight - window.innerHeight;
    if (total <= 0) return;
    const targetUnits = [
      0.04,
      SEGMENTS.s2[0] + 0.18,
      SEGMENTS.s3[0] + 0.18,
      SEGMENTS.s4[0] + 0.18,
      SEGMENTS.s5[0] + 0.18,
      SEGMENTS.s6[0] + 0.18,
      SEGMENTS.s7[0] + 0.18,
    ][stepIndex];
    const targetY = sec.offsetTop + (targetUnits / TOTAL_UNITS) * total;
    smoothScrollTo(targetY, { duration: 0.9 });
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
        const mover = root.querySelector<HTMLElement>(".ph-mover");
        const phone = root.querySelector<HTMLElement>(".ph");
        const face = root.querySelector<HTMLElement>(".ph__face");

        if (!stage || !device || !mover || !phone || !face) return;

        // 3D Device Pose & Real-Time Facet Lighting Renderer
        const pose = { x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0 };
        const edges = Array.from(phone.querySelectorAll<HTMLElement>(".ph__edge"));
        const edgeNormals = PHONE_EDGES.map((e) => [
          Math.sin(e.a * DEG2RAD),
          -Math.cos(e.a * DEG2RAD),
          0,
        ]);
        let lastPoseKey = "";

        const renderPhone = () => {
          const key = `${pose.x.toFixed(1)}|${pose.y.toFixed(1)}|${pose.s.toFixed(4)}|${pose.rx.toFixed(2)}|${pose.ry.toFixed(2)}|${pose.rz.toFixed(2)}`;
          if (key === lastPoseKey) return;
          lastPoseKey = key;

          mover.style.transform = `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px, 0) scale(${pose.s.toFixed(4)})`;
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
        const powerScreen = root.querySelector<HTMLElement>(".ph__power")!;
        const monStand = root.querySelector<HTMLElement>(".mon-stand");
        const frameParts = [
          ...qAll(".ph__edge"),
          root.querySelector<HTMLElement>(".ph__frame")!,
          root.querySelector<HTMLElement>(".ph__island")!,
          root.querySelector<HTMLElement>(".ph__glare")!,
          root.querySelector<HTMLElement>(".ph-shadow")!,
          ...(monStand ? [monStand] : []),
          glowEl,
        ];

        root.classList.toggle("is-reduced", reduce);

        const calcCenterCoords = () => {
          const sw = stage.clientWidth;
          const sh = stage.clientHeight;
          const dx = device.offsetLeft + device.offsetWidth / 2;
          const dy = device.offsetTop + device.offsetHeight / 2;
          return {
            centerX: sw / 2 - dx,
            centerY: (wide ? 0.58 : 0.575) * sh - dy,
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
          s1: { rx: 3.5 * amp, ry: -12 * amp },
          s1d: { rx: 2.5 * amp, ry: -7 * amp },
          s2: { rx: 3 * amp, ry: 11 * amp },
          s2d: { rx: 2 * amp, ry: 6 * amp },
          s3: { rx: 3 * amp, ry: -11 * amp },
          s3d: { rx: 2 * amp, ry: -6 * amp },
          s4: { rx: 2 * amp, ry: 11 * amp },
          s4d: { rx: 2 * amp, ry: 6 * amp },
          s5: { rx: 3 * amp, ry: -10 * amp },
          s5d: { rx: 2 * amp, ry: -5 * amp },
          s6: { rx: 2 * amp, ry: 11 * amp },
          s6d: { rx: 2 * amp, ry: 6 * amp },
          s7: { rx: 1 * amp, ry: 0 },
          s7d: { rx: 1 * amp, ry: -5 * amp },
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

        // Initial State: Step 1 immediately ready & visible right below the Hero section
        gsap.set(beatChildren("s1"), { autoAlpha: 1, y: 0 });
        gsap.set(
          [
            ...beatChildren("s2"),
            ...beatChildren("s3"),
            ...beatChildren("s4"),
            ...beatChildren("s5"),
            ...beatChildren("s6"),
            ...beatChildren("s7"),
            ...beatChildren("res"),
            ...sysChildren,
            capY,
            siriEl,
            flowEl,
          ],
          { autoAlpha: 0 }
        );
        gsap.set([progressEl, capC], { autoAlpha: 1 });
        gsap.set(bars, { scaleX: 0 });
        gsap.set(qAll(".scr-wrap"), { autoAlpha: 0 });
        gsap.set(scrEl("site"), { autoAlpha: 1 });
        gsap.set(powerScreen, { autoAlpha: 0 });
        gsap.set(qAll(".pop"), { autoAlpha: 0, "--pz": 0 });
        gsap.set(glowEl, { "--glow": GLOW_COLORS.s1 });
        gsap.set(frameParts, { autoAlpha: 1 });

        const visImg = (name: string) =>
          root.querySelector<HTMLElement>(`.scr-wrap[data-s="${name}"] .kgs-vis__img`);
        const visHud = (name: string) =>
          root.querySelector<HTMLElement>(`.scr-wrap[data-s="${name}"] .kgs-vis__hud`);

        ["data", "search", "ads", "infra", "ad", "chat"].forEach((name) => {
          const img = visImg(name);
          const hud = visHud(name);
          if (img) gsap.set(img, { scale: 1.04 });
          if (hud) gsap.set(hud, { autoAlpha: 0, y: 12 });
        });
        const siteImg = visImg("site");
        if (siteImg) gsap.set(siteImg, { scale: 1.02 });

        const lockSlots = qAll(".lk__slot");
        gsap.set(lockSlots, { autoAlpha: 0, "--rise": 1, "--slot": 0 });

        // 7-screen Horizontal Fan-Out Renderer (3 Core + 4 Other Competencies)
        const fanScreens = ["site", "data", "search", "ads", "infra", "ad", "chat"].map(scrEl);
        const fanLabels = fanScreens.map(
          (s) => s.querySelector<HTMLElement>(".scr__label")!
        );
        const fanState = { p: 0, o: wide ? 3 : 0 };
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
            const stagger = wide ? 0.045 * Math.abs(i - 3) : 0;
            const prog = fanEase(
              clamp01((fanState.p - stagger) / (1 - 0.14 * (wide ? 1 : 0)))
            );

            let tx: number, tz: number, rotY: number, sc: number;
            if (wide) {
              tx = 11.4 * off;
              tz = -(5.5 * Math.pow(dist, 1.2));
              rotY = -(12 * off);
              sc = 0.50;
            } else {
              tx = sign * (12.0 * Math.min(dist, 1) + 4.2 * Math.max(0, dist - 1));
              tz = -(10 * Math.min(dist, 2));
              rotY = -(48 * Math.max(-1, Math.min(1, off)));
              sc = 0.48;
            }

            el.style.transform = `translate3d(${(tx * prog).toFixed(3)}em, 0, ${(tz * prog).toFixed(3)}em) rotateY(${(rotY * prog).toFixed(2)}deg) scale(${(1 + (sc - 1) * prog).toFixed(4)})`;
            const lblOp =
              clamp01((fanState.p - 0.72) / 0.28) *
              (wide ? 1 : clamp01(1 - 1.6 * dist));
            fanLabels[i].style.opacity = lblOp.toFixed(3);
          }
        };

        // Master Scrubbed GSAP Timeline (TOTAL_UNITS)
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

        const swapScreen = (fromName: string, toName: string, at: number, dur = 0.16) => {
          tweenAlpha(scrEl(fromName), 1, 0, at, dur);
          tweenAlpha(scrEl(toName), 0, 1, at, dur);
        };

        const revealVisual = (name: string, at: number, end: number) => {
          const img = visImg(name);
          const hud = visHud(name);
          if (img) {
            tl.fromTo(
              img,
              { scale: 1.04 },
              { scale: 1, duration: end - at, ease: "power1.out", immediateRender: false },
              at
            );
          }
          if (hud) {
            tl.fromTo(
              hud,
              { autoAlpha: 0, y: 12 },
              { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out", immediateRender: false },
              at + 0.05
            );
          }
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

        const tweenGlow = (from: string, to: string, at: number, end: number) =>
          tweenVar(glowEl, "--glow", GLOW_COLORS[from], GLOW_COLORS[to], at, end, "power1.inOut");

        const fillBar = (idx: number, at: number, end: number) =>
          tl.fromTo(
            bars[idx],
            { scaleX: 0 },
            { scaleX: 1, duration: end - at, ease: "none", immediateRender: false },
            at
          );

        // === STEP 1 (CORE 01: SOFTWARE & PRODUCTS — 1 CLEAN SCROLL) ===
        fillBar(0, 0.02, SEGMENTS.s1[1]);
        tweenPose(POSES.s1, POSES.s1d, 0.08, SEGMENTS.s1[1], "none");
        if (siteImg) {
          tl.fromTo(siteImg, { scale: 1.02 }, { scale: 1, duration: 0.72, ease: "none", immediateRender: false }, 0.05);
        }
        popIn("enquiry", 0.16, 0.1);
        popOut("enquiry", SEGMENTS.toS2[0], 0.08);
        beatOut(beatChildren("s1"), SEGMENTS.toS2[0], 0.14);

        // === STEP 2 (CORE 02: DATA ENGINEERING) ===
        swapScreen("site", "data", SEGMENTS.toS2[0], 0.12);
        tweenPose(POSES.s1d, POSES.s2, SEGMENTS.toS2[0], SEGMENTS.toS2[1]);
        tweenGlow("s1", "s2", SEGMENTS.toS2[0], SEGMENTS.toS2[1]);
        beatIn(beatChildren("s2"), SEGMENTS.toS2[0] + 0.08, 0.18);
        fillBar(1, SEGMENTS.s2[0], SEGMENTS.s2[1]);
        tweenPose(POSES.s2, POSES.s2d, SEGMENTS.s2[0], SEGMENTS.s2[1], "none");
        revealVisual("data", SEGMENTS.toS2[0] + 0.08, SEGMENTS.s2[1]);
        popIn("data", SEGMENTS.s2[0] + 0.16, 0.1);
        popOut("data", SEGMENTS.toS3[0], 0.08);
        beatOut(beatChildren("s2"), SEGMENTS.toS3[0], 0.14);

        // === STEP 3 (CORE 03: AI & ML) ===
        swapScreen("data", "search", SEGMENTS.toS3[0], 0.12);
        tweenPose(POSES.s2d, POSES.s3, SEGMENTS.toS3[0], SEGMENTS.toS3[1]);
        tweenGlow("s2", "s3", SEGMENTS.toS3[0], SEGMENTS.toS3[1]);
        beatIn(beatChildren("s3"), SEGMENTS.toS3[0] + 0.08, 0.18);
        fillBar(2, SEGMENTS.s3[0], SEGMENTS.s3[1]);
        tweenPose(POSES.s3, POSES.s3d, SEGMENTS.s3[0], SEGMENTS.s3[1], "none");
        revealVisual("search", SEGMENTS.toS3[0] + 0.08, SEGMENTS.s3[1]);
        popIn("rank", SEGMENTS.s3[0] + 0.16, 0.1);
        popOut("rank", SEGMENTS.toS4[0], 0.08);
        beatOut(beatChildren("s3"), SEGMENTS.toS4[0], 0.14);

        // === STEP 4 (OTHER 04: CLOUD & DEVOPS) ===
        swapScreen("search", "ads", SEGMENTS.toS4[0], 0.12);
        tweenPose(POSES.s3d, POSES.s4, SEGMENTS.toS4[0], SEGMENTS.toS4[1]);
        tweenGlow("s3", "s4", SEGMENTS.toS4[0], SEGMENTS.toS4[1]);
        beatIn(beatChildren("s4"), SEGMENTS.toS4[0] + 0.08, 0.18);
        fillBar(3, SEGMENTS.s4[0], SEGMENTS.s4[1]);
        tweenPose(POSES.s4, POSES.s4d, SEGMENTS.s4[0], SEGMENTS.s4[1], "none");
        revealVisual("ads", SEGMENTS.toS4[0] + 0.08, SEGMENTS.s4[1]);
        popIn("first", SEGMENTS.s4[0] + 0.16, 0.1);
        popOut("first", SEGMENTS.toS5[0], 0.08);
        beatOut(beatChildren("s4"), SEGMENTS.toS5[0], 0.14);

        // === STEP 5 (OTHER 05: IT INFRASTRUCTURE MANAGEMENT) ===
        swapScreen("ads", "infra", SEGMENTS.toS5[0], 0.12);
        tweenPose(POSES.s4d, POSES.s5, SEGMENTS.toS5[0], SEGMENTS.toS5[1]);
        tweenGlow("s4", "s5", SEGMENTS.toS5[0], SEGMENTS.toS5[1]);
        beatIn(beatChildren("s5"), SEGMENTS.toS5[0] + 0.08, 0.18);
        fillBar(4, SEGMENTS.s5[0], SEGMENTS.s5[1]);
        tweenPose(POSES.s5, POSES.s5d, SEGMENTS.s5[0], SEGMENTS.s5[1], "none");
        revealVisual("infra", SEGMENTS.toS5[0] + 0.08, SEGMENTS.s5[1]);
        popIn("noc", SEGMENTS.s5[0] + 0.16, 0.1);
        popOut("noc", SEGMENTS.toS6[0], 0.08);
        beatOut(beatChildren("s5"), SEGMENTS.toS6[0], 0.14);

        // === STEP 6 (OTHER 06: CYBERSECURITY) ===
        swapScreen("infra", "ad", SEGMENTS.toS6[0], 0.12);
        tweenPose(POSES.s5d, POSES.s6, SEGMENTS.toS6[0], SEGMENTS.toS6[1]);
        tweenGlow("s5", "s6", SEGMENTS.toS6[0], SEGMENTS.toS6[1]);
        beatIn(beatChildren("s6"), SEGMENTS.toS6[0] + 0.08, 0.18);
        fillBar(5, SEGMENTS.s6[0], SEGMENTS.s6[1]);
        tweenPose(POSES.s6, POSES.s6d, SEGMENTS.s6[0], SEGMENTS.s6[1], "none");
        revealVisual("ad", SEGMENTS.toS6[0] + 0.08, SEGMENTS.s6[1]);
        popIn("adlive", SEGMENTS.s6[0] + 0.16, 0.1);
        popOut("adlive", SEGMENTS.toS7[0], 0.08);
        beatOut(beatChildren("s6"), SEGMENTS.toS7[0], 0.14);

        // === STEP 7 (OTHER 07: IT CONSULTING SERVICES) ===
        swapScreen("ad", "chat", SEGMENTS.toS7[0], 0.12);
        tweenPose(POSES.s6d, POSES.s7, SEGMENTS.toS7[0], SEGMENTS.toS7[1]);
        tweenGlow("s6", "s7", SEGMENTS.toS7[0], SEGMENTS.toS7[1]);
        tweenAlpha(siriEl, 0, 1, SEGMENTS.toS7[0] + 0.06, 0.14);
        beatIn(beatChildren("s7"), SEGMENTS.toS7[0] + 0.08, 0.18);
        fillBar(6, SEGMENTS.s7[0], SEGMENTS.s7[1]);
        tweenPose(POSES.s7, POSES.s7d, SEGMENTS.s7[0], SEGMENTS.s7[1], "none");
        revealVisual("chat", SEGMENTS.toS7[0] + 0.08, SEGMENTS.s7[1]);
        popIn("fast", SEGMENTS.s7[0] + 0.14, 0.1);
        popOut("fast", SEGMENTS.s7[0] + 0.44, 0.08);
        popIn("booked", SEGMENTS.s7[0] + 0.48, 0.1);
        popOut("booked", SEGMENTS.toSys[0], 0.08);
        beatOut(beatChildren("s7"), SEGMENTS.toSys[0], 0.14);

        // === SYSTEM OVERVIEW 7-SCREEN FAN-OUT ===
        tweenAlpha(progressEl, 1, 0, SEGMENTS.toSys[0], 0.12);
        tweenAlpha(capC, 1, 0, SEGMENTS.toSys[0], 0.08);
        tweenAlpha(siriEl, 1, 0, SEGMENTS.toSys[0], 0.1);
        tweenPose(POSES.s7d, POSES.sys, SEGMENTS.toSys[0], SEGMENTS.toSys[1]);
        tweenAlpha(frameParts, 1, 0, SEGMENTS.toSys[0] + 0.14, 0.1);
        tweenAlpha(fadeEl, 1, 0, SEGMENTS.toSys[0] + 0.14, 0.1);
        tweenAlpha([scrEl("site"), scrEl("data"), scrEl("search"), scrEl("ads"), scrEl("infra"), scrEl("ad")], 0, 1, SEGMENTS.toSys[0] + 0.16, 0.04);
        tl.fromTo(fanState, { p: 0 }, { p: 1, duration: 0.25, ease: "power3.inOut", immediateRender: false }, SEGMENTS.toSys[0] + 0.16);
        beatIn(sysChildren, SEGMENTS.sys[0] - 0.06, 0.18);
        tweenAlpha(flowEl, 0, 1, SEGMENTS.sys[0], 0.12);
        tweenPose(POSES.sys, POSES.sysd, SEGMENTS.sys[0], SEGMENTS.sys[1], "none");
        if (!wide) {
          tl.fromTo(fanState, { o: 0 }, { o: 6, duration: 0.65, ease: "power1.inOut", immediateRender: false }, SEGMENTS.sys[0] + 0.05);
        }

        // === RESULTS 360° SUMMARY SCREEN ===
        tweenAlpha(flowEl, 1, 0, SEGMENTS.toRes[0], 0.08);
        beatOut(sysChildren, SEGMENTS.toRes[0], 0.14);
        tl.fromTo(fanState, { p: 1 }, { p: 0, duration: 0.22, ease: "power3.inOut", immediateRender: false }, SEGMENTS.toRes[0] + 0.04);
        tweenVar(glowEl, "--glow", GLOW_COLORS.s7, GLOW_COLORS.res, SEGMENTS.toRes[0], SEGMENTS.toRes[1], "none");
        tweenAlpha(frameParts, 0, 1, SEGMENTS.toRes[0] + 0.12, 0.1);
        tweenAlpha(fadeEl, 0, 1, SEGMENTS.toRes[0] + 0.12, 0.1);
        tweenAlpha(
          [scrEl("site"), scrEl("data"), scrEl("search"), scrEl("ads"), scrEl("infra"), scrEl("ad"), scrEl("chat")],
          1,
          0,
          SEGMENTS.toRes[0] + 0.16,
          0.06
        );
        tweenAlpha(scrEl("lock"), 0, 1, SEGMENTS.toRes[0] + 0.15, 0.1);
        tweenPose(POSES.sysd, POSES.res, SEGMENTS.toRes[0] + 0.08, SEGMENTS.toRes[1]);
        tweenAlpha(capY, 0, 1, SEGMENTS.toRes[1], 0.12);
        beatIn(beatChildren("res"), SEGMENTS.res[0] - 0.04, 0.18);
        tweenPose(POSES.res, POSES.resd, SEGMENTS.res[0], SEGMENTS.end[1], "none");

        [SEGMENTS.res[0] + 0.08, SEGMENTS.res[0] + 0.16, SEGMENTS.res[0] + 0.24, SEGMENTS.res[0] + 0.32].forEach((tAt, idx) => {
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
        tl.set({}, {}, TOTAL_UNITS);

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
            tl.progress(REDUCED_STOPS[idx].at / TOTAL_UNITS);
          }
        };

        Object.assign(pose, resolvePose(POSES.s1));

        const st = ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          animation: reduce ? undefined : tl,
          scrub: !reduce && (finePointer ? true : 0.4),
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const u = TOTAL_UNITS * self.progress;
            updateDatasets(u);
            if (reduce) snapReduced(u);
          },
          onRefresh: (self) => {
            const u = TOTAL_UNITS * self.progress;
            updateDatasets(u);
            if (reduce) {
              lastReducedStop = -1;
              snapReduced(u);
            }
            if (tl.progress() < 1e-4) {
              Object.assign(pose, resolvePose(POSES.s1));
            }
          },
        });

        const tickerTick = () => {
          renderPhone();
          renderFan();
        };
        gsap.ticker.add(tickerTick);

        renderPhone();
        renderFan();
        updateDatasets(0);

        return () => {
          gsap.ticker.remove(tickerTick);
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
          delete stage.dataset.live;
          delete stage.dataset.step;
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="how"
      className="story"
      data-theme="warm"
      ref={sectionRef}
      style={{ "--units": TOTAL_UNITS } as React.CSSProperties}
      aria-label="Core and Other Capabilities"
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
        data-theme="secondary"
        style={{ "--u": MARK_UNITS.secondary } as React.CSSProperties}
        aria-hidden="true"
      />

      <div className="story__stage" data-live="s1" data-step="1">
        {/* ACCESSIBLE SCREEN-READER SEMANTIC SUMMARY */}
        <div className="vh">
          <h2>Core and Other Capabilities</h2>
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

        {/* 7 CONNECTED COMPETENCY BEATS + RESULT BEAT */}
        <div className="story__copy">
          {steps.map((s) => (
            <div className="beat" data-beat={s.id} key={s.id} aria-hidden="true">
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
              <a href="#work" className="btn btn--lg">
                {result.cta}
              </a>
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

        {/* DESKTOP MONITOR / MOBILE 3D TITANIUM PHONE HARDWARE WITH 7 INTERNAL SCREENS */}
        <div className="story__device" aria-hidden="true">
          <p className="story__caption">
            <span className="cap cap--c">Competency visual</span>
            <span className="cap cap--y">360° architecture overview</span>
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
                  {/* SCREEN 1: SOFTWARE & PRODUCTS (.site) */}
                  <div className="scr-wrap" data-s="site">
                    <div className="scr scr--site" data-ui="dark" style={{ "--i": 0 } as React.CSSProperties}>
                      <CompetencyVisualCard
                        imageSrc="/images/competencies/software-product.jpg"
                        badge="Software & Product Development"
                        title="Ware Hub 360, Kaizen Care & Custom Apps"
                        chips={["Web & SaaS", "Enterprise APIs", "Quality Assurance"]}
                      />
                    </div>
                    <p className="scr__label">
                      <b>1</b>
                      {system.labels[0]}
                    </p>
                  </div>

                  {/* SCREEN 2: DATA ENGINEERING (.data) */}
                  <div className="scr-wrap" data-s="data">
                    <div className="scr scr--data" data-ui="dark" style={{ "--i": 1 } as React.CSSProperties}>
                      <CompetencyVisualCard
                        imageSrc="/images/competencies/data-ai-gateway.jpg"
                        badge="Data Engineering"
                        title="Data Pipelines, Warehouses & Live Dashboards"
                        chips={["Snowflake & BigQuery", "Data Pipelines", "BI Reporting"]}
                      />
                    </div>
                    <p className="scr__label">
                      <b>2</b>
                      {system.labels[1]}
                    </p>
                  </div>

                  {/* SCREEN 3: ARTIFICIAL INTELLIGENCE & ML (.search) */}
                  <div className="scr-wrap" data-s="search">
                    <div className="scr scr--search" data-ui="dark" style={{ "--i": 2 } as React.CSSProperties}>
                      <CompetencyVisualCard
                        imageSrc="/images/services/hero-engineering.jpg"
                        badge="AI & Machine Learning"
                        title="Smart Automation & Governed AI Gateway"
                        chips={["AI Workflows", "Model Routing", "Safe Guardrails"]}
                      />
                    </div>
                    <p className="scr__label">
                      <b>3</b>
                      {system.labels[2]}
                    </p>
                  </div>

                  {/* SCREEN 4: CLOUD & DEVOPS (.ads) */}
                  <div className="scr-wrap" data-s="ads">
                    <div className="scr scr--ads" data-ui="dark" style={{ "--i": 3 } as React.CSSProperties}>
                      <CompetencyVisualCard
                        imageSrc="/images/competencies/cloud-devops-infra.jpg"
                        badge="Cloud & DevOps"
                        title="Cloud Setups & Smooth Deployments"
                        chips={["AWS · Azure · GCP", "Automation", "Zero-Downtime"]}
                      />
                    </div>
                    <p className="scr__label">
                      <b>4</b>
                      {system.labels[3]}
                    </p>
                  </div>

                  {/* SCREEN 5: IT INFRASTRUCTURE MANAGEMENT (.infra) */}
                  <div className="scr-wrap" data-s="infra">
                    <div className="scr scr--infra" data-ui="dark" style={{ "--i": 4 } as React.CSSProperties}>
                      <CompetencyVisualCard
                        imageSrc="/images/services/managed-noc.jpg"
                        badge="IT Infrastructure Management"
                        title="24/7 Server, Network & Cloud Monitoring"
                        chips={["24/7 Support", "System Health", "Fast Triage"]}
                      />
                    </div>
                    <p className="scr__label">
                      <b>5</b>
                      {system.labels[4]}
                    </p>
                  </div>

                  {/* SCREEN 6: CYBERSECURITY (.ad) */}
                  <div className="scr-wrap" data-s="ad">
                    <div className="scr scr--ad" data-ui="dark" style={{ "--i": 5 } as React.CSSProperties}>
                      <CompetencyVisualCard
                        imageSrc="/images/competencies/cybersecurity-defense.jpg"
                        badge="Cybersecurity"
                        title="Threat Checks & Kaizen Defense"
                        chips={["Risk Testing", "Cloud Security", "Compliance"]}
                      />
                    </div>
                    <p className="scr__label">
                      <b>6</b>
                      {system.labels[5]}
                    </p>
                  </div>

                  {/* SCREEN 7: IT CONSULTING SERVICES (.chat) */}
                  <div className="scr-wrap" data-s="chat">
                    <div className="scr scr--chat" data-ui="light" style={{ "--i": 6 } as React.CSSProperties}>
                      <CompetencyVisualCard
                        imageSrc="/images/services/engineering-pod.jpg"
                        badge="IT Consulting Services"
                        title="System Upgrades & Tech Advisory"
                        chips={["Tech Roadmaps", "Cloud Planning", "Delivery Guidance"]}
                      />
                    </div>
                    <p className="scr__label">
                      <b>7</b>
                      {system.labels[6]}
                    </p>
                  </div>

                  {/* SCREEN 8: 360° ENTERPRISE ARCHITECTURE MATRIX (.lk) */}
                  <div className="scr-wrap" data-s="lock">
                    <div className="scr scr--lock" data-ui="dark" style={{ "--i": 7 } as React.CSSProperties}>
                      <div className="lk">
                        <div className="lk__wall" />
                        <StatusBar time="" tone="light" />
                        <div className="lk__head">
                          <p className="lk__date">KAIZENTRIX GLOBAL SOLUTIONS</p>
                          <p className="lk__time">360°</p>
                          <p className="lk__sub">3 Core &amp; 4 Other Competencies Connected</p>
                        </div>

                        <div className="lk__stack">
                          {[
                            { n: 1, kind: "wa", app: "Core 01", when: "Products", title: "Software & Product Development", body: "SaaS, APIs, Ware Hub 360 & Kaizen Care", ic: <CodeSvg /> },
                            { n: 2, kind: "ig", app: "Core 02 & 03", when: "Data & AI", title: "Data Engineering & AI / ML", body: "Snowflake, BigQuery, BI & AI Gateway", ic: <SparkleSvg /> },
                            { n: 3, kind: "web", app: "Other 04 & 05", when: "Cloud & Infra", title: "Cloud, DevOps & IT Infrastructure Management", body: "AWS, Azure, GCP & 24/7 NOC Operations", ic: <CloudSvg /> },
                            { n: 4, kind: "sec", app: "Other 06 & 07", when: "Security & Advisory", title: "Cybersecurity & IT Consulting", body: "Kaizen Defense, Roadmaps & Architecture Audits", ic: <ShieldSvg /> },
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

                        <div className="lk__dock kgs-lk-metrics">
                          <div><b>11+ Yrs</b><small>Expertise</small></div>
                          <div><b>896+</b><small>Clients</small></div>
                          <div><b>17</b><small>Markets</small></div>
                          <div><b>3 + 4</b><small>Competencies</small></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* OVERLAY LAYERS: DYNAMIC ISLAND / CAMERA DOT, SIRI RING, GLARE, POWER CURTAIN */}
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
                        <CodeSvg />
                      </span>
                      <span className="pop__t">
                        <b>Software &amp; APIs</b>
                        <small>Discovery · UX · Architecture · QA</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="live">
                      <span className="pop__ic pop__ic--green">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="pop__t">
                        <b>Release shipped</b>
                        <small>Ware Hub 360 &amp; Kaizen Care</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="data">
                      <span className="pop__ic pop__ic--blue">
                        <SparkleSvg />
                      </span>
                      <span className="pop__t">
                        <b>Data pipelines live</b>
                        <small>Snowflake · BigQuery · ETL · BI</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="rank">
                      <span className="pop__ic pop__ic--rank">AI</span>
                      <span className="pop__t">
                        <b>AI Gateway governed</b>
                        <small>Agentic AI · AIOps · Routing</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="first">
                      <span className="pop__ic pop__ic--blue">
                        <CloudSvg />
                      </span>
                      <span className="pop__t">
                        <b>Multi-Cloud CI/CD</b>
                        <small>AWS · Azure · GCP · IaC</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="noc">
                      <span className="pop__ic pop__ic--green">
                        <CloudSvg />
                      </span>
                      <span className="pop__t">
                        <b>24/7 Infra Management</b>
                        <small>Hybrid Ops · Continuous NOC</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="adlive">
                      <span className="pop__ic pop__ic--green">
                        <ShieldSvg />
                      </span>
                      <span className="pop__t">
                        <b>Kaizen Defense active</b>
                        <small>Zero-trust · continuous triage</small>
                      </span>
                    </div>

                    <div className="pop" data-pop="fast">
                      <span className="pop__ic pop__ic--ai">
                        <SparkleSvg />
                      </span>
                      <span className="pop__t">
                        <b>IT Consulting &amp; Advisory</b>
                        <small>Roadmaps · Cloud Economics</small>
                      </span>
                    </div>

                    <div className="pop pop--card" data-pop="booked">
                      <span className="pop__ic pop__ic--green">
                        <CheckBadgeSvg />
                      </span>
                      <span className="pop__t">
                        <b>Platforms ready below</b>
                        <small>Ware Hub 360 · Kaizen Care · Defense · AI</small>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Studio Display Desktop Monitor Stand */}
              <div className="mon-stand" aria-hidden="true">
                <div className="mon-stand__neck" />
                <div className="mon-stand__base" />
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
