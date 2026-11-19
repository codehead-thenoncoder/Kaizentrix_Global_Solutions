"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InteractiveCard3D } from "@/components/interactive/InteractiveCard3D";
import { KaizenCharacter } from "@/components/character/KaizenCharacter";
import { PreloaderModal } from "@/components/preloader/PreloaderModal";
import {
  KGS_COMPANY_INFO,
  KGS_PRODUCTS,
  KGS_PROGRAMS,
  KGS_PROGRESSION_LIFECYCLE,
  KGS_TALENT_MODELS,
  KGS_PARTNER_LOGOS,
  KGS_VERIFIED_CLIENTS,
  KGS_INDUSTRIES,
} from "@/lib/kgsData";
import {
  ArrowRight,
  GraduationCap,
  Building2,
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  CheckCircle2,
  Globe2,
  Compass,
  Code2,
  Zap,
  Terminal,
  Server,
  Cloud,
  ChevronRight,
} from "lucide-react";

export default function HomePage() {
  const [showPreloader, setShowPreloader] = useState(false);
  const [activeProductTab, setActiveProductTab] = useState(KGS_PRODUCTS[0].id);

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 pt-16">
        {/* ========================================================================= */}
        {/* 1. HERO SECTION (Inspired by Dhee Coding Lab & KGS Creative Direction) */}
        {/* ========================================================================= */}
        <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28 border-b border-slate-800/60">
          {/* Ambient Lighting & Mesh Gradients */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-kgs-blue-600/20 via-kgs-cyan/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute -top-24 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-1/3 right-10 w-80 h-80 bg-kgs-green/10 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Bold Headline & Value Proposition */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                {/* Top Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-medium text-slate-300 shadow-inner">
                  <span className="w-2 h-2 rounded-full bg-kgs-green animate-ping" />
                  <span className="text-kgs-cyan font-semibold">11+ Years of Group Excellence</span>
                  <span className="text-slate-600">&bull;</span>
                  <span className="text-orange-400 font-semibold">+896 Clients Served</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.12]">
                  Continuous Innovation,{" "}
                  <span className="bg-gradient-to-r from-kgs-cyan via-kgs-blue-400 to-kgs-green bg-clip-text text-transparent">
                    Global Impact.
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                  Kaizentrix Global Solutions bridges ambitious talent with world-class engineering. Master industry-grade competencies through{" "}
                  <span className="text-orange-400 font-semibold">CWDP & CSAP</span> programs or scale enterprise digital products with verified technical teams.
                </p>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                  {/* Student Portal CTA */}
                  <Link
                    href="/student"
                    className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all hover:scale-102"
                  >
                    <GraduationCap className="w-5 h-5" />
                    <span>Enter Student Campus</span>
                  </Link>

                  {/* Business Portal CTA */}
                  <Link
                    href="/business"
                    className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-700 hover:to-sky-700 text-white font-bold text-sm shadow-lg shadow-kgs-blue-500/25 transition-all hover:scale-102"
                  >
                    <Building2 className="w-5 h-5" />
                    <span>Enter Business Suite</span>
                  </Link>

                  {/* Interactive Preloader / Tour Launcher */}
                  <button
                    onClick={() => setShowPreloader(true)}
                    className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-sm font-semibold transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                    <span>Animated Tour</span>
                  </button>
                </div>

                {/* Hero Stat Counters */}
                <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80 max-w-xl mx-auto lg:mx-0">
                  <div>
                    <div className="text-2xl font-bold font-display text-white">11+</div>
                    <div className="text-xs text-slate-400">Years Tech Legacy</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-display text-orange-400">+896</div>
                    <div className="text-xs text-slate-400">Enterprise Clients</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-display text-kgs-cyan">13</div>
                    <div className="text-xs text-slate-400">Global Locations</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-display text-kgs-green">30+</div>
                    <div className="text-xs text-slate-400">Partner Networks</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Character + Twin Portals Interactive Visual */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <InteractiveCard3D glowColor="blue" className="w-full max-w-md p-6 bg-slate-900/95 border-slate-800">
                  <div className="text-center mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-kgs-cyan font-bold">
                      KGS PORTAL DISPATCHER
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">
                      Choose Your Digital Experience
                    </h3>
                  </div>

                  {/* Mascot In Action */}
                  <div className="flex justify-center my-2">
                    <KaizenCharacter
                      pose="wave"
                      size="md"
                      speechText="Welcome! Click either gateway below to launch your session!"
                    />
                  </div>

                  {/* Twin Door Preview Buttons */}
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <Link
                      href="/student"
                      className="group p-3 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-left transition-all"
                    >
                      <div className="flex items-center justify-between text-orange-400 mb-1">
                        <GraduationCap className="w-4 h-4" />
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                      <div className="text-xs font-bold text-white">Talent Portal</div>
                      <div className="text-[11px] text-slate-400">CWDP & Career Tracks</div>
                    </Link>

                    <Link
                      href="/business"
                      className="group p-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-left transition-all"
                    >
                      <div className="flex items-center justify-between text-sky-400 mb-1">
                        <Building2 className="w-4 h-4" />
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                      <div className="text-xs font-bold text-white">Business Suite</div>
                      <div className="text-[11px] text-slate-400">Staffing & Solutions</div>
                    </Link>
                  </div>
                </InteractiveCard3D>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. THE KGS CORE TRIAD & GROUP ECOSYSTEM */}
        {/* ========================================================================= */}
        <section className="py-20 bg-slate-900/40 border-b border-slate-800/60 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-cyan font-bold">
                PROVEN GROUP ECOSYSTEM
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                11+ Years of Continuous Engineering Excellence
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
                Kaizentrix Global Solutions operates at the nexus of people, technology, and products alongside established group entities delivering end-to-end IT, advisory, and datacenter infrastructure across India and worldwide.
              </p>
            </div>

            {/* Triad 3-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="rounded-2xl bg-slate-900/90 border border-orange-500/30 p-6 relative overflow-hidden shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 mb-4">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">People (Talent Capability)</h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                  Bridge the gap between academia and production requirements with immersive 6-month CWDP and 1-month CSAP programs led by seasoned engineering architects.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-xs font-semibold text-orange-400">
                  Contract &bull; Contract-to-Hire &bull; Permanent
                </div>
              </div>

              <div className="rounded-2xl bg-slate-900/90 border border-kgs-cyan/30 p-6 relative overflow-hidden shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-kgs-cyan/15 border border-kgs-cyan/30 flex items-center justify-center text-kgs-cyan mb-4">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Technology (Engineering)</h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                  Full-cycle custom product engineering, multi-cloud governance (AWS, Azure, GCP), cybersecurity telemetry, and AI Gateway infrastructure for high-scale applications.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-xs font-semibold text-kgs-cyan">
                  AI/ML &bull; Cloud DevOps &bull; Cyber Posture
                </div>
              </div>

              <div className="rounded-2xl bg-slate-900/90 border border-kgs-green/30 p-6 relative overflow-hidden shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-kgs-green/15 border border-kgs-green/30 flex items-center justify-center text-kgs-green mb-4">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Products (Proprietary Tech)</h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                  Battle-tested proprietary products including enterprise WMS Warehouse Systems, Kaizen Defense unified cloud security, and multi-model AI routing gateways.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-xs font-semibold text-kgs-green">
                  WMS &bull; Kaizen Defense &bull; AI Gateway
                </div>
              </div>
            </div>

            {/* Group Companies Grid */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6">
              <h4 className="text-xs uppercase tracking-widest text-slate-400 font-mono text-center mb-6">
                Group Companies & Strategic Partners
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {KGS_COMPANY_INFO.groupEcosystem.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-kgs-blue-500/10 text-kgs-cyan border border-kgs-blue-500/20">
                      {item.badge}
                    </span>
                    <h5 className="text-sm font-bold text-white mt-2">{item.name}</h5>
                    <p className="text-xs text-slate-400 mt-1">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. PROPRIETARY PRODUCT SHOWCASE (Inspired by ThreeUI) */}
        {/* ========================================================================= */}
        <section className="py-20 border-b border-slate-800/60 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold">
                  ACTIVE PRODUCTS
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                  Engineered for High-Stakes Operations
                </h2>
                <p className="text-slate-400 text-sm mt-2 max-w-xl">
                  Real enterprise software developed and maintained by KGS engineers across logistics, cloud cybersecurity, and generative AI.
                </p>
              </div>
              <Link
                href="/services"
                className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-kgs-cyan hover:underline"
              >
                <span>View all service specifications</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Product Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-800 pb-4">
              {KGS_PRODUCTS.map((prod) => (
                <button
                  key={prod.id}
                  onClick={() => setActiveProductTab(prod.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    activeProductTab === prod.id
                      ? "bg-kgs-blue-600 text-white shadow-md shadow-kgs-blue-500/20 font-semibold"
                      : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {prod.name}
                </button>
              ))}
            </div>

            {/* Active Product Detailed 3D Card */}
            {(() => {
              const current = KGS_PRODUCTS.find((p) => p.id === activeProductTab) || KGS_PRODUCTS[0];
              return (
                <InteractiveCard3D glowColor="cyan" className="p-8 sm:p-10 bg-slate-900/90 border-slate-800">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-kgs-cyan/10 text-kgs-cyan border border-kgs-cyan/20">
                        {current.badge}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                        {current.name}
                      </h3>
                      <p className="text-slate-300 text-sm font-medium italic">
                        &ldquo;{current.tagline}&rdquo;
                      </p>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {current.description}
                      </p>

                      <div className="space-y-2 pt-2">
                        {current.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-kgs-green flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-slate-500 font-mono">BUILT FOR:</span>
                        {current.builtFor.map((user, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md text-[11px] bg-slate-800 text-slate-300 border border-slate-700/80"
                          >
                            {user}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-center">
                      <div className="w-16 h-16 rounded-2xl bg-kgs-blue-500/15 border border-kgs-blue-500/30 flex items-center justify-center text-kgs-cyan mb-4 animate-pulse">
                        <Server className="w-8 h-8" />
                      </div>
                      <h4 className="text-base font-bold text-white">Enterprise Ready Architecture</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs">
                        Deployed with high-availability microservices, zero-trust telemetry, and multi-tenant audit isolation.
                      </p>
                      <Link
                        href="/business"
                        className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-kgs-blue-600 hover:bg-kgs-blue-500 text-white text-xs font-semibold shadow-md transition-colors"
                      >
                        <span>Request Demonstration</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </InteractiveCard3D>
              );
            })()}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. CORPORATE LEARNING: CWDP & CSAP */}
        {/* ========================================================================= */}
        <section className="py-20 bg-slate-900/30 border-b border-slate-800/60 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
                TALENT CAPABILITY ENGINE
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Corporate Learning & Development Programs
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-3">
                Selected candidates transition into live customer-facing projects through rigorous, mentor-backed capability building.
              </p>
            </div>

            {/* CWDP vs CSAP Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {KGS_PROGRAMS.map((prog) => (
                <div
                  key={prog.id}
                  className="rounded-2xl bg-slate-900/90 border-2 border-slate-800 hover:border-orange-500/40 p-8 shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                      {prog.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400">Duration: {prog.duration}</span>
                  </div>

                  <h3 className="text-2xl font-bold font-display text-white">{prog.name}</h3>
                  <p className="text-xs font-semibold text-orange-400 mt-1 uppercase tracking-wider">
                    {prog.code} &bull; {prog.type}
                  </p>
                  <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                    {prog.subtitle}
                  </p>

                  {/* Pillars */}
                  <div className="mt-6 space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Core Program Pillars:
                    </h4>
                    {prog.pillars.map((pil, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                        <div className="text-xs font-bold text-white">{pil.title}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{pil.description}</div>
                      </div>
                    ))}
                  </div>

                  {/* Action Link */}
                  <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <Link
                      href="/student"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:underline"
                    >
                      <span>Explore Enrollment & Opportunities</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* 6-Stage Progression Lifecycle */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-8">
              <h3 className="text-lg font-bold text-white text-center mb-2">
                The 6-Stage Career Progression Pathway
              </h3>
              <p className="text-xs text-slate-400 text-center max-w-lg mx-auto mb-8">
                From day-one orientation to certified deployment into global customer projects.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                {KGS_PROGRESSION_LIFECYCLE.map((stage) => (
                  <div
                    key={stage.step}
                    className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center relative group hover:border-orange-500/40 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 font-bold text-xs flex items-center justify-center mx-auto mb-2 border border-orange-500/40">
                      {stage.step}
                    </div>
                    <h4 className="text-xs font-bold text-white leading-snug">{stage.name}</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-tight">{stage.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. TALENT ACQUISITION & STAFFING SERVICES */}
        {/* ========================================================================= */}
        <section className="py-20 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
                ENTERPRISE WORKFORCE SOLUTIONS
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Talent Acquisition & Placement Models
              </h2>
              <p className="text-slate-400 text-sm mt-3">
                Flexible engagement models tailored to project velocity, compliance requirements, and long-term tech roadmap scaling.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {KGS_TALENT_MODELS.map((model) => (
                <div
                  key={model.id}
                  className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between hover:border-sky-500/40 transition-all hover:-translate-y-1"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white">{model.title}</h3>
                    <p className="text-xs font-medium text-sky-400 mt-1">{model.tagline}</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                      {model.description}
                    </p>

                    <div className="mt-5 space-y-2">
                      {model.benefits.map((b, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800">
                    <Link
                      href="/talent"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:underline"
                    >
                      <span>Explore Staffing Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. PARTNER NETWORKS & VERIFIED CLIENTS */}
        {/* ========================================================================= */}
        <section className="py-20 bg-slate-900/40 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-cyan font-bold">
                PARTNER ECOSYSTEM & CLIENTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Trusted by 30+ Global Partner Networks
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Our talent cohorts and engineering teams deliver impact across top-tier multinational corporations.
              </p>
            </div>

            {/* Partner Network Chips */}
            <div className="flex flex-wrap justify-center gap-2.5 max-w-5xl mx-auto mb-16">
              {KGS_PARTNER_LOGOS.map((name, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white hover:border-kgs-blue-500/50 hover:bg-slate-800/90 transition-all shadow-sm"
                >
                  {name}
                </div>
              ))}
            </div>

            {/* Verified Clients Showcase (+896 clients) */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-slate-800 gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Representative Client Portfolio</h3>
                  <p className="text-xs text-slate-400">Cross-industry engagements across BFSI, Telecom, Healthcare & Media</p>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-kgs-green/10 text-kgs-green border border-kgs-green/20 font-bold self-start sm:self-auto">
                  +896 CLIENTS CONFIRMED
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
                {KGS_VERIFIED_CLIENTS.map((client, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/60">
                    <div className="text-sm font-bold text-slate-200">{client.name}</div>
                    <div className="text-[11px] text-slate-500">{client.industry}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 7. GLOBAL FOOTPRINT (13 Countries across 4 Continents) */}
        {/* ========================================================================= */}
        <section className="py-20 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold">
                GLOBAL FOOTPRINT
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Delivering Technology Across 13 Countries
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                From our corporate headquarters in Bengaluru to North America, Europe, Middle East, and Africa.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {KGS_COMPANY_INFO.globalPresence.map((loc, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-kgs-blue-500/40 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-white">{loc.country}</span>
                    <span className="text-[10px] text-slate-500 uppercase">{loc.region}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{loc.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 8. BOTTOM HIGH-IMPACT DUAL CTA */}
        {/* ========================================================================= */}
        <section className="py-20 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-r from-kgs-blue-950 via-slate-900 to-slate-950 border-2 border-kgs-blue-500/40 p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-kgs-blue-600/20 rounded-full blur-3xl pointer-events-none" />

              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest text-yellow-300 bg-yellow-400/10 border border-yellow-400/20 mb-4 font-bold">
                READY TO COMMENCE?
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white max-w-xl mx-auto">
                Join the Next Generation of Technology Innovation
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mt-3 mb-8">
                Whether you are an aspiring engineer seeking hands-on project mastery or an enterprise scaling mission-critical platforms, KGS is your partner in growth.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/student"
                  className="px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/20 transition-all hover:scale-105"
                >
                  Apply to CWDP/CSAP &rarr;
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm transition-all"
                >
                  Schedule Corporate Consultation
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Signature Preloader / Portal Selection */}
      <PreloaderModal
        isOpen={showPreloader}
        onClose={() => setShowPreloader(false)}
        initialScene={1}
      />
    </div>
  );
}
