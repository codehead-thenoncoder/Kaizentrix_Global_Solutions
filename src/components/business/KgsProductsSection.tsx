"use client";

/**
 * @file Business Homepage Proprietary Products Showcase
 * @module src/components/business/KgsProductsSection
 * @description Interactive showcase and modal walkthrough for KGS proprietary software platforms.
 */

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  ShieldCheck,
  Stethoscope,
  Workflow,
} from "lucide-react";
import { KGS_BUSINESS_DATA, type ProductShowcaseItem } from "./kgsBusinessData";
import { ensureGsapPlugins, lockScroll } from "./KgsMotionControllers";

function ProductIcon({ kind }: { kind: ProductShowcaseItem["visualKind"] }) {
  if (kind === "warehub") return <Boxes className="w-7 h-7 text-[#7DD3FC]" aria-hidden="true" />;
  if (kind === "kaizencare") return <Stethoscope className="w-7 h-7 text-[#A3E635]" aria-hidden="true" />;
  if (kind === "kaizendefense") return <ShieldCheck className="w-7 h-7 text-[#38BDF8]" aria-hidden="true" />;
  return <Workflow className="w-7 h-7 text-[#22D3EE]" aria-hidden="true" />;
}

function ProductMiniScreen({ kind }: { kind: ProductShowcaseItem["visualKind"] }) {
  if (kind === "warehub") {
    return (
      <div className="kgs-pcard-ui">
        <div className="kgs-pcard-ui__bar">
          <span>warehub360.kaizentrix.internal</span>
          <Boxes className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
        </div>
        <div className="kgs-pcard-ui__grid">
          <div>
            <small>INBOUND</small>
            <strong>Dock Sync</strong>
          </div>
          <div>
            <small>PUTAWAY</small>
            <strong>Live Bin Map</strong>
          </div>
          <div>
            <small>DISPATCH</small>
            <strong>Load Ready</strong>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "kaizencare") {
    return (
      <div className="kgs-pcard-ui">
        <div className="kgs-pcard-ui__bar">
          <span>kaizencare.kaizentrix.health</span>
          <Stethoscope className="w-3.5 h-3.5 text-[#A3E635]" aria-hidden="true" />
        </div>
        <div className="kgs-pcard-ui__rows">
          <div>
            <span>Video Teleconsultation</span>
            <em>Scheduled</em>
          </div>
          <div>
            <span>Doctor &amp; Patient Queue</span>
            <em>Unified</em>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "kaizendefense") {
    return (
      <div className="kgs-pcard-ui">
        <div className="kgs-pcard-ui__bar">
          <span>defense.kaizentrix.security</span>
          <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
        </div>
        <div className="kgs-pcard-ui__rows">
          <div>
            <span>Cloud Posture Monitoring</span>
            <em>Active</em>
          </div>
          <div>
            <span>Threat Triage &amp; Alerts</span>
            <em>Enforced</em>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="kgs-pcard-ui">
      <div className="kgs-pcard-ui__bar">
        <span>gateway.kaizentrix.ai</span>
        <Workflow className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
      </div>
      <div className="kgs-pcard-ui__rows">
        <div>
          <span>Unified Multi-Model API</span>
          <em>Governed</em>
        </div>
        <div>
          <span>Enterprise Policy Guardrails</span>
          <em>Connected</em>
        </div>
      </div>
    </div>
  );
}

function ProductCinemaModal({
  product,
  index,
  fromRect,
  getCardEl,
  onClose,
}: {
  product: ProductShowcaseItem;
  index: number;
  fromRect: DOMRect;
  getCardEl: () => HTMLDivElement | null;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const closingRef = useRef(false);

  const computeTargetFrame = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = Math.min(540, 0.92 * vw);
    const h = Math.min(680, 0.88 * vh);
    return {
      left: (vw - w) / 2,
      top: (vh - h) / 2,
      width: w,
      height: h,
    };
  }, []);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const cardEl = getCardEl();
    const backRect = cardEl?.getBoundingClientRect() ?? fromRect;
    const modal = modalRef.current;
    const frame = frameRef.current;
    if (!modal || !frame) {
      if (cardEl) cardEl.style.visibility = "";
      lockScroll(false);
      onClose();
      return;
    }

    gsap
      .timeline({
        onComplete: () => {
          if (cardEl) cardEl.style.visibility = "";
          lockScroll(false);
          onClose();
        },
      })
      .to(modal.querySelectorAll(".cinema__ui"), { autoAlpha: 0, duration: 0.2 }, 0)
      .to(
        frame,
        {
          left: backRect.left,
          top: backRect.top,
          width: backRect.width,
          height: backRect.height,
          borderRadius: 28,
          duration: 0.68,
          ease: "expo",
        },
        0
      )
      .to(
        modal.querySelector(".cinema__shade")!,
        { autoAlpha: 0, duration: 0.45, ease: "power1.out" },
        0.1
      );
  }, [fromRect, getCardEl, onClose]);

  useLayoutEffect(() => {
    ensureGsapPlugins();
    const cardEl = getCardEl();
    if (cardEl) cardEl.style.visibility = "hidden";
    lockScroll(true);

    const targetRect = computeTargetFrame();
    const modal = modalRef.current;
    const frame = frameRef.current;
    const ctx = gsap.context(() => {
      if (!modal || !frame) return;
      gsap.fromTo(
        modal.querySelector(".cinema__shade")!,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.55, ease: "power1.out" }
      );
      gsap.fromTo(
        frame,
        {
          left: fromRect.left,
          top: fromRect.top,
          width: fromRect.width,
          height: fromRect.height,
          borderRadius: 28,
        },
        { ...targetRect, borderRadius: 28, duration: 0.85, ease: "expo" }
      );
      gsap.fromTo(
        modal.querySelectorAll(".cinema__ui"),
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.35, stagger: 0.05 }
      );
    }, modalRef);

    closeBtnRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const onResize = () => {
      if (!closingRef.current && frameRef.current) {
        gsap.set(frameRef.current, computeTargetFrame());
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      ctx.revert();
      if (cardEl) cardEl.style.visibility = "";
      lockScroll(false);
    };
  }, [computeTargetFrame, fromRect, getCardEl, handleClose]);

  return (
    <div
      className="cinema"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} architectural showcase`}
    >
      <div className="cinema__shade" onClick={handleClose} />
      <div
        className="cinema__frame kgs-prod-modal"
        ref={frameRef}
        style={{ "--tint": product.accent } as React.CSSProperties}
      >
        <div className="cinema__blank kgs-prod-modal__body">
          <div className="flex items-center justify-between w-full">
            <span className="scard__no">{String(index + 1).padStart(2, "0")}</span>
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold text-white">
              {product.category}
            </span>
          </div>

          <div className="w-full space-y-3 text-left">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">{product.name}</h3>
              <p className="kgs-prod-modal__subtitle">
                {product.subtitle}
              </p>
            </div>

            <ProductMiniScreen kind={product.visualKind} />

            <p className="kgs-prod-modal__desc">
              {product.description}
            </p>

            <ul className="space-y-1.5 pt-1">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-xs text-white/95">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#9CE55D] shrink-0" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 flex flex-wrap gap-2.5">
              <Link
                href={product.href}
                onClick={handleClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-950 font-semibold text-xs hover:bg-slate-100 transition-colors"
              >
                <span>{product.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/business/contact"
                onClick={handleClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 border border-white/30 text-white font-semibold text-xs hover:bg-white/25 transition-colors"
              >
                Request Walkthrough
              </Link>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="cinema__close cinema__ui"
        ref={closeBtnRef}
        aria-label="Close product preview"
        onClick={handleClose}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}

export function KgsProductsSection() {
  const { productsSection } = KGS_BUSINESS_DATA;
  const products = productsSection.products;
  const count = products.length;
  const startIdx = 0;

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotFillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const deck = useRef({
    pos: startIdx,
    fan: 0,
    w: 360,
    dirty: true,
    dragging: false,
    inView: false,
    progress: 0,
    lastAmbient: 0,
  });

  const [activeIndex, setActiveIndex] = useState(startIdx);
  const [playing, setPlaying] = useState(false);
  const [modalState, setModalState] = useState<{
    index: number;
    from: DOMRect;
  } | null>(null);

  const activeRef = useRef(activeIndex);
  const playingRef = useRef(playing);
  const modalOpenRef = useRef(false);

  useEffect(() => {
    activeRef.current = activeIndex;
    deck.current.progress = 0;
  }, [activeIndex]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    modalOpenRef.current = modalState !== null;
  }, [modalState]);

  const goTo = useCallback(
    (idx: number) => {
      const wrapped = ((idx % count) + count) % count;
      gsap.to(deck.current, {
        pos: wrapped,
        duration: 0.9,
        ease: "expo",
        overwrite: true,
        onUpdate: () => {
          deck.current.dirty = true;
        },
      });
      setActiveIndex(wrapped);
    },
    [count]
  );

  useLayoutEffect(() => {
    ensureGsapPlugins();
    const sec = sectionRef.current;
    const stage = stageRef.current;
    if (!sec || !stage || !count) return;

    const state = deck.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) state.fan = 1;

    const measureCard = () => {
      const first = cardRefs.current[0];
      if (first) state.w = first.offsetWidth;
      state.dirty = true;
    };

    const layoutCards = () => {
      const w = state.w;
      const mid = (count - 1) / 2;
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const delta = (i - state.pos) * state.fan;
        const dist = Math.abs(delta);
        const tx =
          Math.sign(delta) *
          (Math.min(dist, 1) * w * 0.78 + Math.max(dist - 1, 0) * w * 0.44);
        const tz = -(145 * Math.min(dist, 3));
        const ry = -(34 * Math.max(-1, Math.min(1, delta)));
        const rz = (1 - state.fan) * (i - mid) * 3.2;
        const ty = (1 - state.fan) * 38;
        const sc = 1 - 0.06 * Math.min(dist, 3) - (1 - state.fan) * 0.12;

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(
          2
        )}deg) scale(${sc.toFixed(4)})`;
        el.style.zIndex = String(100 - Math.round(10 * Math.abs(i - state.pos)));
        el.style.setProperty("--dim", (0.55 * Math.min(dist, 1.5)).toFixed(3));
        const isAct =
          Math.abs(i - state.pos) < 0.5 && state.fan > 0.55 ? "1" : "0";
        if (el.dataset.active !== isAct) el.dataset.active = isAct;
      }
    };

    let lastTime = performance.now();
    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      if (state.dirty) {
        layoutCards();
        state.dirty = false;
      }
      if (!state.inView) return;

      const canvas = ambientCanvasRef.current;
      if (canvas && now - state.lastAmbient >= 160) {
        state.lastAmbient = now;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const cur = activeRef.current;
          const grad = ctx.createRadialGradient(
            canvas.width / 2,
            0.35 * canvas.height,
            0,
            canvas.width / 2,
            canvas.height / 2,
            0.7 * canvas.height
          );
          grad.addColorStop(0, products[cur % count].accent);
          grad.addColorStop(1, "#000");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
      }

      const cur = activeRef.current;
      const auto =
        playingRef.current &&
        !state.dragging &&
        !modalOpenRef.current &&
        !reduced &&
        state.fan > 0.9;
      if (auto) {
        state.progress += dt / 6.5;
        if (state.progress >= 1) {
          state.progress = 0;
          goTo(cur + 1);
        }
      }
      const fillEl = dotFillRefs.current[cur];
      if (fillEl) {
        fillEl.style.transform = `scaleX(${Math.min(1, state.progress).toFixed(3)})`;
      }
    };

    measureCard();
    layoutCards();
    gsap.ticker.add(tick);
    window.addEventListener("resize", measureCard);

    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.to(state, {
          fan: 1,
          ease: "power2.out",
          onUpdate: () => {
            state.dirty = true;
          },
          scrollTrigger: {
            trigger: stage,
            start: "top 95%",
            end: "top 38%",
            scrub: true,
          },
        });
      }
      ScrollTrigger.create({
        trigger: sec,
        start: "top 80%",
        end: "bottom 20%",
        onToggle: (self) => {
          state.inView = self.isActive;
        },
      });
    }, sec);

    let downX = 0,
      startPos = 0,
      travel = 0,
      lastX = 0,
      lastMove = 0,
      vel = 0,
      activePtr = -1;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if ((e.target as HTMLElement)?.closest("button, a")) return;
      activePtr = e.pointerId;
      downX = lastX = e.clientX;
      startPos = state.pos;
      travel = 0;
      vel = 0;
      lastMove = performance.now();
      state.dragging = true;
      gsap.killTweensOf(state, "pos");
      stage.classList.add("is-dragging");
    };

    const onMove = (e: PointerEvent) => {
      if (!state.dragging || e.pointerId !== activePtr) return;
      const dx = e.clientX - downX;
      travel = Math.max(travel, Math.abs(dx));
      if (travel > 6 && !stage.hasPointerCapture(activePtr)) {
        try {
          stage.setPointerCapture(activePtr);
        } catch {}
      }
      const now = performance.now();
      const stepX = e.clientX - lastX;
      if (now > lastMove) vel = 0.6 * vel + (stepX / (now - lastMove)) * 0.4;
      lastX = e.clientX;
      lastMove = now;

      let p = startPos - dx / (0.8 * state.w);
      if (p < 0) p *= 0.35;
      if (p > count - 1) p = count - 1 + (p - (count - 1)) * 0.35;
      state.pos = p;
      state.dirty = true;
    };

    const onUp = (e: PointerEvent) => {
      if (!state.dragging || e.pointerId !== activePtr) return;
      state.dragging = false;
      stage.classList.remove("is-dragging");

      if (travel <= 6) {
        const cardEl = (e.target as HTMLElement)?.closest(
          ".scard"
        ) as HTMLDivElement | null;
        const idx = cardEl ? Number(cardEl.dataset.index) : -1;
        if (idx >= 0 && cardEl) {
          if (idx !== activeRef.current) goTo(idx);
          setModalState({ index: idx, from: cardEl.getBoundingClientRect() });
        } else {
          goTo(Math.round(state.pos));
        }
        return;
      }

      const throwDelta = Math.max(-1.2, Math.min(1.2, -(0.42 * vel)));
      goTo(Math.max(0, Math.min(count - 1, Math.round(state.pos + throwDelta))));
    };

    const onCancel = (e: PointerEvent) => {
      if (!state.dragging || e.pointerId !== activePtr) return;
      state.dragging = false;
      stage.classList.remove("is-dragging");
      goTo(Math.max(0, Math.min(count - 1, Math.round(state.pos))));
    };

    let wheelAcc = 0,
      lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= 1.2 * Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel > 260) wheelAcc = 0;
      lastWheel = now;
      wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 70) {
        goTo(
          Math.max(0, Math.min(count - 1, activeRef.current + Math.sign(wheelAcc)))
        );
        wheelAcc = -(400 * Math.sign(wheelAcc));
      }
    };

    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    stage.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", measureCard);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      stage.removeEventListener("wheel", onWheel);
      ctx.revert();
    };
  }, [count, goTo, products]);

  const activeProduct = products[activeIndex];

  return (
    <section
      id="work"
      className="stories kgs-prod-deck"
      data-theme="light"
      ref={sectionRef}
      aria-labelledby="work-title"
    >
      <div className="wrap">
        <header className="shead">
          <div className="shead__copy">
            <p className="t-eyebrow" data-reveal="">
              {productsSection.eyebrow}
            </p>
            <h2 className="t-headline" id="work-title" data-split="">
              {productsSection.title}
            </h2>
          </div>
          <p className="t-intro stories__lede" data-reveal="">
            {productsSection.intro}
          </p>
        </header>
      </div>

      {/* 3D Stacked / Fanned Interactive Product Stage */}
      <div
        className="stories__stage kgs-prod-deck__stage"
        ref={stageRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="KGS Product Showcase"
      >
        <canvas
          className="stories__ambient"
          ref={ambientCanvasRef}
          width={18}
          height={32}
          aria-hidden="true"
        />

        {products.map((prod, idx) => (
          <div
            key={prod.id}
            className="scard kgs-pcard"
            data-index={idx}
            data-active="0"
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{ "--tint": prod.accent } as React.CSSProperties}
            role="button"
            tabIndex={idx === activeIndex ? 0 : -1}
            aria-label={`${prod.name}: ${prod.subtitle}. Inspect product preview`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setModalState({
                  index: idx,
                  from: e.currentTarget.getBoundingClientRect(),
                });
              } else if (e.key === "ArrowRight") {
                goTo(Math.min(count - 1, activeIndex + 1));
              } else if (e.key === "ArrowLeft") {
                goTo(Math.max(0, activeIndex - 1));
              }
            }}
          >
            <div className="kgs-pcard__inner">
              <div className="kgs-pcard__top">
                <span className="kgs-pcard__cat">{prod.category}</span>
                <span className="kgs-pcard__index">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="kgs-pcard__hero">
                <div className="kgs-pcard__icon-box">
                  <ProductIcon kind={prod.visualKind} />
                </div>
                <h3 className="kgs-pcard__name">{prod.name}</h3>
                <p className="kgs-pcard__subtitle">{prod.subtitle}</p>
              </div>

              <div className="kgs-pcard__foot">
                <span>View product details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="stories__paddle stories__paddle--prev"
          aria-label="Previous product"
          disabled={activeIndex === 0}
          onClick={() => goTo(activeIndex - 1)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 5l-7 7 7 7" />
          </svg>
        </button>

        <button
          type="button"
          className="stories__paddle stories__paddle--next"
          aria-label="Next product"
          disabled={activeIndex === count - 1}
          onClick={() => goTo(activeIndex + 1)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.5 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Active Product Summary + Dot Controls */}
      <div className="wrap stories__foot">
        <div className="stories__caption" aria-live="polite" key={activeIndex}>
          <p className="stories__quote">
            {activeProduct.name}: {activeProduct.description}
          </p>
          <p className="stories__who">
            {activeProduct.category} <span>· {activeProduct.subtitle}</span>
          </p>
        </div>

        <div className="stories__controls">
          <div className="dotnav" role="tablist" aria-label="Choose a product">
            {products.map((prod, idx) => (
              <button
                key={prod.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={prod.name}
                className={idx === activeIndex ? "dotnav__dot is-active" : "dotnav__dot"}
                onClick={() => goTo(idx)}
              >
                <span
                  ref={(el) => {
                    dotFillRefs.current[idx] = el;
                  }}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="stories__toggle"
            aria-label={playing ? "Pause autoplay" : "Play autoplay"}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <rect x="6.5" y="5" width="3.6" height="14" rx="1.2" />
                <rect x="13.9" y="5" width="3.6" height="14" rx="1.2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M8 5.2v13.6a.7.7 0 0 0 1.06.6l11-6.8a.7.7 0 0 0 0-1.2l-11-6.8A.7.7 0 0 0 8 5.2z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {modalState &&
        typeof document !== "undefined" &&
        createPortal(
          <ProductCinemaModal
            product={products[modalState.index]}
            index={modalState.index}
            fromRect={modalState.from}
            getCardEl={() => cardRefs.current[modalState.index]}
            onClose={() => setModalState(null)}
          />,
          document.body
        )}
    </section>
  );
}
