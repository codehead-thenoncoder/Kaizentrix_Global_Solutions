/**
 * @file 3D Preloader Adaptive Quality Governor
 * @module src/components/preloader/v4/quality
 * @description GPU tier selector balancing DPR, shadow maps, and post-processing smoothness.
 */

// Adaptive quality governor: 3 tiers tuned for smooth frame times on integrated & discrete GPUs.
export const TIERS = [
  { name: "Eco",      pixelRatio: 0.9,  msaa: 0, bloom: false, shadows: false },
  { name: "Balanced", pixelRatio: 1.25, msaa: 2, bloom: true,  shadows: true },
  { name: "High",     pixelRatio: 2.0,  msaa: 4, bloom: true,  shadows: true },
];

const WINDOW = 90;
const SLOW_MS = 24;
const HEALTHY_MS = 18;
const UPGRADE_AFTER = 5;

export function createQualityGovernor({ initial = 2, locked = false, onChange }) {
  const samples = new Float32Array(WINDOW);
  let n = 0;
  let tier = initial;
  let healthy = 0;
  return {
    get tier() { return tier; },
    get settings() { return TIERS[tier]; },
    sample(ms) {
      if (locked || ms <= 0 || ms > 250) return;
      samples[n++] = ms;
      if (n < WINDOW) return;
      n = 0;
      const p75 = [...samples].sort((a, b) => a - b)[Math.floor(WINDOW * 0.75)];
      let next = tier;
      if (p75 > SLOW_MS && tier > 0) {
        next = tier - 1;
        healthy = 0;
      } else if (p75 < HEALTHY_MS && tier < TIERS.length - 1 && ++healthy >= UPGRADE_AFTER) {
        next = tier + 1;
        healthy = 0;
      } else if (p75 >= HEALTHY_MS) {
        healthy = 0;
      }
      if (next !== tier) {
        tier = next;
        onChange?.(TIERS[tier], p75);
      }
    },
    reset() { n = 0; },
  };
}

export function initialTier(renderer) {
  const mobile = matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (mobile || cores <= 4) return 1;
  try {
    const gl = renderer?.getContext?.();
    const dbg = gl?.getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      const gpu = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "");
      if (/intel|uhd|iris|swiftshader|llvmpipe|mesa/i.test(gpu)) return 1;
    }
  } catch {
    // ignore hardware probe fallback
  }
  return 2;
}
