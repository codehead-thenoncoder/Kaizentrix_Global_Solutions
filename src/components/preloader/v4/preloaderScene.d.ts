export interface PreloaderStats {
  fps: number;
  calls: number;
  triangles: number;
  tier: string;
}

export interface PreloaderController {
  setHoveredPortal: (side: "left" | "right" | null) => void;
  enterPortal: (side: "left" | "right") => void;
  flyTo: (presetName?: string) => void;
  replay: () => void;
  skip: () => void;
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
  onStats?: (stats: PreloaderStats) => void;
}

export function createPreloaderScene(
  canvas: HTMLCanvasElement,
  options?: CreatePreloaderOptions
): Promise<PreloaderController>;
