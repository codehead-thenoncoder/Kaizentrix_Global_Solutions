"use client";

import React, { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { KGS_SVAYAM_DATA, type CapabilityPillar } from "./svayamBusinessData";
import { ensureGsapPlugins, smoothScrollTo } from "./SvayamControllers";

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

const CAP_ICONS: Record<
  CapabilityPillar["iconKey"],
  React.ComponentType<{ className?: string }>
> = {
  code: Code2,
  briefcase: Briefcase,
  database: Database,
  shield: ShieldCheck,
  brain: BrainCircuit,
  cloud: Cloud,
};

// Distinct subtle 3D poses cycled as user scrolls through the 6 capabilities
const CAP_POSES = [
  { rx: 3.5, ry: -10, rz: 0 },
  { rx: 2.0, ry: -4, rz: 0.4 },
  { rx: 4.0, ry: 5, rz: -0.3 },
  { rx: 1.5, ry: -9, rz: 0.2 },
  { rx: 3.5, ry: 7, rz: -0.4 },
  { rx: 2.5, ry: -6, rz: 0 },
];

export function KgsWhyWeExistSection() {
  const { whyWeExist } = KGS_SVAYAM_DATA;
  const caps = whyWeExist.capabilities;
  const count = caps.length;

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);
  const faceRef = useRef<HTMLDivElement | null>(null);
  const screenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIdxRef = useRef(0);

  const jumpToCapability = useCallback(
    (idx: number) => {
      const runway = runwayRef.current;
      if (!runway) {
        setActiveIndex(idx);
        return;
      }
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, runway.offsetHeight - window.innerHeight);
      if (scrollable <= 10) {
        setActiveIndex(idx);
        return;
      }
      const stepCenterProgress = (idx + 0.48) / count;
      const targetY = runwayTop + stepCenterProgress * scrollable;
      smoothScrollTo(targetY, { duration: 1.0 });
    },
    [count]
  );

  useLayoutEffect(() => {
    ensureGsapPlugins();
    const runway = runwayRef.current;
    const stage = stageRef.current;
    const phone = phoneRef.current;
    const face = faceRef.current;
    if (!runway || !stage || !phone || !face) return;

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
        const edges = Array.from(phone.querySelectorAll<HTMLElement>(".ph__edge"));
        const edgeNormals = PHONE_EDGES.map((e) => [
          Math.sin(e.a * DEG2RAD),
          -Math.cos(e.a * DEG2RAD),
          0,
        ]);

        const amp = wide ? 1 : 0.45;
        const pose = {
          rx: CAP_POSES[0].rx * amp,
          ry: CAP_POSES[0].ry * amp,
          rz: CAP_POSES[0].rz * amp,
        };
        let lastKey = "";

        const renderHardware = () => {
          const key = `${pose.rx.toFixed(2)}|${pose.ry.toFixed(2)}|${pose.rz.toFixed(2)}`;
          if (key === lastKey) return;
          lastKey = key;

          phone.style.transform = `rotateZ(${pose.rz.toFixed(
            2
          )}deg) rotateY(${pose.ry.toFixed(2)}deg) rotateX(${pose.rx.toFixed(2)}deg)`;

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
              0.14 +
                0.5 *
                  Math.max(
                    0,
                    nx * LIGHT_KEY[0] + ny * LIGHT_KEY[1] + nz * LIGHT_KEY[2]
                  ) +
                0.76 *
                  Math.pow(
                    Math.max(
                      0,
                      nx * LIGHT_HALF[0] +
                        ny * LIGHT_HALF[1] +
                        nz * LIGHT_HALF[2]
                    ),
                    24
                  )
            );
            edges[i].style.setProperty("--lum", lum.toFixed(3));
          }

          face.style.setProperty(
            "--sheen",
            `${(132 + 2.2 * pose.ry - 1.2 * pose.rx).toFixed(1)}deg`
          );
          face.style.setProperty(
            "--glare",
            `${(52 - 2.0 * pose.ry + 0.8 * pose.rx).toFixed(1)}%`
          );
        };

        // Screen crossfade & subtle vertical layer glide helper
        const applyProgress = (progress: number) => {
          const clamped = Math.max(0, Math.min(0.9999, progress));
          const f = clamped * count; // 0 .. 6
          const idx = Math.min(count - 1, Math.floor(f));
          const localProgress = f - idx;

          if (idx !== activeIdxRef.current) {
            activeIdxRef.current = idx;
            setActiveIndex(idx);
          }

          // Smoothly interpolate hardware 3D pose between current & next step
          const curPose = CAP_POSES[idx] ?? CAP_POSES[0];
          const nextPose = CAP_POSES[Math.min(count - 1, idx + 1)] ?? curPose;
          const poseBlend = Math.min(1, Math.max(0, (localProgress - 0.65) / 0.35));
          pose.rx =
            (curPose.rx + (nextPose.rx - curPose.rx) * poseBlend) * amp;
          pose.ry =
            (curPose.ry + (nextPose.ry - curPose.ry) * poseBlend) * amp;
          pose.rz =
            (curPose.rz + (nextPose.rz - curPose.rz) * poseBlend) * amp;

          // Crossfade hardware screens smoothly & reverse cleanly when scrolling up
          screenRefs.current.forEach((scr, i) => {
            if (!scr) return;
            const isActive = i === idx;
            scr.style.opacity = isActive ? "1" : "0";
            scr.style.visibility = isActive ? "visible" : "hidden";
            scr.style.pointerEvents = isActive ? "auto" : "none";
          });

          // Fill horizontal progress bars
          barRefs.current.forEach((bar, i) => {
            if (!bar) return;
            let fill = 0;
            if (i < idx) fill = 1;
            else if (i === idx) fill = localProgress;
            bar.style.transform = `scaleX(${fill.toFixed(3)})`;
          });

          renderHardware();
        };

        if (reduce) {
          applyProgress(0);
          return;
        }

        const st = ScrollTrigger.create({
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            applyProgress(self.progress);
          },
          onRefresh: (self) => {
            applyProgress(self.progress);
          },
        });

        applyProgress(st.progress);

        return () => {
          st.kill();
          phone.style.transform = "";
          edges.forEach((el) => el.style.removeProperty("--lum"));
        };
      }
    );

    return () => mm.revert();
  }, [count]);

  const edges = useMemo(() => PHONE_EDGES, []);
  const activeCap = caps[activeIndex] ?? caps[0];

  return (
    <section
      id="how"
      className="kgs-why section"
      data-theme="warm"
      aria-labelledby="kgs-why-heading"
    >
      {/* Top Editorial Problem-Statement Band */}
      <div className="wrap kgs-why__intro-band">
        <div className="kgs-why__header">
          <div className="kgs-why__intro-col">
            <p className="t-eyebrow" data-reveal="">
              {whyWeExist.eyebrow}
            </p>
            <h2 id="kgs-why-heading" className="t-section kgs-why__title" data-split="">
              {whyWeExist.title}
            </h2>
            <p className="kgs-why__lede" data-reveal="">
              {whyWeExist.intro}
            </p>
          </div>

          <div className="kgs-why__challenges" data-reveal="">
            {whyWeExist.challenges.map((ch) => (
              <div key={ch.label} className="kgs-why__challenge-row">
                <h3>{ch.label}</h3>
                <p>{ch.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll-Driven Pinned 6-Capability Desktop Monitor <-> Mobile Smartphone Runway */}
      <div className="kgs-cap-runway" ref={runwayRef}>
        <div className="kgs-cap-sticky" ref={stageRef}>
          <div className="wrap kgs-cap-sticky__grid">
            {/* LEFT COLUMN: Active Progressive Capability Narrative & Index */}
            <div className="kgs-cap-sticky__left">
              <div className="kgs-cap-sticky__railhead">
                <p className="t-eyebrow">Six Connected Capabilities</p>
                <span className="kgs-cap-sticky__counter">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>

              {/* All 6 Capability Steps — Progressive Scroll Active Marker + Jump */}
              <div
                className="kgs-cap-rail"
                role="tablist"
                aria-label="Core engineering capabilities"
              >
                {caps.map((cap, idx) => {
                  const Icon = CAP_ICONS[cap.iconKey];
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`kgs-cap-rail__item${isActive ? " is-active" : ""}`}
                      onClick={() => jumpToCapability(idx)}
                    >
                      <span className="kgs-cap-rail__num">{cap.num}</span>
                      <span className="kgs-cap-rail__icon" aria-hidden="true">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="kgs-cap-rail__title">{cap.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Capability Narrative Details */}
              <div
                className="kgs-cap-sticky__detail"
                key={activeCap.id}
                aria-live="polite"
              >
                <p className="kgs-cap-sticky__bridge">
                  {activeCap.challengeSolved}
                </p>
                <h3 className="kgs-cap-sticky__active-title">
                  {activeCap.title}
                </h3>
                <p className="kgs-cap-sticky__desc">{activeCap.description}</p>
                <div className="kgs-cap-sticky__meta">
                  <ul className="kgs-cap-sticky__tags">
                    {activeCap.outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                  <Link href="/business/services" className="kgs-why__cap-link">
                    <span>Explore Service Catalog</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Responsive Hardware Monitor (Desktop) <-> Smartphone (Mobile) */}
            <div className="kgs-cap-sticky__right">
              <div className="kgs-device-slot">
                <div className="ph-mover">
                  <div
                    className="ph-glow"
                    style={
                      {
                        "--glow": `${activeCap.deviceUi.accent}24`,
                      } as React.CSSProperties
                    }
                  />
                  <div className="ph-shadow" />

                  <div className="ph" ref={phoneRef}>
                    {edges.map((edge, idx) => (
                      <i
                        key={idx}
                        className={
                          edge.btn
                            ? "ph__edge ph__edge--btn ph__edge--mob"
                            : "ph__edge ph__edge--mob"
                        }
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

                    <div className="ph__face" ref={faceRef}>
                      <div className="ph__frame" />
                      <div className="ph__screen">
                        {caps.map((cap, idx) => {
                          const CapIcon = CAP_ICONS[cap.iconKey];
                          return (
                            <div
                              key={cap.id}
                              ref={(el) => {
                                screenRefs.current[idx] = el;
                              }}
                              className="kgs-dev-screen"
                              style={{
                                opacity: idx === 0 ? 1 : 0,
                                visibility: idx === 0 ? "visible" : "hidden",
                              }}
                              aria-hidden={idx !== activeIndex}
                            >
                              <div className="kgs-dev-ui">
                                <div
                                  className="kgs-dev-ui__statusbar only-mob"
                                  aria-hidden="true"
                                >
                                  <span>KGS</span>
                                  <span className="kgs-dev-ui__sig">
                                    {cap.num} · LIVE
                                  </span>
                                </div>

                                <header className="kgs-dev-ui__chrome">
                                  <div
                                    className="kgs-dev-ui__dots only-desk"
                                    aria-hidden="true"
                                  >
                                    <i />
                                    <i />
                                    <i />
                                  </div>
                                  <span className="kgs-dev-ui__url">
                                    <Lock
                                      className="w-2.5 h-2.5 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>{cap.deviceUi.url}</span>
                                  </span>
                                  <span
                                    className="kgs-dev-ui__pill"
                                    style={{
                                      backgroundColor: cap.deviceUi.accent,
                                    }}
                                  >
                                    {cap.num}
                                  </span>
                                </header>

                                <div className="kgs-dev-ui__canvas">
                                  <div
                                    className="kgs-dev-ui__banner"
                                    style={
                                      {
                                        "--cap-accent": cap.deviceUi.accent,
                                      } as React.CSSProperties
                                    }
                                  >
                                    <div className="kgs-dev-ui__banner-head">
                                      <span className="kgs-dev-ui__appicon">
                                        <CapIcon className="w-4 h-4" />
                                      </span>
                                      <div>
                                        <small>{cap.deviceUi.appName}</small>
                                        <h4>{cap.title}</h4>
                                      </div>
                                    </div>
                                    <p className="kgs-dev-ui__subline">
                                      {cap.deviceUi.headline}
                                    </p>
                                  </div>

                                  <p className="kgs-dev-ui__desc">
                                    {cap.description}
                                  </p>

                                  <div className="kgs-dev-ui__modules">
                                    {cap.deviceUi.modules.map((mod) => (
                                      <div
                                        key={mod.title}
                                        className="kgs-dev-ui__mod"
                                      >
                                        <div className="kgs-dev-ui__mod-top">
                                          <strong>{mod.title}</strong>
                                          <span>
                                            <CheckCircle2
                                              className="w-3 h-3"
                                              aria-hidden="true"
                                            />
                                            {mod.state}
                                          </span>
                                        </div>
                                        <small>{mod.detail}</small>
                                      </div>
                                    ))}
                                  </div>

                                  <div className="kgs-dev-ui__foot">
                                    <div className="kgs-dev-ui__tags">
                                      {cap.outcomes.map((o) => (
                                        <span key={o}>{o}</span>
                                      ))}
                                    </div>
                                    <Link
                                      href="/business/contact"
                                      className="kgs-dev-ui__cta"
                                    >
                                      Discuss Scope &rarr;
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <i className="ph__island" aria-hidden="true" />
                      <div className="ph__glare" aria-hidden="true" />
                    </div>

                    {/* Desktop Studio Monitor Brushed Aluminum Stand (hidden automatically on mobile!) */}
                    <div className="mon-stand only-desk" aria-hidden="true">
                      <div className="mon-stand__neck" />
                      <div className="mon-stand__base" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Scroll Progress Bar Pills */}
              <div className="kgs-cap-progress" aria-label="Scroll progress across capabilities">
                {caps.map((cap, idx) => (
                  <button
                    key={cap.id}
                    type="button"
                    className={`kgs-cap-progress__pill${
                      idx === activeIndex ? " is-active" : ""
                    }`}
                    onClick={() => jumpToCapability(idx)}
                    aria-label={`Jump to capability ${idx + 1}: ${cap.title}`}
                  >
                    <i>
                      <b
                        ref={(el) => {
                          barRefs.current[idx] = el;
                        }}
                      />
                    </i>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
