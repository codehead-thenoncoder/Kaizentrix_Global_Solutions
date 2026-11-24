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

  const domainDeepDives = [
    {
      name: "BFSI & Core Banking",
      metric: "40k TPS · 0ms Drops",
      clients: "Standard Bank, Nedbank Group, W1TTY, HDFC Bank Partner",
      compliance: "PCI-DSS Level 1 · SOC2 Type II · ISO 27001",
      description: "Mission-critical payment gateways, ledger synchronization, fraud detection ML pipelines, and real-time transaction streaming engineered for zero downtime during peak economic events.",
      tech: "Golang microservices, Apache Kafka, Distributed Redis, HSM cryptography",
    },
    {
      name: "Supply Chain & Logistics",
      metric: "-42% Turnaround Time",
      clients: "Apex Global Logistics, 14 Regional Hubs",
      compliance: "GS1 Standards · Real-Time RFID Telemetry · SAP ERP Connectors",
      description: "End-to-end warehouse operating platforms, automated bay dispatch, dynamic forklift queue scheduling, and perishable inventory monitoring with sub-second RFID scan response.",
      tech: "Kafka event stream, React/Next.js touch telemetry, PostgreSQL multi-region",
    },
    {
      name: "Healthcare & Life Sciences",
      metric: "100% HIPAA Score · 0.45s Query",
      clients: "CureHealth Technologies, American Hospital Clinics, Syngene",
      compliance: "HIPAA Compliant · GDPR · FHIR HL7 Standards",
      description: "Cryptographically air-gapped clinical data lakehouses, diagnostic imaging pipelines, and sub-second electronic health record search across millions of historical patient encounters.",
      tech: "Azure Health Data Services, Field-level encryption, FHIR APIs",
    },
    {
      name: "Retail & E-Commerce",
      metric: "10x Flash Sale Scale",
      clients: "OmniRetail Global, Flipkart Partner, Retail Distribution Networks",
      compliance: "Sub-second checkout · Multi-cloud active-active failover",
      description: "Resilient microservices architectures capable of absorbing 10x traffic spikes during festive promotions without cart abandonment or database lock thrashing.",
      tech: "AWS EKS + Azure AKS multi-cloud mesh, Edge CDN caching, Cloud FinOps",
    },
    {
      name: "Power Infrastructure & Data Centers",
      metric: "Tier-3 & Tier-4 Facilities",
      clients: "GTV Power Pvt. Ltd. Group Network across India",
      compliance: "99.999% High Availability · Industrial SCADA & IoT Telemetry",
      description: "Through our group ecosystem company GTV Power Pvt. Ltd., we deliver comprehensive power engineering, industrial substation automation, and turnkey data center setup across India.",
      tech: "SCADA telemetry, Industrial IoT, Substation power automation, Zero-failure power meshes",
    },
    {
      name: "Telecommunications & Media",
      metric: "Multi-Million Subscriber Scale",
      clients: "MTN, AirtelTigo, Ooredoo, Media City Qatar",
      compliance: "Telecom Regulatory Authority Standards · Sub-millisecond OSS/BSS",
      description: "High-throughput subscriber provisioning, automated billing reconciliation, and carrier-grade network performance telemetry handling millions of daily subscriber events.",
      tech: "eBPF kernel telemetry, Distributed streaming, 5G edge integration",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* 1. HERO HEADER */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          INDUSTRY VERTICALS & EXPERTISE
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Specialized Engineering for <span className="text-sky-400">Regulated & High-Load Sectors</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          From core banking gateways processing 40,000 TPS to automated warehouse operating systems and power data centers, KGS designs systems tailored to industry-specific regulatory and scale requirements.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/business/contact"
            className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>Request Industry SOW Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/business/case-studies"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 backdrop-blur-md transition-all"
          >
            Review Case Studies
          </Link>
        </div>
      </div>

      {/* 2. 6 SPECIALIZED DOMAINS GRID */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            DOMAINS THAT MATTER
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Proven Industry Architectural Blueprints
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Pre-tested architectural frameworks ensuring rapid deployment and guaranteed compliance adherence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domainDeepDives.map((domain, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-4 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="text-lg font-bold text-white">{domain.name}</h3>
                  <span className="text-[11px] font-mono font-bold text-[#72C02C] bg-[#72C02C]/10 px-2 py-0.5 rounded-full border border-[#72C02C]/20">
                    {domain.metric}
                  </span>
                </div>

                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  {domain.description}
                </p>

                <div className="mt-4 space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">Representative Clients:</span>
                    <span className="text-slate-200">{domain.clients}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">Compliance Frameworks:</span>
                    <span className="text-sky-300 font-mono text-[11px]">{domain.compliance}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">{domain.tech.split(",")[0]}...</span>
                <Link
                  href="/business/contact"
                  className="text-xs text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1"
                >
                  <span>Consult Architect</span>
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
