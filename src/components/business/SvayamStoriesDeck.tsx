"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KGS_SVAYAM_DATA } from "./svayamBusinessData";
import { ensureGsapPlugins, lockScroll } from "./SvayamControllers";

interface StoryItem {
  id: string;
  tint: string;
  name: string;
  role: string;
  metric: string;
  quote: string;
}

function StoryCinemaModal({
  story,
  index,
  fromRect,
  getCardEl,
  onClose,
}: {
  story: StoryItem;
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
    const ratio = 9 / 16;
    let h = Math.min(0.84 * vh, 760);
    let w = Math.max(h * ratio, Math.min(420, 0.9 * vw));
    if (w > 0.92 * vw) {
      w = 0.92 * vw;
      h = w / ratio;
    }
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
    const card = getCardEl();
    const backRect = card?.getBoundingClientRect() ?? fromRect;
    const modal = modalRef.current;
    const frame = frameRef.current;
    if (!modal || !frame) {
      if (card) card.style.visibility = "";
      lockScroll(false);
      onClose();
      return;
    }

    gsap
      .timeline({
        onComplete: () => {
          if (card) card.style.visibility = "";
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
          duration: 0.7,
          ease: "expo",
        },
        0
      )
      .to(modal.querySelector(".cinema__shade")!, { autoAlpha: 0, duration: 0.5, ease: "power1.out" }, 0.1);
  }, [fromRect, getCardEl, onClose]);

  useLayoutEffect(() => {
    ensureGsapPlugins();
    const card = getCardEl();
    if (card) card.style.visibility = "hidden";
    lockScroll(true);

    const targetRect = computeTargetFrame();
    const modal = modalRef.current;
    const frame = frameRef.current;
    const ctx = gsap.context(() => {
      if (!modal || !frame) return;
      gsap.fromTo(
        modal.querySelector(".cinema__shade")!,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.6, ease: "power1.out" }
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
        { ...targetRect, borderRadius: 30, duration: 0.95, ease: "expo" }
      );
      gsap.fromTo(
        modal.querySelectorAll(".cinema__ui"),
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.45, stagger: 0.05 }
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
      if (card) card.style.visibility = "";
      lockScroll(false);
    };
  }, [computeTargetFrame, fromRect, getCardEl, handleClose]);

  return (
    <div
      className="cinema"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${story.name} enterprise case briefing`}
    >
      <div className="cinema__shade" onClick={handleClose} />
      <div
        className="cinema__frame"
        ref={frameRef}
        style={{ "--tint": story.tint } as React.CSSProperties}
      >
        <div className="cinema__blank">
          <span className="scard__no">{String(index + 1).padStart(2, "0")}</span>
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-mono font-bold text-[#72C02C]">
            {story.metric}
          </span>
          <p>{story.quote}</p>
          <div className="pt-2">
            <Link
              href="/business/services"
              onClick={handleClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-950 font-semibold text-xs hover:bg-slate-100 transition-colors"
            >
              Explore Services &amp; Capabilities &rarr;
            </Link>
          </div>
        </div>

        <div className="cinema__bar cinema__ui">
          <div className="cinema__who">
            <strong>{story.name}</strong>
            <span>{story.role}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="cinema__close cinema__ui"
        ref={closeBtnRef}
        aria-label="Close briefing"
        onClick={handleClose}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}

export function SvayamStoriesDeck() {
  const stories = KGS_SVAYAM_DATA.stories;
  const count = stories.length;
  const startIdx = Math.floor((count - 1) / 2);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotFillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const deck = useRef({
    pos: startIdx,
    fan: 0,
    w: 280,
    dirty: true,
    dragging: false,
    inView: false,
    progress: 0,
    lastAmbient: 0,
  });

  const [activeIndex, setActiveIndex] = useState(startIdx);
  const [playing, setPlaying] = useState(true);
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
        duration: 0.95,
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
          (Math.min(dist, 1) * w * 0.82 + Math.max(dist - 1, 0) * w * 0.46);
        const tz = -(150 * Math.min(dist, 3));
        const ry = -(40 * Math.max(-1, Math.min(1, delta)));
        const rz = (1 - state.fan) * (i - mid) * 3.4;
        const ty = (1 - state.fan) * 46;
        const sc = 1 - 0.05 * Math.min(dist, 3) - (1 - state.fan) * 0.14;

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        el.style.zIndex = String(100 - Math.round(10 * Math.abs(i - state.pos)));
        el.style.setProperty("--dim", (0.52 * Math.min(dist, 1.5)).toFixed(3));
        const isAct = Math.abs(i - state.pos) < 0.5 && state.fan > 0.6 ? "1" : "0";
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

      // Ambient gradient canvas glow behind active deck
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
          grad.addColorStop(0, stories[cur % count].tint);
          grad.addColorStop(1, "#000");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
      }

      const cur = activeRef.current;
      const auto = playingRef.current && !state.dragging && !modalOpenRef.current && !reduced && state.fan > 0.95;
      if (auto) {
        state.progress += dt / 6;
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
            start: "top 96%",
            end: "top 30%",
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

    // Drag & flick pointer physics
    let downX = 0,
      startPos = 0,
      travel = 0,
      lastX = 0,
      lastMove = 0,
      vel = 0,
      activePtr = -1;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if ((e.target as HTMLElement)?.closest("button")) return;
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
        } catch { }
      }
      const now = performance.now();
      const stepX = e.clientX - lastX;
      if (now > lastMove) vel = 0.6 * vel + (stepX / (now - lastMove)) * 0.4;
      lastX = e.clientX;
      lastMove = now;

      let p = startPos - dx / (0.82 * state.w);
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
        const card = (e.target as HTMLElement)?.closest(".scard") as HTMLDivElement | null;
        const idx = card ? Number(card.dataset.index) : -1;
        if (idx === activeRef.current && card) {
          setModalState({ index: idx, from: card.getBoundingClientRect() });
        } else if (idx >= 0) {
          goTo(idx);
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
  }, [count, goTo, stories]);

  const currentStory = stories[activeIndex];

  return (
    <section
      id="stories"
      className="stories"
      data-theme="light"
      data-bg="rgba(255,255,255,1)"
      ref={sectionRef}
      aria-label="Practice briefings"
    >
      <div className="wrap">
        <header className="shead">
          <div className="shead__copy">
            <p className="t-eyebrow" data-reveal="true">Practice Briefs</p>
            <h2 className="t-headline" data-split="true">Built for real operations.</h2>
          </div>
          <p className="t-intro stories__lede" data-reveal="true">
            Five interconnected practices. <strong>Open any practice</strong> to review scope.
          </p>
        </header>
      </div>

      <div
        className="stories__stage"
        ref={stageRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="KGS practice briefings"
      >
        <canvas
          className="stories__ambient"
          ref={ambientCanvasRef}
          width={18}
          height={32}
          aria-hidden="true"
        />

        {stories.map((st, idx) => (
          <div
            key={st.id}
            className="scard"
            data-index={idx}
            data-active="0"
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{ "--tint": st.tint } as React.CSSProperties}
            role="button"
            tabIndex={idx === activeIndex ? 0 : -1}
            aria-label={`${st.name}. Open case briefing`}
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
            <div className="scard__blank" aria-hidden="true">
              <span className="scard__no">{String(idx + 1).padStart(2, "0")}</span>
              <span className="scard__metric">{st.metric}</span>
            </div>

            <span className="scard__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M8 5.2v13.6a.7.7 0 0 0 1.06.6l11-6.8a.7.7 0 0 0 0-1.2l-11-6.8A.7.7 0 0 0 8 5.2z" />
              </svg>
            </span>

            <div className="scard__meta">
              <strong>{st.name}</strong>
              <span>{st.role}</span>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="stories__paddle stories__paddle--prev"
          aria-label="Previous story"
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
          aria-label="Next story"
          disabled={activeIndex === count - 1}
          onClick={() => goTo(activeIndex + 1)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.5 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="wrap stories__foot">
        <div className="stories__caption" aria-live="polite" key={activeIndex}>
          <p className="stories__quote">{currentStory.quote}</p>
          <p className="stories__who">
            {currentStory.name} <span>· {currentStory.role}</span>
          </p>
        </div>

        <div className="stories__controls">
          <div className="dotnav" role="tablist" aria-label="Choose a story">
            {stories.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Story ${idx + 1}`}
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
            aria-label={playing ? "Pause" : "Play"}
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
          <StoryCinemaModal
            story={stories[modalState.index]}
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
