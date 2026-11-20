"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { KGS_PRODUCTS, KGS_TALENT_MODELS, KGS_VERIFIED_CLIENTS, KGS_COMPANY_INFO } from "@/lib/kgsData";
import {
  Building2,
  ShieldCheck,
  Server,
  Users,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  BarChart3,
  Globe2,
  ChevronRight,
  ExternalLink,
  Briefcase,
} from "lucide-react";

export default function BusinessEnterpriseHomepage() {
  const [selectedProduct, setSelectedProduct] = useState(KGS_PRODUCTS[0].id);
  const activeProduct = KGS_PRODUCTS.find((p) => p.id === selectedProduct) || KGS_PRODUCTS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* ========================================================================= */}
      {/* 1. ENTERPRISE HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative pt-8 pb-20 md:pt-14 md:pb-28 overflow-hidden border-b border-slate-800/80">
        <div className="absolute top-0 right-1/4 w-[600px] h-[500px] bg-gradient-to-br from-sky-500/20 via-kgs-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-kgs-green/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-kgs-green animate-ping" />
                <span>ENTERPRISE TECHNOLOGY & TALENT SUITE</span>
                <span className="hidden sm:inline">&bull; +896 Clients Worldwide</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.12]">
                Scale Digital Platforms With{" "}
                <span className="bg-gradient-to-r from-sky-400 via-kgs-cyan to-kgs-green bg-clip-text text-transparent">
                  Verified Engineering Squads & Proprietary Software.
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Kaizentrix Global Solutions empowers global enterprises across BFSI, Telecom, Healthcare, and Logistics with turnkey software builds, proprietary platforms (WMS, Kaizen Defense, AI Gateway), and SLA-backed talent contracts.
              </p>

              {/* Metric Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-kgs-green" />
                  <span>11+ Years Group Legacy</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 shadow-sm">
                  <Users className="w-4 h-4 text-sky-400" />
                  <span>&lt; 48-Hour Talent Matching</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 shadow-sm">
                  <BarChart3 className="w-4 h-4 text-orange-400" />
                  <span>99.8% SLA Adherence</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-3">
                <Link
                  href="/business/requests"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-sm shadow-xl shadow-kgs-blue-500/25 transition-all hover:scale-105"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Submit Staffing / SOW Requisition</span>
                </Link>

                <Link
                  href="/business/dashboard"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-sky-500/40 text-sky-400 hover:text-white font-bold text-sm transition-all"
                >
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span>Client Dashboard (Nexus Digital Demo)</span>
                </Link>
              </div>
            </div>

            {/* Right: Rich Enterprise Composition */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl bg-slate-900/90 border-2 border-sky-500/30 p-4 shadow-2xl overflow-hidden group">
                <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-800">
                  <Image
                    src="/images/product_development.jpeg"
                    alt="KGS Proprietary Active Products"
                    fill
                    priority
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                </div>

                {/* Floating Metric Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-950/95 border border-slate-700 shadow-2xl backdrop-blur-md flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">
                      DEPLOYED ENTERPRISE SOFTWARE
                    </span>
                    <span className="text-sm font-bold text-white">WMS &bull; Kaizen Defense &bull; AI Gateway</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-kgs-green/15 text-kgs-green border border-kgs-green/30">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. PROPRIETARY PRODUCT SUITE (WMS, KAIZEN DEFENSE, CLOUD, AI) */}
      {/* ========================================================================= */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-kgs-cyan font-bold px-3 py-1 rounded-full bg-kgs-blue-500/10 border border-kgs-blue-500/30 inline-block mb-2">
              BATTLE-TESTED SOFTWARE
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              Proprietary Enterprise Software Platforms
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              Ready-to-deploy platforms engineered and maintained by Kaizentrix Global Solutions.
            </p>
          </div>

          {/* Product Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {KGS_PRODUCTS.map((prod) => (
              <button
                key={prod.id}
                onClick={() => setSelectedProduct(prod.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  selectedProduct === prod.id
                    ? "bg-gradient-to-r from-kgs-blue-600 to-sky-600 text-white shadow-lg shadow-kgs-blue-500/25"
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {prod.name}
              </button>
            ))}
          </div>

          {/* Active Product Deep Dive */}
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border-2 border-sky-500/40 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/15 text-sky-400 border border-sky-500/30">
                  {activeProduct.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                  {activeProduct.name}
                </h3>
                <p className="text-sm font-semibold text-slate-400 italic">
                  &ldquo;{activeProduct.tagline}&rdquo;
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeProduct.description}
                </p>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400">
                    Capabilities:
                  </h4>
                  {activeProduct.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-kgs-green flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap gap-2">
                  <span className="text-xs font-mono text-slate-500">BUILT FOR:</span>
                  {activeProduct.builtFor.map((user, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300">
                      {user}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto">
                  <Server className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white">Enterprise Demonstration</h4>
                <p className="text-xs text-slate-400">
                  Schedule an architectural walkthrough with our product engineering team.
                </p>
                <Link
                  href="/business/requests"
                  className="w-full py-3 rounded-xl bg-kgs-blue-600 hover:bg-kgs-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <span>Request Proposal / Live Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. STAFFING ENGAGEMENT MODELS */}
      {/* ========================================================================= */}
      <section className="py-20 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 inline-block mb-2">
              TECHNICAL TALENT SOLUTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              Flexible Staffing Models Tailored to Your Velocity
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              De-risk hiring with pre-screened developers deployed under compliant KGS payroll.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {KGS_TALENT_MODELS.map((model) => (
              <div
                key={model.id}
                className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 transition-all flex flex-col justify-between shadow-xl"
              >
                <div>
                  <h3 className="text-xl font-bold text-white">{model.title}</h3>
                  <p className="text-xs font-semibold text-sky-400 mt-1">{model.tagline}</p>
                  <p className="text-xs sm:text-sm text-slate-300 mt-4 leading-relaxed">{model.description}</p>

                  <div className="mt-6 space-y-2">
                    {model.benefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-kgs-green flex-shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800">
                  <Link
                    href="/business/requests"
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Request Candidates</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. VERIFIED CLIENT PORTFOLIO (+896 CLIENTS) */}
      {/* ========================================================================= */}
      <section className="py-20 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold px-3 py-1 rounded-full bg-kgs-green/10 border border-kgs-green/30 inline-block mb-2">
                PROVEN TRACK RECORD
              </span>
              <h2 className="text-3xl font-display font-extrabold text-white">
                Over +896 Global Clients Powered by KGS
              </h2>
            </div>
            <span className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-slate-900 border border-kgs-green/40 text-kgs-green font-bold self-start sm:self-auto">
              100% VERIFIED COMMERCIAL CLIENTS
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
            {KGS_VERIFIED_CLIENTS.map((client, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-slate-700 transition-colors">
                <div className="text-sm font-bold text-white">{client.name}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{client.industry}</div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/business/requests"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 text-white font-bold text-sm shadow-xl shadow-kgs-blue-500/25 hover:scale-105 transition-all"
            >
              <Briefcase className="w-4 h-4" />
              <span>Initiate Enterprise Requisition / RFP</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
