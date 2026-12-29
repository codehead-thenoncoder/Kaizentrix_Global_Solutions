"use client";

/**
 * @file Business Portal Lenis, GSAP & Theme Controller
 * @module src/components/business/KgsMotionControllers
 * @description Registers GSAP plugins, Lenis smooth scrolling, split-text reveals, and section theme morphing.
 */

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";

// Register GSAP plugins & Apple easings once
let pluginsRegistered = false;
export function ensureGsapPlugins() {
  if (typeof window === "undefined" || pluginsRegistered) return;
  pluginsRegistered = true;
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
  CustomEase.create("apple", "0.4,0,0.6,1");
  CustomEase.create("appleOut", "0,0,0.2,1");
  CustomEase.create("soft", "0.25,0.1,0.3,1");
  CustomEase.create("expo", "0.16,1,0.3,1");
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "appleOut", duration: 0.8 });
}

let activeLenis: Lenis | null = null;

export function lockScroll(locked: boolean) {
  if (activeLenis) {
    if (locked) activeLenis.stop();
    else activeLenis.start();
  }
  document.documentElement.classList.toggle("is-locked", locked);
}

export function smoothScrollTo(
  target: string | number | HTMLElement,
  opts: { offset?: number; immediate?: boolean; duration?: number } = {}
) {
  const { offset = 0, immediate = false, duration = 1.5 } = opts;
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset, immediate, duration });
    return;
  }
  let top = 0;
  if (typeof target === "number") {
    top = target;
  } else {
    const el =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;
    top = el.getBoundingClientRect().top + window.scrollY;
  }
  window.scrollTo({
    top: top + offset,
    behavior: immediate ? "auto" : "smooth",
  });
}

// 60-30-10 KGS Light Editorial Color System Morph Stops
const LIGHT_SHARED = {
  fg: "rgba(22,32,56,1)",
  "fg-2": "rgba(82,91,104,1)",
  "fg-3": "rgba(109,117,128,1)",
  card: "rgba(255,255,255,1)",
  "card-2": "rgba(242,239,232,1)",
  hair: "rgba(22,32,56,0.11)",
  link: "rgba(18,102,190,1)",
  "nav-bg": "rgba(247,245,240,0.84)",
  "nav-hair": "rgba(22,32,56,0.09)",
  chip: "rgba(18,102,190,0.09)",
};

const THEME_MAP: Record<string, Record<string, string>> = {
  // 60% Warm Cream (Hero & Practice Briefs)
  warm: {
    ...LIGHT_SHARED,
    bg: "rgba(247,245,240,1)",
    "nav-bg": "rgba(247,245,240,0.84)",
  },
  // 60% Crisp White (Capabilities Steps 1-4)
  light: {
    ...LIGHT_SHARED,
    bg: "rgba(255,255,255,1)",
    "nav-bg": "rgba(255,255,255,0.84)",
  },
  // 30% Soft Pale Brand Ice-Blue (Step 5, 5-Screen Fan-Out & Result)
  secondary: {
    ...LIGHT_SHARED,
    bg: "rgba(233,240,247,1)",
    "card-2": "rgba(217,230,242,1)",
    "nav-bg": "rgba(233,240,247,0.86)",
  },
  // 60% Warm Ivory Stone (Technology in Practice Grid)
  ivory: {
    ...LIGHT_SHARED,
    bg: "rgba(242,239,232,1)",
    "nav-bg": "rgba(242,239,232,0.86)",
  },
  // Deep Official Brand Navy (Final CTA Anchor + Footer)
  deep: {
    bg: "rgba(30,42,88,1)",
    fg: "rgba(247,245,240,1)",
    "fg-2": "rgba(199,220,235,1)",
    "fg-3": "rgba(162,184,210,1)",
    card: "rgba(19,29,58,1)",
    "card-2": "rgba(28,42,82,1)",
    hair: "rgba(255,255,255,0.16)",
    link: "rgba(199,220,235,1)",
    "nav-bg": "rgba(19,29,58,0.86)",
    "nav-hair": "rgba(255,255,255,0.14)",
    chip: "rgba(255,255,255,0.12)",
  },
};

const DARK_TOKENS = THEME_MAP.deep;
const LIGHT_TOKENS = THEME_MAP.warm;

const TOKEN_KEYS = Object.keys(LIGHT_SHARED).concat(["bg"]);

