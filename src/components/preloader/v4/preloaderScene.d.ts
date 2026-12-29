/**
 * @file 3D Preloader Scene TypeScript Declarations
 * @module src/components/preloader/v4/preloaderScene.d
 * @description Type definitions for createPreloaderScene, voice state, and camera presets.
 */

export interface PreloaderStats {
  fps: number;
  calls: number;
  triangles: number;
  tier: string;
}

export interface ConciergeVoiceState {
  speaking: boolean;
  muted: boolean;
  audioBlocked: boolean;
  caption: string;
  activePortalCue: "left" | "right" | null;
}

export interface PreloaderController {
  setHoveredPortal: (side: "left" | "right" | null) => void;
  enterPortal: (side: "left" | "right") => void;
  flyTo: (presetName?: string) => void;
  replay: () => void;
  startIntro: () => void;
  skip: () => void;
  toggleMute: () => boolean;
  unlockAudio: () => void;
  exit: (onComplete?: () => void) => void;
  seek: (normalized: number) => void;
  setQuality: (mode: string) => void;
  frame: (count?: number) => void;
  stats: () => PreloaderStats;
  dispose: () => void;
}

export interface CreatePreloaderOptions {
  modelUrl?: string;
  quality?: string;
  debug?: boolean;
  onLoadProgress?: (p: number) => void;
  onSequenceProgress?: (p: number) => void;
  onSequenceComplete?: () => void;
  onPortalHover?: (side: "left" | "right" | null) => void;
  onPortalNavigate?: (route: string) => void;
  onVoiceStateChange?: (state: ConciergeVoiceState) => void;
  onStats?: (stats: PreloaderStats) => void;
}

export function createPreloaderScene(
  canvas: HTMLCanvasElement,
  options?: CreatePreloaderOptions
): Promise<PreloaderController>;
