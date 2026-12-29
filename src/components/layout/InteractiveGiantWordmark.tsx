"use client";

/**
 * @file Interactive Giant KAIZENTRIX Footer Wordmark
 * @module src/components/layout/InteractiveGiantWordmark
 * @description Pointer-reactive luminous canvas overlay creating a subtle spotlight over the footer wordmark.
 */

import React, { useEffect, useRef } from "react";

export function InteractiveGiantWordmark({
  className = "",
}: {
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLParagraphElement | null>(null);
  const rafRef = useRef<number>(0);
  const stateRef = useRef({ active: false, x: 0, y: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const sheen = sheenRef.current;
    if (!wrap || !sheen) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const paint = () => {
      rafRef.current = 0;
      const { active, x, y } = stateRef.current;
      if (!active || reduceMotion) {
        sheen.style.opacity = "0";
        return;
      }
      const mask = `radial-gradient(260px circle at ${x.toFixed(1)}px ${y.toFixed(
        1
      )}px, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 45%, transparent 72%)`;
      sheen.style.maskImage = mask;
      sheen.style.webkitMaskImage = mask;
      sheen.style.opacity = "1";
    };

    const schedule = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(paint);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      stateRef.current = {
        active: true,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      schedule();
    };

    const onPointerLeave = () => {
      stateRef.current.active = false;
      schedule();
    };

    wrap.addEventListener("pointermove", onPointerMove, { passive: true });
    wrap.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const sharedTypography =
    "text-center font-semibold tracking-[-0.065em] whitespace-nowrap select-none text-[min(17.5vw,240px)] leading-[0.82] translate-y-[12%]";

  return (
    <div
      ref={wrapRef}
      className={`relative overflow-hidden mt-[clamp(28px,4vw,44px)] ${className}`}
      aria-hidden="true"
    >
      {/* Subtle architectural ghost watermark matching original footer opacity fade */}
      <p
        className={sharedTypography}
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.068) 0%, rgba(255, 255, 255, 0.020) 62%, transparent 100%)",
          color: "transparent",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
        }}
      >
        KAIZENTRIX
      </p>

      {/* Restrained cursor-grazing illumination pass (opacity-only compositor layer) */}
      <p
        ref={sheenRef}
        className={`pointer-events-none absolute inset-0 ${sharedTypography} transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden`}
        style={{
          opacity: 0,
          background:
            "linear-gradient(180deg, rgba(186, 230, 253, 0.20) 0%, rgba(125, 211, 252, 0.065) 62%, transparent 100%)",
          color: "transparent",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
        }}
      >
        KAIZENTRIX
      </p>
    </div>
  );
}
