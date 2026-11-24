"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KaizenCharacter, CharacterPose } from "@/components/character/KaizenCharacter";
import { LobbyThreeScene } from "@/components/preloader/LobbyThreeScene";
import {
  GraduationCap,
  Building2,
  ArrowRight,
  Volume2,
  VolumeX,
  RotateCcw,
  Play,
  ShieldCheck,
  ChevronRight,
  Briefcase,
  Users,
  Code2,
  Award,
  FileCode,
  Laptop,
  Cloud,
} from "lucide-react";

export default function ArchitecturalLobbyGateway() {
  const router = useRouter();
  const [highlightSide, setHighlightSide] = useState<"left" | "right" | "both">("both");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [hasStartedAudio, setHasStartedAudio] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState<string | null>(null);
  const hasSpokenRef = useRef(false);

  // Kaizen Voice & Subtitles Script
  const guideScript = [
    {
      text: "Welcome to Kaizentrix Global Solutions! I am Kaizen, your virtual guide.",
      side: "both" as const,
      duration: 3800,
    },
    {
      text: "To your LEFT is the Student Portal — for internships, corporate training in CWDP & CSAP, and global tech career placements!",
      side: "left" as const,
      duration: 5600,
    },
    {
      text: "To your RIGHT is the Business Portal — for enterprise software development, Cloud Posture & Kaizen Defense, AI Gateway, and hiring technical talent!",
      side: "right" as const,
      duration: 5800,
    },
    {
      text: "Please click on either doorway ahead to step directly into your dedicated platform!",
      side: "both" as const,
      duration: 3800,
    },
  ];

  const speakText = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || isMuted) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.1; // Friendly slightly higher pitch for mascot
      utterance.volume = isMuted ? 0 : 1.0;

      const voices = window.speechSynthesis.getVoices();
      const naturalVoice = voices.find(
        (v) =>
          (v.name.includes("Google") ||
            v.name.includes("Natural") ||
            v.name.includes("Samantha") ||
            v.name.includes("David") ||
            v.name.includes("Zira")) &&
          v.lang.startsWith("en")
      );
      if (naturalVoice) utterance.voice = naturalVoice;

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis error:", e);
    }
  };

  const playVoiceSequence = () => {
    if (typeof window === "undefined") return;

    setHasStartedAudio(true);
    setIsSpeaking(true);
    setCurrentStep(0);
    setHighlightSide(guideScript[0].side);
    speakText(guideScript[0].text);

    let cumulative = guideScript[0].duration;

    const t1 = setTimeout(() => {
      setCurrentStep(1);
      setHighlightSide(guideScript[1].side);
      speakText(guideScript[1].text);
    }, cumulative);

    cumulative += guideScript[1].duration;

    const t2 = setTimeout(() => {
      setCurrentStep(2);
      setHighlightSide(guideScript[2].side);
      speakText(guideScript[2].text);
    }, cumulative);

    cumulative += guideScript[2].duration;

    const t3 = setTimeout(() => {
      setCurrentStep(3);
      setHighlightSide(guideScript[3].side);
      speakText(guideScript[3].text);
    }, cumulative);

    const t4 = setTimeout(() => {
      setIsSpeaking(false);
      setHighlightSide("both");
    }, cumulative + guideScript[3].duration);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  };

  useEffect(() => {
    if (!hasSpokenRef.current) {
      hasSpokenRef.current = true;
      const timer = setTimeout(() => {
        playVoiceSequence();
      }, 700);
      return () => clearTimeout(timer);
    }
  }, []);

  const handlePortalEnter = (path: string, label: string) => {
    setTransitionTarget(label);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const bye = new SpeechSynthesisUtterance(`Entering ${label}! Welcome.`);
      bye.rate = 1.0;
      window.speechSynthesis.speak(bye);
    }
    setTimeout(() => {
      router.push(path);
    }, 1100);
  };

  const toggleMute = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (!isMuted) window.speechSynthesis.cancel();
    }
    setIsMuted(!isMuted);
  };

  const handleReplay = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    playVoiceSequence();
  };

  const getMascotPose = (): CharacterPose => {
    if (highlightSide === "left") return "point";
    if (highlightSide === "right") return "point";
    return "wave";
  };

  return (
    <div className="relative h-screen max-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-between overflow-hidden selection:bg-orange-500 selection:text-white select-none">
      {/* ========================================================================= */}
      {/* 1. THREE.JS WEBGL REAL 3D ENVIRONMENT LAYER */}
      {/* ========================================================================= */}
      <LobbyThreeScene
        highlightSide={highlightSide}
        transitionTarget={transitionTarget}
      />

      {/* 2. ARCHITECTURAL LOBBY 3D BACKDROP (REFERENCE IMAGE IN TRUE HIGH FIDELITY) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-45 mix-blend-screen">
        <Image
          src="/images/portal_doors_reference.jpeg"
          alt="Kaizentrix Global Solutions 3D Lobby & Portals"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Top Header Bar */}
      <header className="relative z-30 w-full px-4 sm:px-6 py-2.5 flex items-center justify-between border-b border-white/20 backdrop-blur-md bg-slate-950/60 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative w-36 sm:w-44 h-8 sm:h-9 drop-shadow-md">
            <Image
              src="/images/kgs_logo_transparent.png"
              alt="Kaizentrix Global Solutions Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="hidden md:inline-block text-[10px] font-mono uppercase tracking-widest text-cyan-300 px-2.5 py-0.5 rounded-full bg-slate-900/80 border border-cyan-400/40 shadow-sm">
            PEOPLE &bull; TECHNOLOGY &bull; PRODUCTS
          </span>
        </div>

        {/* Quick Portal Switch Pills */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePortalEnter("/student", "Student Campus")}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-500/90 hover:bg-orange-600 text-white border border-orange-400 text-xs font-bold transition-all shadow-md hover:scale-105"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Student Campus</span>
          </button>

          <button
            onClick={() => handlePortalEnter("/business", "Business Suite")}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-500/90 hover:bg-sky-600 text-white border border-sky-400 text-xs font-bold transition-all shadow-md hover:scale-105"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Business Suite</span>
          </button>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. MAIN INTERACTIVE LOBBY STAGE: DUAL ARCHED PODIUMS & 3D DOORS */}
      {/* ========================================================================= */}
      <main className="relative z-20 flex-1 min-h-0 flex flex-col justify-between px-3 sm:px-6 lg:px-8 py-1 max-w-6xl mx-auto w-full">
        {/* Kaizen Spoken Audio Guide Subtitles Card */}
        <div className="w-full max-w-2xl mx-auto shrink-0 mb-1">
          <div className="relative rounded-2xl bg-slate-950/90 border border-cyan-400/80 px-3 py-1.5 shadow-xl backdrop-blur-xl text-center">
            {/* Audio Controls */}
            <div className="flex items-center justify-between pb-1 mb-1 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
                  KAIZEN SPOKEN AUDIO &bull; LIVE INSTRUCTIONS
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors text-[10px] flex items-center gap-1 border border-slate-700"
                  title={isMuted ? "Unmute Voice" : "Mute Voice"}
                >
                  {isMuted ? <VolumeX className="w-3 h-3 text-red-400" /> : <Volume2 className="w-3 h-3 text-emerald-400" />}
                  <span className="font-semibold">{isMuted ? "Muted" : "Voice On"}</span>
                </button>
                <button
                  onClick={handleReplay}
                  className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors text-[10px] flex items-center gap-1 border border-slate-700"
                  title="Replay Voice Instructions"
                >
                  <RotateCcw className="w-3 h-3 text-amber-400" />
                  <span className="font-semibold">Replay</span>
                </button>
              </div>
            </div>

            {/* Subtitle Dialogue in High Contrast */}
            <div className="text-xs sm:text-sm font-bold text-white min-h-[1.75rem] flex items-center justify-center">
              {currentStep === 1 ? (
                <span className="text-orange-300">
                  👉 To your <strong className="text-white underline decoration-orange-500 font-black text-xs sm:text-base">LEFT</strong> is the{" "}
                  <strong className="text-orange-400 font-black">STUDENT PORTAL</strong> — Internships, CWDP &amp; CSAP training, and direct tech placements!
                </span>
              ) : currentStep === 2 ? (
                <span className="text-sky-300">
                  👉 To your <strong className="text-white underline decoration-sky-400 font-black text-xs sm:text-base">RIGHT</strong> is the{" "}
                  <strong className="text-sky-400 font-black">BUSINESS PORTAL</strong> — Enterprise software development, Cloud Posture &amp; AI Gateway platforms, and engineering talent!
                </span>
              ) : (
                <span className="text-slate-100">{guideScript[currentStep].text}</span>
              )}
            </div>

            {!hasStartedAudio && (
              <div className="pt-1 border-t border-slate-800/80">
                <button
                  onClick={playVoiceSequence}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-[11px] uppercase tracking-wider shadow-md shadow-cyan-500/20 transition-all hover:scale-105"
                >
                  <Play className="w-3 h-3 fill-slate-950" />
                  <span>Click to Listen with Voice Guide</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Dual Arched White Directory Podiums (Exact 1:1 Layout from Reference Image!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 w-full flex-1 min-h-0 items-stretch my-1">
          {/* =================================================================== */}
          {/* LEFT DOORWAY: TALENT & CAPABILITY SOLUTIONS (ORANGE NEON PORTAL) */}
          {/* =================================================================== */}
          <div
            onClick={() => handlePortalEnter("/student", "Student Portal")}
            onMouseEnter={() => setHighlightSide("left")}
            onMouseLeave={() => setHighlightSide("both")}
            className={`group relative cursor-pointer rounded-2xl p-3.5 sm:p-4 lg:p-5 flex flex-col justify-between transition-all duration-300 bg-white/95 text-slate-900 border-2 ${
              highlightSide === "left" || highlightSide === "both"
                ? "border-orange-500 shadow-[0_0_35px_rgba(249,115,22,0.45)] scale-[1.01]"
                : "border-orange-400/50 shadow-md opacity-90"
            } hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(249,115,22,0.6)]`}
          >
            <div>
              {/* Arched Header (Matching Reference Image) */}
              <div className="flex items-center gap-3 pb-2 border-b border-orange-100 mb-2">
                <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-600 shadow-sm group-hover:scale-110 transition-transform">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-orange-600 font-extrabold block">
                    👈 LEFT GATEWAY &bull; FOR CANDIDATES
                  </span>
                  <h2 className="text-base sm:text-lg font-black font-display text-slate-950 group-hover:text-orange-600 transition-colors">
                    Talent &amp; Capability Solutions
                  </h2>
                </div>
              </div>

              {/* The 4 Directory Pills (Exact from Reference Image!) */}
              <div className="space-y-1 sm:space-y-1.5">
                {[
                  { title: "Industry Internships", icon: GraduationCap },
                  { title: "Corporate Training Programs", icon: Users },
                  { title: "Hands-on Industry Projects", icon: Code2 },
                  { title: "Talent Development & Readiness", icon: Award },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 shadow-2xs flex items-center justify-between group-hover:translate-x-1 transition-transform"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs sm:text-[13px] font-extrabold text-slate-800">
                          {item.title}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-orange-500" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Button */}
            <div className="mt-2 pt-2 border-t border-orange-100">
              <div className="w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 group-hover:from-orange-600 group-hover:to-amber-600 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 transition-all">
                <span>ENTER STUDENT CAMPUS (CWDP &amp; CSAP)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* =================================================================== */}
          {/* RIGHT DOORWAY: DIGITAL & TECHNOLOGY SOLUTIONS (CYAN NEON PORTAL) */}
          {/* =================================================================== */}
          <div
            onClick={() => handlePortalEnter("/business", "Business Portal")}
            onMouseEnter={() => setHighlightSide("right")}
            onMouseLeave={() => setHighlightSide("both")}
            className={`group relative cursor-pointer rounded-2xl p-3.5 sm:p-4 lg:p-5 flex flex-col justify-between transition-all duration-300 bg-white/95 text-slate-900 border-2 ${
              highlightSide === "right" || highlightSide === "both"
                ? "border-sky-400 shadow-[0_0_35px_rgba(14,165,233,0.45)] scale-[1.01]"
                : "border-sky-300/50 shadow-md opacity-90"
            } hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(14,165,233,0.6)]`}
          >
            <div>
              {/* Arched Header (Matching Reference Image) */}
              <div className="flex items-center gap-3 pb-2 border-b border-sky-100 mb-2">
                <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-600 shadow-sm group-hover:scale-110 transition-transform">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-sky-600 font-extrabold block">
                    👉 RIGHT GATEWAY &bull; FOR BUSINESSES
                  </span>
                  <h2 className="text-base sm:text-lg font-black font-display text-slate-950 group-hover:text-sky-600 transition-colors">
                    Digital &amp; Technology Solutions
                  </h2>
                </div>
              </div>

              {/* The 4 Directory Pills (Exact from Reference Image!) */}
              <div className="space-y-1 sm:space-y-1.5">
                {[
                  { title: "Product Development", icon: FileCode },
                  { title: "IT & Digital Services", icon: Laptop },
                  { title: "Cloud & Infrastructure", icon: Cloud },
                  { title: "Managed & Professional Services", icon: Users },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 shadow-2xs flex items-center justify-between group-hover:translate-x-1 transition-transform"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs sm:text-[13px] font-extrabold text-slate-800">
                          {item.title}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-sky-500" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Button */}
            <div className="mt-2 pt-2 border-t border-sky-100">
              <div className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 group-hover:from-sky-700 group-hover:to-blue-700 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 transition-all">
                <span>ENTER BUSINESS SUITE (ENTERPRISE IT)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Mascot Kaizen In Center Foreground */}
        <div className="shrink-0 flex flex-col items-center py-0.5">
          <KaizenCharacter
            pose={getMascotPose()}
            size="sm"
            speechText={
              highlightSide === "left"
                ? "Students, click LEFT to step into your campus!"
                : highlightSide === "right"
                ? "Clients, click RIGHT for enterprise solutions!"
                : "Choose your doorway to enter!"
            }
          />
        </div>
      </main>

      {/* Footer Credentials */}
      <footer className="relative z-30 w-full px-4 sm:px-6 py-2 border-t border-white/10 bg-slate-950/80 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-1 shrink-0">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>11+ Yrs Group Legacy &bull; +896 Enterprise Clients &bull; Bengaluru HQ</span>
        </div>

        <div className="flex items-center gap-3 text-slate-400">
          <Link href="/about" className="hover:text-white transition-colors">
            About Group
          </Link>
          <Link href="/services" className="hover:text-white transition-colors">
            All Services
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact Desk
          </Link>
        </div>
      </footer>

      {/* Warp Transition Screen */}
      {transitionTarget && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/98 backdrop-blur-2xl animate-fade-in">
          <div className="w-20 h-20 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin mb-4" />
          <h2 className="text-2xl font-bold font-display text-white tracking-wide">
            Entering {transitionTarget}...
          </h2>
          <p className="text-slate-400 text-xs mt-1 font-mono">Camera warping through 3D doorway</p>
        </div>
      )}
    </div>
  );
}
