"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KaizenCharacter, CharacterPose } from "@/components/character/KaizenCharacter";
import { LobbyVoiceGuide } from "@/components/preloader/LobbyVoiceGuide";
import {
  GraduationCap,
  Building2,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Users,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

export default function LobbyPreloaderGatewayPage() {
  const router = useRouter();
  const [highlightSide, setHighlightSide] = useState<"left" | "right" | "both">("both");
  const [transitionTarget, setTransitionTarget] = useState<string | null>(null);

  const getMascotPose = (): CharacterPose => {
    if (highlightSide === "left") return "point";
    if (highlightSide === "right") return "point";
    return "wave";
  };

  const handleEnterPortal = (path: string, label: string) => {
    setTransitionTarget(label);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const bye = new SpeechSynthesisUtterance(`Entering ${label}! Have a great session.`);
      bye.rate = 1.0;
      window.speechSynthesis.speak(bye);
    }
    setTimeout(() => {
      router.push(path);
    }, 900);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between bg-slate-950 text-slate-100 overflow-x-hidden select-none">
      {/* ========================================================================= */}
      {/* 1. BACKGROUND: THE OFFICIAL 3D ARCHITECTURAL LOBBY IMAGE */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/portal_doors_reference.jpeg"
          alt="Kaizentrix Global Solutions 3D Lobby & Portals"
          fill
          priority
          className="object-cover object-center opacity-70 scale-102 filter contrast-110"
        />
        {/* Dark vignette gradient overlay to ensure UI elements pop */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-slate-950/95" />
      </div>

      {/* ========================================================================= */}
      {/* 2. TOP HEADER BRANDING BAR */}
      {/* ========================================================================= */}
      <header className="relative z-20 w-full px-4 sm:px-8 py-4 flex items-center justify-between border-b border-white/10 backdrop-blur-md bg-slate-950/40">
        <div className="flex items-center gap-3">
          <div className="relative w-36 sm:w-48 h-10 sm:h-12">
            <Image
              src="/images/kgs_logo_transparent.png"
              alt="Kaizentrix Global Solutions Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="hidden md:inline-block text-[11px] font-mono uppercase tracking-widest text-kgs-cyan px-2.5 py-0.5 rounded-full bg-slate-900/80 border border-kgs-cyan/30">
            CONTINUOUS INNOVATION, GLOBAL IMPACT
          </span>
        </div>

        {/* Quick Portal Switch Pills */}
        <div className="flex items-center gap-2">
          <Link
            href="/student"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/20 hover:bg-orange-500 text-orange-300 hover:text-white border border-orange-500/40 text-xs font-bold transition-all shadow-md"
          >
            <GraduationCap className="w-4 h-4" />
            <span className="hidden sm:inline">Student Campus</span>
          </Link>

          <Link
            href="/business"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-white border border-sky-500/40 text-xs font-bold transition-all shadow-md"
          >
            <Building2 className="w-4 h-4" />
            <span className="hidden sm:inline">Business Suite</span>
          </Link>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. MAIN STAGE: THE DUAL INTERACTIVE PORTALS (Left Orange / Right Blue) */}
      {/* ========================================================================= */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-6 my-auto">
        {/* Central Triad Header */}
        <div className="text-center mb-6">
          <span className="text-[11px] font-mono uppercase tracking-widest text-kgs-green font-bold px-3 py-1 rounded-full bg-kgs-green/10 border border-kgs-green/30 inline-block mb-1.5">
            PEOPLE &bull; TECHNOLOGY &bull; PRODUCTS
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight drop-shadow-lg">
            Welcome to Kaizentrix Global Solutions
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-lg mx-auto drop-shadow">
            Please choose your destination gateway below to enter the dedicated digital platform.
          </p>
        </div>

        {/* Voice & Synchronized Caption Guide (For Audio + Mute users!) */}
        <div className="w-full mb-4">
          <LobbyVoiceGuide onHighlightSide={(side) => setHighlightSide(side)} />
        </div>

        {/* Twin Doorways Grid (Direct reproduction of the uploaded 3D lobby image!) */}
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* ===================================================================== */}
          {/* LEFT DOORWAY: STUDENT PORTAL (Talent & Capability Solutions) */}
          {/* ===================================================================== */}
          <div
            onClick={() => handleEnterPortal("/student", "Student Portal")}
            className={`group relative cursor-pointer rounded-3xl bg-slate-950/80 border-2 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between shadow-2xl backdrop-blur-xl ${
              highlightSide === "left" || highlightSide === "both"
                ? "border-orange-500 shadow-glow-orange scale-101"
                : "border-orange-500/40 opacity-90"
            } hover:scale-102 hover:border-orange-400 hover:shadow-glow-orange`}
          >
            {/* Orange glowing door frame reflection */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/15 rounded-full blur-3xl pointer-events-none group-hover:bg-orange-500/30 transition-all" />

            <div>
              {/* Door Header */}
              <div className="flex items-center justify-between pb-4 border-b border-orange-500/30 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border-2 border-orange-500/50 flex items-center justify-center text-orange-400 shadow-lg group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400 font-bold block">
                      INTENDED FOR STUDENTS & CANDIDATES
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-orange-400 transition-colors">
                      Talent & Capability Solutions
                    </h2>
                  </div>
                </div>
                <span className="hidden sm:inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-orange-500/20 text-orange-400 border border-orange-500/40">
                  STUDENT CAMPUS
                </span>
              </div>

              {/* Exact 4 Pill Cards from Reference Image */}
              <div className="space-y-2.5 my-4">
                {[
                  { title: "Industry Internships", desc: "Live commercial customer project exposure & stipend tracks" },
                  { title: "Corporate Training Programs", desc: "Flagship 6-month CWDP & intensive 1-month CSAP bootcamps" },
                  { title: "Hands-on Industry Projects", desc: "Full-Stack Python, Java, AI/ML Transformers & Data Pipelines" },
                  { title: "Talent Development & Readiness", desc: "Code reviews, system design audits, and verified placement desks" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-900/90 border border-orange-500/30 hover:border-orange-500/60 flex items-center justify-between transition-all group-hover:translate-x-1"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-orange-500/15 flex items-center justify-center text-orange-400 text-xs font-bold">
                        0{idx + 1}
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-white">{item.title}</h3>
                        <p className="text-[11px] text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-orange-400 opacity-60 group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>

            {/* Door Action Button */}
            <div className="mt-6 pt-4 border-t border-slate-800">
              <button className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 transition-all">
                <span>ENTER STUDENT PORTAL (CWDP & CSAP)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* RIGHT DOORWAY: BUSINESS PORTAL (Digital & Technology Solutions) */}
          {/* ===================================================================== */}
          <div
            onClick={() => handleEnterPortal("/business", "Business Portal")}
            className={`group relative cursor-pointer rounded-3xl bg-slate-950/80 border-2 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between shadow-2xl backdrop-blur-xl ${
              highlightSide === "right" || highlightSide === "both"
                ? "border-sky-500 shadow-glow-cyan scale-101"
                : "border-sky-500/40 opacity-90"
            } hover:scale-102 hover:border-sky-400 hover:shadow-glow-cyan`}
          >
            {/* Cyan glowing door frame reflection */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/15 rounded-full blur-3xl pointer-events-none group-hover:bg-sky-500/30 transition-all" />

            <div>
              {/* Door Header */}
              <div className="flex items-center justify-between pb-4 border-b border-sky-500/30 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border-2 border-sky-500/50 flex items-center justify-center text-sky-400 shadow-lg group-hover:scale-110 transition-transform">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 font-bold block">
                      INTENDED FOR BUSINESSES & CLIENTS
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-sky-400 transition-colors">
                      Digital & Technology Solutions
                    </h2>
                  </div>
                </div>
                <span className="hidden sm:inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-sky-500/20 text-sky-400 border border-sky-500/40">
                  BUSINESS SUITE
                </span>
              </div>

              {/* Exact 4 Pill Cards from Reference Image */}
              <div className="space-y-2.5 my-4">
                {[
                  { title: "Product Development", desc: "WMS warehouse systems, custom SaaS, and microservice builds" },
                  { title: "IT & Digital Services", desc: "Enterprise cloud engineering, API architectures, and QA automation" },
                  { title: "Cloud & Infrastructure", desc: "Kaizen Defense cloud posture audits across AWS, Azure, & GCP" },
                  { title: "Managed & Professional Services", desc: "Contract staffing, contract-to-hire, and dedicated engineering squads" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-900/90 border border-sky-500/30 hover:border-sky-500/60 flex items-center justify-between transition-all group-hover:translate-x-1"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-sky-500/15 flex items-center justify-center text-sky-400 text-xs font-bold">
                        0{idx + 1}
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-white">{item.title}</h3>
                        <p className="text-[11px] text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-sky-400 opacity-60 group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>

            {/* Door Action Button */}
            <div className="mt-6 pt-4 border-t border-slate-800">
              <button className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-sm shadow-xl shadow-kgs-blue-500/25 flex items-center justify-center gap-2 transition-all">
                <span>ENTER BUSINESS PORTAL (STAFFING & TECH)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mascot Front-and-Center */}
        <div className="mt-8 flex flex-col items-center">
          <KaizenCharacter
            pose={getMascotPose()}
            size="md"
            speechText={
              highlightSide === "left"
                ? "Students, click LEFT to step into your campus!"
                : highlightSide === "right"
                ? "Clients, click RIGHT for enterprise solutions!"
                : "Click whichever door matches your mission!"
            }
          />
        </div>
      </main>

      {/* ========================================================================= */}
      {/* 4. FOOTER CREDENTIALS & LINKS */}
      {/* ========================================================================= */}
      <footer className="relative z-20 w-full px-4 sm:px-8 py-3.5 border-t border-white/10 bg-slate-950/80 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-kgs-green" />
            <span>11+ Yrs Group Legacy &bull; +896 Enterprise Clients</span>
          </span>
          <span className="hidden md:inline text-slate-600">&bull;</span>
          <span className="hidden md:inline text-slate-400">Bengaluru HQ &bull; 13 Global Presence Locations</span>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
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
          <div className="w-20 h-20 rounded-full border-4 border-kgs-cyan border-t-transparent animate-spin mb-4" />
          <h2 className="text-2xl font-bold font-display text-white tracking-wide">
            Entering {transitionTarget}...
          </h2>
          <p className="text-slate-400 text-xs mt-1 font-mono">Initializing personalized interface</p>
        </div>
      )}
    </div>
  );
}
