"use client";

/**
 * @file Corporate Industries Showcase (/industries)
 * @module src/app/industries/page
 * @description Overview of enterprise industry verticals served across global markets.
 */

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { KGS_INDUSTRIES, KGS_VERIFIED_CLIENTS } from "@/lib/kgsData";
import {
  Landmark,
  RadioTower,
  ShoppingCart,
  PlaneTakeoff,
  Factory,
  Flame,
  Building2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function IndustriesPage() {
  const iconMap: Record<string, any> = {
    Landmark,
    RadioTower,
    ShoppingCart,
    PlaneTakeoff,
    Factory,
    Flame,
    Building2,
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header Hero */}
        <section className="relative py-16 border-b border-slate-800/60 overflow-hidden">
          <div className="absolute top-0 right-10 w-96 h-96 bg-kgs-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-cyan font-bold">
                SECTORS & VERTICALS
              </span>
              <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight mt-2">
                Industries We Serve & Global Client Portfolio
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                Empowering regulated banking, telecommunications, retail supply chains, and public infrastructure with resilient digital engineering and trusted talent.
              </p>
            </div>
          </div>
        </section>

        {/* 7 Verticals Grid */}
        <section className="py-20 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                7 Core Industry Sectors
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Domain-specific solutions tailored to regional regulatory environments and high-load traffic requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {KGS_INDUSTRIES.map((ind) => {
                const Icon = iconMap[ind.icon] || Building2;
                return (
                  <div
                    key={ind.id}
                    className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-kgs-blue-500/40 transition-colors shadow-lg flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-kgs-blue-500/15 border border-kgs-blue-500/30 flex items-center justify-center text-kgs-cyan mb-4">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white">{ind.name}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                        {ind.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-kgs-cyan font-semibold">
                      <span>Enterprise Domain Expertise</span>
                      <ShieldCheck className="w-4 h-4 text-kgs-green" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Verified Clients Showcase */}
        <section className="py-20 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold">
                  CLIENT PARTNERSHIPS
                </span>
                <h2 className="text-3xl font-display font-bold text-white mt-1">
                  Over +896 Global Clients Entrust Their Future to KGS
                </h2>
              </div>
              <div className="px-4 py-2 rounded-xl bg-slate-900 border border-kgs-green/30 text-kgs-green text-xs font-mono font-bold">
                100% VERIFIED CLIENT RELATIONSHIPS
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
              {KGS_VERIFIED_CLIENTS.map((client, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <div className="text-sm font-bold text-white">{client.name}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{client.industry}</div>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/business"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-kgs-blue-600 hover:bg-kgs-blue-500 text-white font-bold text-sm shadow-md transition-all"
              >
                <span>Partner With Us - Enter Business Portal</span>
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
