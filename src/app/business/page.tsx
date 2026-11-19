"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  ArrowRight,
  Briefcase,
  Users,
  Server,
  Lock,
  Sparkles,
} from "lucide-react";

export default function BusinessEntryPage() {
  return (
    <div className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-sky-500/40 p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-bold mb-6">
          <Building2 className="w-4 h-4" />
          <span>KGS ENTERPRISE BUSINESS PORTAL</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight max-w-2xl mx-auto">
          Scale Enterprise Technology with Verified Engineering Squads
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed">
          Access pre-vetted full-stack developers, deploy battle-tested proprietary software like WMS and Kaizen Defense, or initiate cloud posture compliance audits.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/business/dashboard"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-sm shadow-xl shadow-kgs-blue-500/25 transition-all hover:scale-105"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>Launch Business Suite (Demo Access)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/business/login"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white font-semibold text-sm transition-colors"
          >
            <Lock className="w-4 h-4" />
            <span>Sign In with Corporate Account</span>
          </Link>
        </div>

        {/* Enterprise Proof Points */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
            <span className="text-xs font-mono text-sky-400 uppercase font-bold">STAFFING MODELS</span>
            <h4 className="text-sm font-bold text-white mt-1">Contract & Contract-to-Hire</h4>
            <p className="text-xs text-slate-400 mt-1">Pre-vetted developers on KGS compliant payroll.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
            <span className="text-xs font-mono text-kgs-cyan uppercase font-bold">SOFTWARE PLATFORMS</span>
            <h4 className="text-sm font-bold text-white mt-1">WMS, Kaizen Defense & AI</h4>
            <p className="text-xs text-slate-400 mt-1">Proprietary solutions ready for instant integration.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
            <span className="text-xs font-mono text-kgs-green uppercase font-bold">GLOBAL TRUST</span>
            <h4 className="text-sm font-bold text-white mt-1">+896 Clients Worldwide</h4>
            <p className="text-xs text-slate-400 mt-1">Serving BFSI, Telecom, Healthcare & Logistics.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
