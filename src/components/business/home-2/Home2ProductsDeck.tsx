"use client";

/**
 * @file Business Home-2 Products Deck
 * @module src/components/business/home-2/Home2ProductsDeck
 * @description Reserved alternate product deck section.
 */

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Stethoscope,
  Workflow,
  X,
} from "lucide-react";
import { ensureGsapPlugins, lockScroll } from "../KgsMotionControllers";
import {
  HOME2_PRODUCTS,
  HOME2_PRODUCTS_DECK,
  type Home2ProductId,
  type Home2ProductItem,
} from "./home2Data";
import { Home2ProductSandbox } from "./Home2ProductSandboxes";

function ProductIcon({ kind }: { kind: Home2ProductItem["visualKind"] }) {
  if (kind === "warehub")
    return <Boxes className="w-7 h-7 text-[#7DD3FC]" strokeWidth={1.75} aria-hidden="true" />;
  if (kind === "kaizencare")
    return <Stethoscope className="w-7 h-7 text-[#7DD3FC]" strokeWidth={1.75} aria-hidden="true" />;
  if (kind === "kaizendefense")
    return <ShieldCheck className="w-7 h-7 text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />;
  return <Workflow className="w-7 h-7 text-[#7DD3FC]" strokeWidth={1.75} aria-hidden="true" />;
}

