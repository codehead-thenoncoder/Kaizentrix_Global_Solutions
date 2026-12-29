"use client";

/**
 * @file 3D Reception Preloader Entry Page (/)
 * @module src/app/page
 * @description Interactive 3D lobby gateway routing visitors into HTD (Student) and Company Profile (Business).
 */

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Volume2, VolumeX, RotateCcw } from "lucide-react";
import "@/components/preloader/v4/preloader.css";
import type {
  ConciergeVoiceState,
  PreloaderController,
} from "@/components/preloader/v4/preloaderScene";

export default function KaizentrixReceptionPreloaderPage() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const viewerRef = useRef<PreloaderController | null>(null);
  const hasNavigatedRef = useRef(false);

  const [loadPct, setLoadPct] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [voiceState, setVoiceState] = useState<ConciergeVoiceState>({
    speaking: false,
    muted: false,
    audioBlocked: false,
    caption: "",
    activePortalCue: null,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;

    const init = async () => {
      const { createPreloaderScene } = await import(
        "@/components/preloader/v4/preloaderScene"
      );
      if (cancelled || !canvasRef.current) return;

      const controller = await createPreloaderScene(canvasRef.current, {
        modelUrl: "/models/kaizentrix-reception.glb",
        quality: "high",
        debug: false,
        onLoadProgress(p) {
          if (!cancelled) {
            setLoadPct(Math.round(p * 100));
          }
        },
        onVoiceStateChange(vs) {
          if (!cancelled) {
            setVoiceState(vs);
          }
        },
        onPortalNavigate(route) {
          if (hasNavigatedRef.current) return;
          hasNavigatedRef.current = true;
          router.push(route);
        },
      });

      if (cancelled) {
        controller.dispose();
        return;
      }

      viewerRef.current = controller;
      setIsLoaded(true);

      // Wait for loader overlay opacity fade-out (240ms) before starting concierge voice + walk intro
      window.setTimeout(() => {
        if (!cancelled) {
          controller.startIntro();
        }
      }, 260);
    };

    init();

    return () => {
      cancelled = true;
      viewerRef.current?.dispose();
      viewerRef.current = null;
    };
  }, [router]);

  const handlePortalLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    side: "left" | "right"
  ) => {
    e.preventDefault();
    if (hasNavigatedRef.current) return;
    if (viewerRef.current) {
      viewerRef.current.enterPortal(side);
    } else {
      hasNavigatedRef.current = true;
      router.push(side === "left" ? "/student" : "/business");
    }
  };

  return (
    <div
      className="kgs-preloader-root"
      onPointerDown={() => {
        if (isLoaded) viewerRef.current?.unlockAudio();
      }}
      onKeyDown={() => {
        if (isLoaded) viewerRef.current?.unlockAudio();
      }}
    >
      <main
        className="stage"
        aria-label="Kaizentrix Global Solutions 3D Reception"
      >
        <canvas
          id="scene"
          ref={canvasRef}
          aria-label="Interactive 3D Kaizentrix reception. Click or tap the left green HTD entrance, or the right blue Company Profile entrance."
        />

        {/* Top-Right Compact Voice & Replay Controls */}
        {isLoaded && (
          <div className="concierge-controls">
            <button
              type="button"
              className="ctrl-pill"
              onClick={() => viewerRef.current?.replay()}
              title="Replay Welcome Introduction"
            >
              <RotateCcw size={14} />
              <span>Replay Intro</span>
            </button>
            <button
              type="button"
              className={`ctrl-pill${voiceState.audioBlocked && !voiceState.muted ? " is-pulse" : ""}`}
              onClick={() => {
                if (voiceState.audioBlocked && !voiceState.muted) {
                  viewerRef.current?.unlockAudio();
                } else {
                  viewerRef.current?.toggleMute();
                }
              }}
              aria-label={voiceState.muted ? "Unmute concierge voice" : "Mute concierge voice"}
            >
              {voiceState.muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              <span>
                {voiceState.muted
                  ? "Muted"
                  : voiceState.audioBlocked
                  ? "Tap for Voice"
                  : "Voice On"}
              </span>
            </button>
          </div>
        )}

        {/* Live Concierge Introduction Caption Pill */}
        {isLoaded && voiceState.speaking && voiceState.caption && (
          <div
            className={`concierge-caption${
              voiceState.activePortalCue === "left"
                ? " cue-left"
                : voiceState.activePortalCue === "right"
                ? " cue-right"
                : ""
            }`}
            aria-live="polite"
          >
            <span className="caption-dot" />
            <span className="caption-text">{voiceState.caption}</span>
          </div>
        )}

        {/* Accessible semantic portal links: visually hidden unless focused via keyboard Tab */}
        <nav className="sr-portal-nav" aria-label="Reception Portals">
          <Link
            id="link-student-portal"
            href="/student"
            className="sr-portal-link sr-portal-link--green"
            data-portal="left"
            aria-label="HTD: Talent and Capability Solutions"
            onFocus={() => viewerRef.current?.setHoveredPortal("left")}
            onBlur={() => viewerRef.current?.setHoveredPortal(null)}
            onClick={(e) => handlePortalLinkClick(e, "left")}
          >
            Enter HTD (Talent &amp; Capability Solutions)
          </Link>
          <Link
            id="link-business-portal"
            href="/business"
            className="sr-portal-link sr-portal-link--blue"
            data-portal="right"
            aria-label="Company Profile: Digital and Technology Solutions"
            onFocus={() => viewerRef.current?.setHoveredPortal("right")}
            onBlur={() => viewerRef.current?.setHoveredPortal(null)}
            onClick={(e) => handlePortalLinkClick(e, "right")}
          >
            Enter Company Profile (Digital &amp; Technology Solutions)
          </Link>
        </nav>

        {/* Initial Asset Stream Progress Overlay */}
        <div
          className={`loader${isLoaded ? " is-done" : ""}`}
          id="loader"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={loadPct}
          aria-label="Loading 3D Reception"
        >
          <div className="loader-card">
            <img
              src="/brand/kgs-logo.png"
              alt="Kaizentrix Global Solutions"
              className="loader-logo"
            />
            <div className="loader-sub">
              Loading Interactive Reception · <b id="load-pct">{loadPct}%</b>
            </div>
            <div className="load-bar-wrap">
              <i id="load-bar" style={{ width: `${loadPct}%` }} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
