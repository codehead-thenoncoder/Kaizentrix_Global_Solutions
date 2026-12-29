"use client";

/**
 * @file Quick Portal Switcher Preloader Modal
 * @module src/components/preloader/PreloaderModal
 * @description Modal portal selector triggered from the corporate navbar.
 */

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { KaizenCharacter, CharacterPose } from "@/components/character/KaizenCharacter";
import {
  GraduationCap,
  Building2,
  ArrowRight,
  X,
  CheckCircle2,
  Globe2,
} from "lucide-react";

interface PreloaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialScene?: 1 | 2 | 3;
}

export const PreloaderModal: React.FC<PreloaderModalProps> = ({
  isOpen,
  onClose,
  initialScene = 1,
}) => {
  const router = useRouter();
  const [scene, setScene] = useState<number>(initialScene);
  const [characterPose, setCharacterPose] = useState<CharacterPose>("wave");
  const [speech, setSpeech] = useState<string>("Initializing Kaizentrix Global Systems...");
  const [transitioningTo, setTransitioningTo] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    if (initialScene === 3) {
      setScene(3);
      setCharacterPose("point");
      setSpeech("Welcome! Select your dedicated portal to begin your journey.");
      return;
    }

    // Scene 1: Introduction (0 - 2s)
    setScene(1);
    setCharacterPose("wave");
    setSpeech("Hello! I am Kaizen, your KGS Digital Companion.");

    const timer1 = setTimeout(() => {
      // Scene 2: Character interaction & mission statement (2s - 4.5s)
      setScene(2);
      setCharacterPose("code");
      setSpeech("Continuous Innovation, Global Impact. We power future engineers & enterprise scale.");
    }, 2200);

    const timer2 = setTimeout(() => {
      // Scene 3: Portal Selection (4.5s+)
      setScene(3);
      setCharacterPose("point");
      setSpeech("Where would you like to explore today? Student Campus or Business Suite?");
    }, 4800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isOpen, initialScene]);

  if (!isOpen) return null;

  const handleSelectPortal = (path: string, label: string) => {
    setTransitioningTo(label);
    setCharacterPose("celebrate");
    setSpeech(`Warping to ${label}... Enjoy your experience!`);

    setTimeout(() => {
      onClose();
      router.push(path);
      setTransitioningTo(null);
    }, 1200);
  };

  const handleSkip = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4 overflow-y-auto">
      {/* Background Orbital Rings & Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] border border-kgs-blue-500/15 rounded-full animate-orbit" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[650px] h-[400px] sm:h-[650px] border border-dashed border-kgs-cyan/20 rounded-full animate-spin [animation-duration:40s]" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-kgs-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-kgs-green/15 rounded-full blur-3xl" />
      </div>

      {/* Top Controls: Skip & Step Indicator */}
      <div className="absolute top-5 inset-x-5 flex items-center justify-between z-30 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/60 text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-kgs-green animate-pulse" />
            <span>KGS PORTAL SELECTION</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-xs text-slate-400">
            <span className={scene >= 1 ? "text-kgs-cyan font-bold" : ""}>1. Intro</span>
            <span>&bull;</span>
            <span className={scene >= 2 ? "text-kgs-cyan font-bold" : ""}>2. Mascot</span>
            <span>&bull;</span>
            <span className={scene >= 3 ? "text-kgs-cyan font-bold" : ""}>3. Choose Portal</span>
          </div>
        </div>

        <button
          onClick={handleSkip}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-600/60 text-slate-200 text-xs font-medium transition-colors"
        >
          <span>Skip to Website</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center justify-center my-auto py-8">
        {/* KGS Logo & Header Branding */}
        <div className="flex flex-col items-center mb-6 text-center">
          <div className="relative w-44 h-16 sm:w-56 sm:h-20 mb-2">
            <Image
              src="/images/kgs_logo_transparent.png"
              alt="Kaizentrix Global Solutions Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <p className="text-xs uppercase tracking-widest text-kgs-cyan font-mono">
            Continuous Innovation, Global Impact
          </p>
        </div>

        {/* Central Character Presentation */}
        <div className="relative mb-6">
          <KaizenCharacter
            pose={characterPose}
            size="lg"
            speechText={speech}
            className="transition-all duration-500"
          />
        </div>

        {/* Scene 1 & 2 Progress Indicator */}
        {scene < 3 && (
          <div className="w-full max-w-xs flex flex-col items-center gap-3">
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
              <div
                className="h-full bg-gradient-to-r from-kgs-blue-500 via-kgs-cyan to-kgs-green transition-all duration-700"
                style={{ width: scene === 1 ? "45%" : "85%" }}
              />
            </div>
            <p className="text-xs text-slate-400 animate-pulse">
              Preparing your personalized digital experience...
            </p>
            <button
              onClick={() => {
                setScene(3);
                setCharacterPose("point");
                setSpeech("Select your destination to begin!");
              }}
              className="text-xs text-kgs-cyan hover:underline mt-1"
            >
              Skip countdown &rarr;
            </button>
          </div>
        )}

        {/* Scene 3: The Twin Portals (Visual concept directly from reference image!) */}
        {scene === 3 && (
          <div className="w-full animate-fade-in">
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Select Your Destination Portal
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-md mx-auto">
                Tailored journeys for future software engineers and enterprise clients.
              </p>
            </div>

            {/* Portal Cards Grid (Matching Left Orange / Right Blue Doors from Reference) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-3xl mx-auto px-2">
              {/* === LEFT DOOR: STUDENT & TALENT PORTAL === */}
              <div
                onClick={() => handleSelectPortal("/student", "Student Portal")}
                className="group relative cursor-pointer rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border-2 border-orange-500/40 hover:border-orange-500 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow-orange flex flex-col justify-between"
              >
                {/* Glowing Ambience */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/25 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                      STUDENT & TALENT
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                    Talent & Capability Portal
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1.5 leading-relaxed">
                    Interactive, story-driven learning hub with Kaizen guide. Access CWDP & CSAP programs, real project sprints, and placement pools.
                  </p>

                  <div className="mt-4 space-y-1.5">
                    {["CWDP 6-Month Flagship Program", "CSAP 1-Month Career Accelerator", "30+ Global Placement Networks"].map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-orange-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                  <span>Enter Student Campus</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* === RIGHT DOOR: BUSINESS & ENTERPRISE PORTAL === */}
              <div
                onClick={() => handleSelectPortal("/business", "Business Portal")}
                className="group relative cursor-pointer rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border-2 border-sky-500/40 hover:border-sky-500 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow-cyan flex flex-col justify-between"
              >
                {/* Glowing Ambience */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-sky-500/25 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      ENTERPRISE & BIZ
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                    Digital & Technology Portal
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1.5 leading-relaxed">
                    Software engineering, multi-cloud infrastructure, cybersecurity, Agentic AI &amp; AIOps, and technology talent solutions.
                  </p>

                  <div className="mt-4 space-y-1.5">
                    {["Cloud, Security & Product Engineering", "Agentic AI, AIOps & AI Gateway", "80+ Projects · 99.9% Uptime SLA"].map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-sky-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                  <span>Enter Business Suite</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Bottom option: Corporate Website */}
            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  onClose();
                  router.push("/");
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white text-xs sm:text-sm font-medium transition-all"
              >
                <Globe2 className="w-4 h-4 text-kgs-blue-400" />
                <span>Or explore the public corporate website</span>
              </button>
            </div>
          </div>
        )}

        {/* Warp Transition Overlay */}
        {transitioningTo && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/98 backdrop-blur-2xl animate-fade-in">
            <div className="w-20 h-20 rounded-full border-4 border-kgs-cyan border-t-transparent animate-spin mb-4" />
            <h3 className="text-xl font-bold text-white tracking-wide">
              Entering {transitioningTo}...
            </h3>
            <p className="text-slate-400 text-xs mt-1">Connecting to KGS Systems</p>
          </div>
        )}
      </div>
    </div>
  );
};