export function KgsMotionControllers({
  enableThemeMorph = true,
}: {
  enableThemeMorph?: boolean;
}) {
  useEffect(() => {
    ensureGsapPlugins();

    const docEl = document.documentElement;
    docEl.classList.add("js", "kgs-biz-active");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let lenisInstance: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reducedMotion && finePointer && enableThemeMorph) {
      lenisInstance = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
      });
      activeLenis = lenisInstance;
      lenisInstance.on("scroll", ScrollTrigger.update);
      tickerFn = (time: number) => {
        lenisInstance?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    // Hash link interception for smooth scroll (#how, #stories, #work, #top)
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      const dest = document.querySelector(href) as HTMLElement | null;
      if (dest) {
        e.preventDefault();
        smoothScrollTo(dest, { duration: 1.6 });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    // [data-reveal] IntersectionObserver
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    let revealObserver: IntersectionObserver | null = null;
    if (reducedMotion) {
      revealEls.forEach((el) => el.classList.add("is-in"));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              revealObserver?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
      );
      revealEls.forEach((el) => revealObserver?.observe(el));
    }

    // [data-split] SplitText line reveals
    const splitInstances: SplitText[] = [];
    const splitEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-split]")
    );
    if (reducedMotion) {
      splitEls.forEach((el) => {
        el.style.visibility = "visible";
      });
    } else {
      splitEls.forEach((el) => {
        try {
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            linesClass: "split-line",
            onSplit: (self) => {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 112,
                duration: 1.25,
                ease: "expo",
                stagger: 0.1,
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              });
            },
          });
          splitInstances.push(split);
        } catch {
          el.style.visibility = "visible";
        }
      });
    }

    // Theme Morph Observer across [data-theme] markers
    let themeTrigger: ScrollTrigger | null = null;
    let onRefreshOrResize: (() => void) | null = null;

    if (enableThemeMorph) {
      const metaTheme = document.querySelector<HTMLMetaElement>(
        'meta[name="theme-color"]'
      );
      let markers: { top: number; tokens: Record<string, string> }[] = [];
      let lastKey = "";
      const interpolators = new Map<string, (t: number) => string>();

      const measure = () => {
        markers = Array.from(
          document.querySelectorAll<HTMLElement>("[data-theme]")
        ).map((el) => {
          const key = el.dataset.theme || "warm";
          const base =
            THEME_MAP[key] ||
            (key === "dark" ? DARK_TOKENS : LIGHT_TOKENS);
          return {
            top: el.getBoundingClientRect().top + window.scrollY,
            tokens: el.dataset.bg ? { ...base, bg: el.dataset.bg } : base,
          };
        });
        lastKey = "";
      };

      const interp = (a: string, b: string, t: number) => {
        if (a === b || t <= 0) return a;
        if (t >= 1) return b;
        const key = `${a}|${b}`;
        let fn = interpolators.get(key);
        if (!fn) {
          fn = gsap.utils.interpolate(a, b) as unknown as (t: number) => string;
          interpolators.set(key, fn);
        }
        return fn(t);
      };

      const updateTheme = () => {
        if (!markers.length) return;
        const vh = window.innerHeight;
        const mid = window.scrollY + 0.5 * vh;
        const band = 0.22 * vh;

        let idx = 0;
        while (idx < markers.length - 1 && markers[idx + 1].top <= mid) {
          idx++;
        }

        let from = markers[idx].tokens;
        let to = markers[idx].tokens;
        let p = 0;

        if (idx > 0 && mid - markers[idx].top < band) {
          from = markers[idx - 1].tokens;
          to = markers[idx].tokens;
          p = 0.5 + (mid - markers[idx].top) / (2 * band);
        } else if (
          idx < markers.length - 1 &&
          markers[idx + 1].top - mid < band
        ) {
          from = markers[idx].tokens;
          to = markers[idx + 1].tokens;
          p = 0.5 - (markers[idx + 1].top - mid) / (2 * band);
        }

        p = Math.min(1, Math.max(0, p));
        const eased =
          p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

        const cacheKey = `${idx}:${from.bg}:${to.bg}:${eased.toFixed(3)}`;
        if (cacheKey !== lastKey) {
          lastKey = cacheKey;
          for (const k of TOKEN_KEYS) {
            docEl.style.setProperty(`--${k}`, interp(from[k], to[k], eased));
          }
          docEl.dataset.tone =
            (eased < 0.5 ? from : to).fg === DARK_TOKENS.fg ? "dark" : "light";
          if (metaTheme) {
            metaTheme.content = interp(from.bg, to.bg, eased);
          }
        }
      };

      measure();
      updateTheme();

      themeTrigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: updateTheme,
      });

      onRefreshOrResize = () => {
        measure();
        updateTheme();
      };

      ScrollTrigger.addEventListener("refresh", onRefreshOrResize);
      window.addEventListener("resize", onRefreshOrResize);
    }

    const doRefresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(doRefresh);
    window.addEventListener("load", doRefresh);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("load", doRefresh);
      revealObserver?.disconnect();
      splitInstances.forEach((s) => s.revert());
      themeTrigger?.kill();
      if (onRefreshOrResize) {
        ScrollTrigger.removeEventListener("refresh", onRefreshOrResize);
        window.removeEventListener("resize", onRefreshOrResize);
      }
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenisInstance) {
        lenisInstance.destroy();
        activeLenis = null;
      }
      // Restore root theme tokens cleanly when leaving /business
      docEl.classList.remove("kgs-biz-active", "is-locked");
      delete docEl.dataset.tone;
      for (const k of TOKEN_KEYS) {
        docEl.style.removeProperty(`--${k}`);
      }
    };
  }, [enableThemeMorph]);

  return null;
}
