"use client";

import React from "react";
import Link from "next/link";
import { KGS_PRODUCTS, KGS_TALENT_MODELS } from "@/lib/kgsData";
import {
  Briefcase,
  Users,
  ShieldCheck,
  Server,
  Code2,
  ArrowRight,
  CheckCircle2,
  Layers,
  Sparkles,
} from "lucide-react";

export default function BusinessServicesPage() {
  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
            SOLUTIONS & LICENSING
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
            Enterprise Solutions Catalog & RFP Builder
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Commission turnkey software builds, license proprietary platforms, or ramp up dedicated technical staff.
          </p>
        </div>

        <Link
          href="/business/requests"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          Submit Custom Requisition &rarr;
        </Link>
      </div>

      {/* 1. Staffing Requisitions Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-sky-400" />
          <h2 className="text-xl font-bold text-white">Staffing Engagement Models</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {KGS_TALENT_MODELS.map((model) => (
            <div
              key={model.id}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-white">{model.title}</h3>
                <p className="text-xs font-semibold text-sky-400 mt-1">{model.tagline}</p>
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">{model.description}</p>

                <div className="mt-4 space-y-1.5">
                  {model.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-kgs-green flex-shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800">
                <Link
                  href="/business/requests"
                  className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 font-semibold text-xs flex items-center justify-center gap-1 transition-colors"
                >
                  <span>Build Staffing Requisition</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Proprietary Products Catalog */}
      <div className="space-y-4 pt-4 border-t border-slate-800/80">
        <div className="flex items-center gap-2">
          <Server className="w-5 h-5 text-kgs-cyan" />
          <h2 className="text-xl font-bold text-white">Proprietary Software Licensing</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {KGS_PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-kgs-cyan/40 transition-all shadow-xl space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-kgs-blue-500/10 text-kgs-cyan border border-kgs-blue-500/20 font-bold">
                    {prod.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{prod.name}</h3>
                <p className="text-xs font-medium text-slate-400 italic">&ldquo;{prod.tagline}&rdquo;</p>
                <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">{prod.description}</p>

                <div className="mt-4 space-y-2">
                  {prod.features.slice(0, 3).map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-kgs-cyan flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <Link
                  href="/business/requests"
                  className="w-full py-2.5 rounded-xl bg-kgs-blue-600 hover:bg-kgs-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md"
                >
                  <span>Request Platform Proposal / Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
