"use client";

/**
 * @file Corporate Talent & Placement Overview (/talent)
 * @module src/app/talent/page
 * @description Entry overview of KGS hiring pipelines and staffing solutions.
 */

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { KGS_TALENT_MODELS, KGS_PARTNER_LOGOS } from "@/lib/kgsData";
import {
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Building2,
} from "lucide-react";

export default function TalentPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header Hero */}
        <section className="relative py-16 border-b border-slate-800/60 overflow-hidden">
          <div className="absolute top-0 right-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
                ENTERPRISE STAFFING & CAREER PLACEMENT
              </span>
              <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight mt-2">
                Flexible Staffing Models & Global Placement Services
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                At Kaizentrix Global Solutions, we bridge the gap between technical talent and industry needs through agile workforce models, dedicated customer engagements, and managed engineering teams.
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  href="/business"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 text-white font-bold text-sm shadow-lg shadow-kgs-blue-500/25 transition-all hover:scale-102 flex items-center gap-2"
                >
                  <Building2 className="w-4 h-4" />
                  <span>Hire Talent via Business Portal</span>
                </Link>
                <Link
                  href="/student"
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-sm font-semibold transition-colors"
                >
                  Explore Candidate Career Openings
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* The 3 Core Models */}
        <section className="py-20 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Our Three Staffing Engagement Models
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Structured to give enterprises flexibility and engineers predictable career trajectories.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {KGS_TALENT_MODELS.map((model) => (
                <div
                  key={model.id}
                  className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/40 transition-all flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center mb-4">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{model.title}</h3>
                    <p className="text-xs font-semibold text-sky-400 mt-1">{model.tagline}</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-4 leading-relaxed">
                      {model.description}
                    </p>

                    <div className="mt-6 space-y-2.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block">
                        KEY ADVANTAGES:
                      </span>
                      {model.benefits.map((b, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-kgs-green flex-shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-800">
                    <Link
                      href="/business/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:underline"
                    >
                      <span>Submit Requisition for this Model</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner Networks Grid */}
        <section className="py-20 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold">
                PARTNER NETWORKS
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Industry Placement Ecosystem
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Where KGS trained talent and deployed consultants drive production impact.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              {KGS_PARTNER_LOGOS.map((name, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center text-xs sm:text-sm font-semibold text-slate-300 hover:text-white hover:border-kgs-blue-500/40 transition-colors shadow-sm"
                >
                  {name}
                </div>
              ))}
            </div>

            <div className="mt-14 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-8 text-center max-w-3xl mx-auto">
              <h3 className="text-lg font-bold text-white mb-2">Looking to Hire Pre-Vetted Engineers?</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Tell us your tech stack, seniority requirements, and project timeline. Our recruiters match candidates within 48 hours.
              </p>
              <Link
                href="/business"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-kgs-blue-600 hover:bg-kgs-blue-500 text-white font-bold text-xs sm:text-sm transition-all"
              >
                <span>Launch Enterprise Talent Requisition</span>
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
