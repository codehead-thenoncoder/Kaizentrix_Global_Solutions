"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  Globe2,
  Users,
  Award,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";

export default function BusinessAboutPage() {
  const pillars = [
    {
      title: "11+ Years Group Heritage",
      desc: "Founded on the core philosophy of Kaizen (continuous, incremental improvement), KGS has grown from an agile engineering collective into a global technology powerhouse serving 896+ enterprise clients.",
    },
    {
      title: "Software, Cloud & AI Specialization",
      desc: "Our rigorous evaluation methodology tests architects and full-stack squads on live distributed systems, guaranteeing day-one commit velocity and zero learning curves.",
    },
    {
      title: "Enterprise Delivery Governance",
      desc: "Every contract is backed by rigorous contractual Service Level Agreements (SLAs), including sprint velocity targets, uptime guarantees, and dedicated technical accountability.",
    },
    {
      title: "Enterprise Security & Compliance",
      desc: "Strict enterprise confidentiality, NDA protection, and dedicated engineering governance across software, cloud posture, and AI workflows.",
    },
  ];

  const centers = [
    {
      city: "Bengaluru, India",
      role: "Global Technology & AI Innovation Hub",
      address: "100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra Layout, Vijayanagar, Bengaluru, 560040",
      focus: "Software / Product Development, AI Gateway, Kaizen Defense, WMS Application & CWDP/CSAP",
    },
    {
      city: "EMEA & Africa Presence",
      role: "APAC Regional Headquarters",
      address: "UAE · Egypt · Ethiopia · Kenya · Nigeria · Angola · Botswana · South Africa",
      focus: "FinTech Architecture, Banking & Wealth Platforms, Cross-Border Telemetry",
    },
    {
      city: "North America, Europe & APAC",
      role: "North American Enterprise Delivery",
      address: "United States · Canada · Germany · Australia · India",
      focus: "Multi-Cloud Strategy (AWS, Azure, GCP), Data Engineering, Global Delivery",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          ABOUT KGS ENTERPRISE
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Engineered for Continuous Enterprise Excellence
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Kaizentrix Global Solutions powers mission-critical software builds and deploys elite engineering squads for the world’s leading digital enterprises.
        </p>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">11+</span>
          <span className="text-xs text-sky-400 font-bold block mt-1">Years Group Legacy</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Continuous Innovation</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">896+</span>
          <span className="text-xs text-[#72C02C] font-bold block mt-1">Enterprise Deliveries</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Across 18 Countries</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">13 Countries</span>
          <span className="text-xs text-purple-400 font-bold block mt-1">Squad Deployment</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Record Assembly Speed</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">99.8%</span>
          <span className="text-xs text-amber-400 font-bold block mt-1">10 Core Principles</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Contractual Guarantee</span>
        </div>
      </div>

      {/* Core Engineering Pillars */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white text-center sm:text-left">
          The Kaizentrix Advantage
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-white/10 space-y-3"
            >
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#72C02C]" />
                <span>{pillar.title}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Global Delivery Centers */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white text-center sm:text-left">
          Global Delivery Centers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {centers.map((center, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-slate-900/90 border border-white/10 flex flex-col justify-between space-y-4"
            >
              <div>
                <span className="text-[11px] font-mono text-[#72C02C] font-bold uppercase tracking-wider block">
                  {center.role}
                </span>
                <h3 className="text-lg font-bold text-white mt-1">{center.city}</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {center.address}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                  Core Specialization
                </span>
                <p className="text-xs text-sky-300 mt-1">{center.focus}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Certifications */}
      <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h3 className="text-xl font-bold text-white">Enterprise Compliance Frameworks</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            KGS operates under strict NDA confidentiality, structured quality governance, and cloud compliance readiness aligned with enterprise standards.
          </p>
        </div>
        <Link
          href="/business/contact"
          className="px-6 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-lg whitespace-nowrap self-center sm:self-auto"
        >
          Request Compliance Dossier
        </Link>
      </div>
    </div>
  );
}