function ProductCinemaModal({
  product,
  index,
  fromRect,
  getCardEl,
  returnFocusEl,
  onClose,
}: {
  product: Home2ProductItem;
  index: number;
  fromRect: DOMRect;
  getCardEl: () => HTMLDivElement | null;
  returnFocusEl: HTMLElement | null;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const closingRef = useRef(false);
  const handedOffToDialogRef = useRef(false);

  const computeTargetFrame = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = Math.min(720, 0.94 * vw);
    const h = Math.min(620, 0.9 * vh);
    return {
      left: (vw - w) / 2,
      top: Math.max(20, (vh - h) / 2),
      width: w,
      height: h,
    };
  }, []);

  const handleClose = useCallback(
    (handoffToContact = false) => {
      if (closingRef.current) return;
      closingRef.current = true;
      if (handoffToContact) handedOffToDialogRef.current = true;

      const cardEl = getCardEl();
      const backRect = cardEl?.getBoundingClientRect() ?? fromRect;
      const modal = modalRef.current;
      const frame = frameRef.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const finish = () => {
        if (cardEl) cardEl.style.visibility = "";
        if (!handedOffToDialogRef.current) {
          lockScroll(false);
          returnFocusEl?.focus({ preventScroll: true });
        }
        onClose();
      };

      if (!modal || !frame || reduced || handoffToContact) {
        finish();
        return;
      }

      gsap
        .timeline({ onComplete: finish })
        .to(modal.querySelectorAll(".cinema__ui"), { autoAlpha: 0, duration: 0.16 }, 0)
        .to(
          frame,
          {
            left: backRect.left,
            top: backRect.top,
            width: backRect.width,
            height: backRect.height,
            borderRadius: 24,
            duration: 0.56,
            ease: "expo",
          },
          0
        )
        .to(
          modal.querySelector(".cinema__shade")!,
          { autoAlpha: 0, duration: 0.36, ease: "power1.out" },
          0.06
        );
    },
    [fromRect, getCardEl, onClose, returnFocusEl]
  );

  useLayoutEffect(() => {
    ensureGsapPlugins();
    const cardEl = getCardEl();
    if (cardEl) cardEl.style.visibility = "hidden";
    lockScroll(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetRect = computeTargetFrame();
    const modal = modalRef.current;
    const frame = frameRef.current;

    const ctx = gsap.context(() => {
      if (!modal || !frame) return;
      if (reduced) {
        gsap.set(modal.querySelector(".cinema__shade")!, { autoAlpha: 1 });
        gsap.set(frame, { ...targetRect, borderRadius: 24 });
        gsap.set(modal.querySelectorAll(".cinema__ui"), { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        modal.querySelector(".cinema__shade")!,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.4, ease: "power1.out" }
      );
      gsap.fromTo(
        frame,
        {
          left: fromRect.left,
          top: fromRect.top,
          width: fromRect.width,
          height: fromRect.height,
          borderRadius: 24,
        },
        { ...targetRect, borderRadius: 24, duration: 0.68, ease: "expo" }
      );
      gsap.fromTo(
        modal.querySelectorAll(".cinema__ui"),
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.36, delay: 0.2, stagger: 0.04 }
      );
    }, modalRef);

    closeBtnRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose(false);
        return;
      }
      if (e.key === "Tab" && modal) {
        const focusables = Array.from(
          modal.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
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
      if (!handedOffToDialogRef.current) {
        lockScroll(false);
      }
    };
  }, [computeTargetFrame, fromRect, getCardEl, handleClose]);

  return (
    <div
      className="cinema"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="h2-modal-title"
    >
      <div className="cinema__shade" onClick={() => handleClose(false)} />
      <div
        className="cinema__frame kgs-prod-modal h2-cinema-modal"
        ref={frameRef}
        style={{ "--tint": product.accent } as React.CSSProperties}
      >
        <div className="cinema__blank kgs-prod-modal__body h2-modal-inner">
          <div className="flex items-center justify-between w-full gap-2">
            <div className="flex items-center gap-2.5">
              <span className="scard__no">{String(index + 1).padStart(2, "0")}</span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold text-white">
                {product.category}
              </span>
            </div>

            <button
              type="button"
              ref={closeBtnRef}
              aria-label="Close product preview"
              onClick={() => handleClose(false)}
              className="cinema__ui w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center text-white transition-colors shrink-0"
            >
              <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="w-full space-y-3.5 text-left">
            <div>
              <h3 id="h2-modal-title" className="text-xl sm:text-2xl font-bold text-white">
                {product.name}
              </h3>
              <p className="kgs-prod-modal__subtitle">{product.subtitle}</p>
            </div>

            <Home2ProductSandbox productId={product.id} />

            <p className="kgs-prod-modal__desc">{product.description}</p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-xs text-white">
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#9CE55D] shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <Link
                href={product.detailHref}
                onClick={() => handleClose(false)}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#162038] font-semibold text-xs hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <button
                type="button"
                data-contact="true"
                onClick={() => handleClose(true)}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#09152E]/80 border border-white/45 text-white font-semibold text-xs hover:bg-[#09152E] transition-colors whitespace-nowrap"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Home2ProductsDeckProps {
  externalSelectedId: Home2ProductId | null;
}

export function Home2ProductsDeck({ externalSelectedId }: Home2ProductsDeckProps) {
  const products = HOME2_PRODUCTS;
  const count = products.length;

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const deck = useRef({
    pos: 0,
    fan: 0,
    w: 360,
    dirty: true,
    dragging: false,
    inView: false,
    lastAmbient: 0,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalState, setModalState] = useState<{
    index: number;
    from: DOMRect;
    triggerEl: HTMLElement | null;
  } | null>(null);

  const activeRef = useRef(activeIndex);
  useEffect(() => {
    activeRef.current = activeIndex;
  }, [activeIndex]);

  const goTo = useCallback(
    (idx: number) => {
      const wrapped = ((idx % count) + count) % count;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.killTweensOf(deck.current, "pos");
        deck.current.pos = wrapped;
        deck.current.dirty = true;
      } else {
        gsap.to(deck.current, {
          pos: wrapped,
          duration: 0.78,
          ease: "expo",
          overwrite: true,
          onUpdate: () => {
            deck.current.dirty = true;
          },
        });
      }
      setActiveIndex(wrapped);
    },
    [count]
  );

  useEffect(() => {
    if (!externalSelectedId) return;
    const targetIdx = products.findIndex((p) => p.id === externalSelectedId);
    if (targetIdx >= 0) {
      goTo(targetIdx);
    }
  }, [externalSelectedId, goTo, products]);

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
          (Math.min(dist, 1) * w * 0.8 + Math.max(dist - 1, 0) * w * 0.44);
        const tz = -(150 * Math.min(dist, 3));
        const ry = -(32 * Math.max(-1, Math.min(1, delta)));
        const rz = (1 - state.fan) * (i - mid) * 3.0;
        const ty = (1 - state.fan) * 34;
        const sc = 1 - 0.07 * Math.min(dist, 3) - (1 - state.fan) * 0.12;

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(
          2
        )}deg) scale(${sc.toFixed(4)})`;
        el.style.zIndex = String(100 - Math.round(10 * Math.abs(i - state.pos)));
        const isAct =
          Math.abs(i - state.pos) < 0.5 && state.fan > 0.55 ? "1" : "0";
        if (el.dataset.active !== isAct) el.dataset.active = isAct;
      }
    };

    const tick = () => {
      const now = performance.now();
      if (state.dirty) {
        layoutCards();
        state.dirty = false;
      }
      if (!state.inView) return;

      const canvas = ambientCanvasRef.current;
      if (canvas && now - state.lastAmbient >= 180) {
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
            end: "top 40%",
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
          if (idx !== activeRef.current) {
            goTo(idx);
          } else {
            setModalState({
              index: idx,
              from: cardEl.getBoundingClientRect(),
              triggerEl: cardEl,
            });
          }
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

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % count;
    else if (e.key === "ArrowLeft") next = (idx - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else return;
    e.preventDefault();
    goTo(next);
    document.getElementById(`h2-deck-tab-${products[next].id}`)?.focus();
  };

  return (
    <section
      id="work"
      className="stories kgs-prod-deck h2-products-section"
      data-theme="light"
      ref={sectionRef}
      aria-labelledby="h2-work-title"
    >
      <div className="wrap">
        <header className="h2-shead-stack">
          <h2 className="t-headline h2-visible-heading" id="h2-work-title">
            {HOME2_PRODUCTS_DECK.title}
          </h2>
          <p className="t-intro stories__lede">{HOME2_PRODUCTS_DECK.intro}</p>
        </header>

        <div
          className="kgs-prod-deck__tabs"
          role="tablist"
          aria-label="Select software platform"
        >
          {products.map((prod, idx) => (
            <button
              key={prod.id}
              id={`h2-deck-tab-${prod.id}`}
              type="button"
              role="tab"
              tabIndex={idx === activeIndex ? 0 : -1}
              aria-selected={idx === activeIndex}
              aria-controls="h2-deck-panel"
              onClick={() => goTo(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`kgs-prod-deck__tab min-h-[44px] ${
                idx === activeIndex ? "is-active" : ""
              }`}
            >
              <span>{prod.code}</span>
              <strong>{prod.name}</strong>
            </button>
          ))}
        </div>
      </div>

      {/* 3D Stacked / Fanned Interactive Product Stage */}
      <div
        id="h2-deck-panel"
        className="stories__stage kgs-prod-deck__stage"
        ref={stageRef}
        role="tabpanel"
        aria-labelledby={`h2-deck-tab-${activeProduct.id}`}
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
            className="scard kgs-pcard h2-pcard"
            data-index={idx}
            data-active="0"
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{ "--tint": prod.accent } as React.CSSProperties}
            role="button"
            tabIndex={idx === activeIndex ? 0 : -1}
            aria-label={
              idx === activeIndex
                ? `${prod.name}: ${prod.subtitle}. Open interactive product sandbox`
                : `Bring ${prod.name} to front`
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (idx !== activeIndex) {
                  goTo(idx);
                } else {
                  setModalState({
                    index: idx,
                    from: e.currentTarget.getBoundingClientRect(),
                    triggerEl: e.currentTarget,
                  });
                }
              } else if (e.key === "ArrowRight") {
                goTo(Math.min(count - 1, activeIndex + 1));
              } else if (e.key === "ArrowLeft") {
                goTo(Math.max(0, activeIndex - 1));
              }
            }}
          >
            <div className="kgs-pcard__media" aria-hidden="true">
              <Image
                src={prod.visualImage}
                alt=""
                fill
                sizes="(max-width: 768px) 82vw, 420px"
                className="object-cover"
              />
            </div>

            <div className="kgs-pcard__inner">
              <div className="kgs-pcard__top">
                <span className="kgs-pcard__cat">{prod.category}</span>
                <span className="kgs-pcard__index">{prod.code}</span>
              </div>

              <div className="kgs-pcard__hero">
                <div className="kgs-pcard__icon-box">
                  <ProductIcon kind={prod.visualKind} />
                </div>
                <h3 className="kgs-pcard__name">{prod.name}</h3>
                <p className="kgs-pcard__subtitle">{prod.subtitle}</p>
                <p className="kgs-pcard-ui__hint">{prod.workflowFlow.join(" · ")}</p>
              </div>

              <div className="kgs-pcard__foot">
                <span>Open interactive sandbox</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="stories__paddle stories__paddle--prev min-w-[44px] min-h-[44px]"
          aria-label="Previous product"
          disabled={activeIndex === 0}
          onClick={() => goTo(activeIndex - 1)}
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="stories__paddle stories__paddle--next min-w-[44px] min-h-[44px]"
          aria-label="Next product"
          disabled={activeIndex === count - 1}
          onClick={() => goTo(activeIndex + 1)}
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      {/* Problem -> Outcome Summary Bar + Direct Sandbox Trigger */}
      <div className="wrap h2-deck-summary">
        <div className="h2-deck-summary__copy" aria-live="polite">
          <span className="h2-deck-summary__k">
            {activeProduct.name} · {activeProduct.category}
          </span>
          <p className="h2-deck-summary__problem">{activeProduct.problemSolved}</p>
          <p className="h2-deck-summary__outcome">{activeProduct.outcomeSummary}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            const cardEl = cardRefs.current[activeIndex];
            if (cardEl) {
              setModalState({
                index: activeIndex,
                from: cardEl.getBoundingClientRect(),
                triggerEl: cardEl,
              });
            }
          }}
          className="btn min-h-[44px] whitespace-nowrap shrink-0"
        >
          <span>Launch Sandbox</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {modalState &&
        typeof document !== "undefined" &&
        createPortal(
          <ProductCinemaModal
            product={products[modalState.index]}
            index={modalState.index}
            fromRect={modalState.from}
            getCardEl={() => cardRefs.current[modalState.index]}
            returnFocusEl={modalState.triggerEl}
            onClose={() => setModalState(null)}
          />,
          document.body
        )}
    </section>
  );
}
