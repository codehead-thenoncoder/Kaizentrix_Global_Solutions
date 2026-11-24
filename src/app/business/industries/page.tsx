"use client";

import React from "react";
import Link from "next/link";
import { KGS_INDUSTRIES, KGS_VERIFIED_CLIENTS } from "@/lib/kgsData";
import {
  Landmark,
  RadioTower,
  ShoppingCart,
  PlaneTakeoff,
  Factory,
  Flame,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe2,
  Server,
  Lock,
} from "lucide-react";

export default function BusinessIndustriesPage() {
  const iconMap: Record<string, any> = {
    Landmark,
    RadioTower,
    ShoppingCart,
    PlaneTakeoff,
    Factory,
    Flame,
    Building2,
  };

  const sectorDeepDives = [
    {
      name: "Banking, FinServ & Insurance",
      metric: "Core Focus Sector",
      clients: "Standard Bank, Nedbank Group, W1TTY, Old Mutual, Liberty, STANLIB",
      framework: "Software Engineering · Cloud Posture · Kaizen Defense",
      description: "Digital engineering, resilient cloud governance, and unified security posture tailored to high-trust banking, financial services, and insurance environments.",
      tech: "Software Engineering, Cloud & DevOps, Kaizen Defense",
    },
    {
      name: "Telecommunications & Media",
      metric: "Carrier & Digital",
      clients: "MTN, AirtelTigo, Ooredoo, Media City Qatar, SALAM Technology",
      framework: "Data Engineering · AI/ML · Multi-Cloud Infrastructure",
      description: "High-scale digital platforms, automated data pipelines, and resilient cloud infrastructure supporting telecom networks and media operations.",
      tech: "Data Engineering, Multi-Cloud AWS/Azure/GCP, IT Infrastructure",
    },
    {
      name: "Retail, Distribution & Logistics",
      metric: "WMS Application",
      clients: "Enterprise Retail, Supply Chain & Logistics Operators",
      framework: "Inventory Visibility · Workflow Control · Smarter Dispatch",
      description: "Built around KGS WMS Application so every item is tracked and every movement connected across receiving, storage, fulfillment, and dispatch.",
      tech: "WMS Application, Workflow Control, Analytics & ERP Integration",
    },
    {
      name: "Government & Public Services",
      metric: "Identity & Security",
      clients: "MOSIP, Sequence Cyber, Public Digital Initiatives",
      framework: "Compliance Readiness · Security Posture · IT Consulting",
      description: "Structured IT consulting, compliance-ready cloud posture assessment, and cybersecurity capabilities for public-scale digital initiatives.",
      tech: "Cloud Posture Assessment, Kaizen Defense, IT Consulting",
    },
    {
      name: "Life Sciences, Mining & Energy",
      metric: "Data & AI Gateway",
      clients: "Syngene, American Hospital Clinics, RMS, Mind Stream",
      framework: "AI Gateway · Data Engineering · Product Development",
      description: "Controlled enterprise AI access via AI Gateway alongside resilient data engineering and sector-specific software solutions.",
      tech: "AI Gateway, Data Engineering, Software Product Development",
    },
    {
      name: "Power Infra & Data Centers",
      metric: "GTV Power Ecosystem",
      clients: "GTV Power Pvt. Ltd. (Group Partner · Across India)",
      framework: "Power Infrastructure · Data Center Setup · IT Infrastructure",
      description: "Through our group company GTV Power Pvt. Ltd., we extend capabilities into power infrastructure and data center setup across India alongside enterprise IT management.",
      tech: "Power Infrastructure, Data Center Setup, IT Infra Management",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* 1. HERO HEADER */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          INDUSTRIES WE SERVE · +896 CLIENTS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Engineering &amp; Technology Solutions Across <span className="text-sky-400">7 Core Industries</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          From Banking, FinServ and Telecom to Logistics, Retail, Energy and Public Services, KGS partners with global organizations across 13 countries to deliver durable software, cloud, AI, security, and talent solutions.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/business/contact"
            className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>Request Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/business/case-studies"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 backdrop-blur-md transition-all"
          >
            Explore Solution Blueprints
          </Link>
        </div>
      </div>

      {/* 2. SPECIALIZED INDUSTRY DOMAINS GRID */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            INDUSTRY ALIGNMENT
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Industry Verticals &amp; Solution Focus
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Real enterprise capabilities mapped across KGS’s verified client sectors and active products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectorDeepDives.map((domain, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-4 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/10 gap-2">
                  <h3 className="text-lg font-bold text-white">{domain.name}</h3>
                  <span className="text-[11px] font-mono font-bold text-[#72C02C] bg-[#72C02C]/10 px-2 py-0.5 rounded-full border border-[#72C02C]/20 shrink-0">
                    {domain.metric}
                  </span>
                </div>

                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  {domain.description}
                </p>

                <div className="mt-4 space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">Verified Clients &amp; Ecosystem:</span>
                    <span className="text-slate-200">{domain.clients}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">Key Capabilities:</span>
                    <span className="text-sky-300 font-mono text-[11px]">{domain.framework}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">{domain.tech.split(",")[0]}</span>
                <Link
                  href="/business/contact"
                  className="text-xs text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1"
                >
                  <span>Discuss Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. VERIFIED GLOBAL ENTERPRISE CLIENTS ROSTER */}
      <div className="space-y-6 pt-4 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
              VERIFIED PORTFOLIO
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Trusted by Leading Global Enterprises
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Enterprises that rely on KGS for digital engineering, mission-critical infrastructure, and elite squads.
            </p>
          </div>

          <Link
            href="/business/case-studies"
            className="text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1 shrink-0"
          >
            <span>Explore In-Depth Case Studies &rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {KGS_VERIFIED_CLIENTS.map((client, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-between hover:border-white/25 transition-all"
            >
              <div>
                <p className="text-sm font-bold text-white">{client.name}</p>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  {client.industry}
                </span>
              </div>
              <ShieldCheck className="w-4 h-4 text-[#72C02C] shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* 4. GTV POWER & DATA CENTER ECOSYSTEM CALLOUT */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-950/30 via-slate-900 to-slate-950 border border-amber-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
            GROUP ECOSYSTEM CAPABILITY
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Data Center Setup & Power Infrastructure across India
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Through our group company <strong>GTV Power Pvt. Ltd.</strong>, we extend our enterprise capabilities beyond software to physical high-voltage electrical infrastructure, industrial substations, and Tier-3/4 data center facilities nationwide.
          </p>
        </div>

        <Link
          href="/business/contact"
          className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all shrink-0 self-start md:self-auto"
        >
          Inquire Infrastructure &rarr;
        </Link>
      </div>
    </div>
  );
}
