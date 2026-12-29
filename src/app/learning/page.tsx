"use client";

/**
 * @file Corporate Workforce Learning Programs (/learning)
 * @module src/app/learning/page
 * @description CWDP and CSAP training academy tracks and corporate upskilling details.
 */

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { KaizenCharacter } from "@/components/character/KaizenCharacter";
import { KGS_PROGRAMS, KGS_PROGRESSION_LIFECYCLE } from "@/lib/kgsData";
import {
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Code2,
  Rocket,
  Clock,
} from "lucide-react";

export default function LearningPage() {
  const [selectedTrack, setSelectedTrack] = useState<"cwdp" | "csap">("cwdp");

  const cwdp = KGS_PROGRAMS.find((p) => p.id === "cwdp")!;
  const csap = KGS_PROGRAMS.find((p) => p.id === "csap")!;

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header Hero */}
        <section className="relative py-16 border-b border-slate-800/60 overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-xs font-semibold text-orange-400">
                  <GraduationCap className="w-4 h-4" />
                  <span>CORPORATE WORKFORCE ACADEMY</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                  Accelerate from Student to Industry-Ready Software Engineer
                </h1>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                  Structured capability building programs designed by KGS engineering architects. Master Python/Java full-stack, AI/ML engineering, and cloud systems on live commercial customer projects.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/student"
                    className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all hover:scale-102 flex items-center gap-2"
                  >
                    <span>Apply via Student Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#programs"
                    className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-sm font-semibold transition-colors"
                  >
                    Compare CWDP vs CSAP
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <KaizenCharacter
                  pose="code"
                  size="md"
                  speechText="Our cohorts build real customer software, not toy tutorials!"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Programs Comparison Tabs */}
        <section id="programs" className="py-20 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
                FLAGSHIP PROGRAMS
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Choose Your Development Pathway
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Tailored for deep 6-month foundational immersion or intensive 1-month career acceleration.
              </p>
            </div>

            {/* Program Switcher */}
            <div className="flex justify-center mb-10">
              <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
                <button
                  onClick={() => setSelectedTrack("cwdp")}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedTrack === "cwdp"
                      ? "bg-orange-500 text-white shadow-md shadow-orange-500/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>CWDP (6 Months)</span>
                </button>
                <button
                  onClick={() => setSelectedTrack("csap")}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedTrack === "csap"
                      ? "bg-kgs-blue-600 text-white shadow-md shadow-kgs-blue-500/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Rocket className="w-4 h-4" />
                  <span>CSAP (1 Month)</span>
                </button>
              </div>
            </div>

            {/* Detailed View */}
            {selectedTrack === "cwdp" ? (
              <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 border-2 border-orange-500/40 shadow-2xl space-y-8 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      {cwdp.badge} &bull; {cwdp.type}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-2">
                      {cwdp.name} ({cwdp.code})
                    </h3>
                    <p className="text-slate-300 text-sm mt-1">{cwdp.subtitle}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <span className="text-xs font-mono text-slate-400 block">PROGRAM DURATION</span>
                    <span className="text-xl font-bold text-orange-400">{cwdp.duration} Full-Time</span>
                  </div>
                </div>

                {/* Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {cwdp.pillars.map((pil, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="w-8 h-8 rounded-lg bg-orange-500/15 text-orange-400 font-bold text-xs flex items-center justify-center mb-3">
                        0{idx + 1}
                      </div>
                      <h4 className="text-sm font-bold text-white">{pil.title}</h4>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{pil.description}</p>
                    </div>
                  ))}
                </div>

                {/* Domains & Specializations */}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-mono mb-4">
                    Specialization Tracks Included:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {cwdp.domainsOrModules.map((dom, i) => (
                      <div key={i} className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800">
                        <div className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-orange-400" />
                          <span>{dom.title}</span>
                        </div>
                        <ul className="space-y-1.5">
                          {dom.items.map((item, j) => (
                            <li key={j} className="flex items-center gap-2 text-xs text-slate-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-kgs-green flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
                  <p className="text-xs text-slate-400">
                    Includes direct evaluation for placement in KGS partner networks (TCS, Infosys, Capgemini, Cisco, etc.).
                  </p>
                  <Link
                    href="/student"
                    className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-all whitespace-nowrap"
                  >
                    Apply for Next CWDP Cohort
                  </Link>
                </div>
              </div>
            ) : (
              <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 border-2 border-kgs-blue-500/40 shadow-2xl space-y-8 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-kgs-blue-500/20 text-kgs-cyan border border-kgs-blue-500/30">
                      {csap.badge} &bull; {csap.type}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-2">
                      {csap.name} ({csap.code})
                    </h3>
                    <p className="text-slate-300 text-sm mt-1">{csap.subtitle}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <span className="text-xs font-mono text-slate-400 block">PROGRAM DURATION</span>
                    <span className="text-xl font-bold text-kgs-cyan">{csap.duration} Intensive Bootcamp</span>
                  </div>
                </div>

                {/* Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {csap.pillars.map((pil, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="w-8 h-8 rounded-lg bg-kgs-blue-500/15 text-kgs-cyan font-bold text-xs flex items-center justify-center mb-3">
                        0{idx + 1}
                      </div>
                      <h4 className="text-sm font-bold text-white">{pil.title}</h4>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{pil.description}</p>
                    </div>
                  ))}
                </div>

                {/* Accelerator Modules */}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-mono mb-4">
                    Intensive Curriculum Modules:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {csap.domainsOrModules[0].items.map((mod, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-kgs-green flex-shrink-0" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
                  <p className="text-xs text-slate-400">
                    Designed for final-year students and graduates seeking accelerated technical interview preparation and portfolio readiness.
                  </p>
                  <Link
                    href="/student"
                    className="px-6 py-2.5 rounded-xl bg-kgs-blue-600 hover:bg-kgs-blue-500 text-white font-bold text-xs shadow-md transition-all whitespace-nowrap"
                  >
                    Apply for Next CSAP Cohort
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 6-Stage Progression Lifecycle */}
        <section className="py-20 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold">
                PROVEN METHODOLOGY
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                The 6-Stage Progression Framework
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Every cohort participant advances through structured evaluation gates.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {KGS_PROGRESSION_LIFECYCLE.map((stage) => (
                <div
                  key={stage.step}
                  className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-orange-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-orange-400 font-bold">
                      STAGE 0{stage.step}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-400" />
                  </div>
                  <h3 className="text-base font-bold text-white">{stage.name}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{stage.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/student"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-xl shadow-orange-500/25 hover:scale-105 transition-all"
              >
                <GraduationCap className="w-5 h-5" />
                <span>Enter Student Portal & Start Your Application</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
