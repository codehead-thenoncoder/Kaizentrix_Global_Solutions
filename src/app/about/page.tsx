"use client";

/**
 * @file Corporate Overview & Leadership Page (/about)
 * @module src/app/about/page
 * @description Company story, values, and leadership showcase for the corporate portal.
 */

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { KGS_COMPANY_INFO } from "@/lib/kgsData";
import {
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header Banner */}
        <section className="relative py-16 border-b border-slate-800/60 overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-kgs-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-kgs-cyan mb-4">
                <ShieldCheck className="w-4 h-4 text-kgs-green" />
                <span>ABOUT KAIZENTRIX GLOBAL SOLUTIONS</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                Architecting Sustainable Digital Excellence Since 2015
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                A premier technology consulting, product engineering, and workforce capability firm headquartered in Bengaluru, India, serving enterprises across 13 countries.
              </p>
            </div>
          </div>
        </section>

        {/* Narrative & History */}
        <section className="py-16 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Over 11 Years of Group Technology Legacy
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {KGS_COMPANY_INFO.aboutText}
                </p>
                <div className="p-4 rounded-xl bg-slate-900/80 border border-kgs-blue-500/30 text-xs sm:text-sm text-slate-300">
                  <span className="font-bold text-kgs-cyan">The Kaizen Philosophy:</span> At the core of our operations is continuous incremental refinement (&ldquo;Kaizen&rdquo;). We believe engineering resilience is forged through rigorous feedback loops, empirical benchmarks, and disciplined technical stewardship.
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-4 shadow-xl">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    Group Structure & Alliances
                  </h3>
                  {KGS_COMPANY_INFO.groupEcosystem.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">{item.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-kgs-blue-500/10 text-kgs-cyan font-semibold border border-kgs-blue-500/20">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{item.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The 10 Principles */}
        <section className="py-20 border-b border-slate-800/60 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold">
                OPERATING CULTURE
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Our 10 Operating Principles
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                The cultural axioms that guide every line of code, sprint review, and client engagement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              {KGS_COMPANY_INFO.principles.map((p) => (
                <div
                  key={p.num}
                  className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-kgs-blue-500/40 transition-colors flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-kgs-blue-500/15 border border-kgs-blue-500/30 flex items-center justify-center text-kgs-cyan font-bold text-sm flex-shrink-0">
                    {p.num < 10 ? `0${p.num}` : p.num}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Footprint */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-cyan font-bold">
                PRESENCE MAP
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Worldwide Operations & Hubs
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                13 nations across 4 continents connected through KGS engineering networks.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {KGS_COMPANY_INFO.globalPresence.map((loc, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="text-sm font-bold text-white">{loc.country}</div>
                  <div className="text-[11px] text-kgs-cyan font-semibold">{loc.region}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{loc.role}</div>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-kgs-blue-600 hover:bg-kgs-blue-500 text-white font-bold text-sm shadow-md transition-all"
              >
                <span>Connect With Our Corporate Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
