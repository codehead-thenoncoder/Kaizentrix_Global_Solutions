"use client";

import React from "react";
import Link from "next/link";
import { KGS_VERIFIED_CLIENTS } from "@/lib/kgsData";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function BusinessIndustriesPage() {
  const sectorDeepDives = [
    {
      name: "Banking, FinServ & Insurance",
      metric: "BFSI Focus",
      clients: "Standard Bank, Nedbank Group, W1TTY, Old Mutual, Liberty, STANLIB",
      framework: "Software Engineering · Cloud Posture · Kaizen Defense",
      description:
        "Digital engineering, resilient cloud governance and security posture aligned with banking, financial services and insurance environments.",
      tech: "Software Engineering · Cloud & DevOps",
    },
    {
      name: "Telecommunications & Media",
      metric: "Telecom & Media",
      clients: "MTN, AirtelTigo, Ooredoo, Media City Qatar, SALAM Technology",
      framework: "Data Engineering · AI/ML · Multi-Cloud Infrastructure",
      description:
        "Digital platforms, automated data pipelines and multi-cloud infrastructure operations supporting communications and media workloads.",
      tech: "Data Engineering · AWS, Azure & GCP",
    },
    {
      name: "Retail, Distribution & Logistics",
      metric: "WMS Application",
      clients: "Supply Chain, Warehouse & Distribution Teams",
      framework: "Inventory Visibility · Workflow Control · Smarter Dispatch",
      description:
        "Supported by KGS WMS Application so every item is tracked and movements stay connected across receiving, storage and dispatch.",
      tech: "WMS Application · Workflow Control",
    },
    {
      name: "Government & Public Services",
      metric: "Security & Advisory",
      clients: "MOSIP, Sequence Cyber",
      framework: "Compliance Readiness · Security Posture · IT Consulting",
      description:
        "Technology advisory, security assessment and system architecture designed around compliance, auditability and access controls.",
      tech: "Security Assessment · IT Consulting",
    },
    {
      name: "Healthcare, Mining & Energy",
      metric: "Data & AI Solutions",
      clients: "Syngene, American Hospital Clinics, RMS, Mind Stream",
      framework: "AI Gateway · Data Engineering · Product Development",
      description:
        "Guided AI workflows via AI Gateway alongside structured data warehouses, reporting pipelines and application support.",
      tech: "AI Gateway · Data Engineering",
    },
    {
      name: "Power Infra & Data Centers",
      metric: "Group Ecosystem",
      clients: "GTV Power Pvt. Ltd. (Group Partner · India)",
      framework: "Power Infrastructure · Data Center Setup · IT Infrastructure",
      description:
        "Through our group partner GTV Power Pvt. Ltd., group capabilities extend to power infrastructure and data center setup across India alongside IT infrastructure services.",
      tech: "Power Infrastructure · Data Center Setup",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* 1. HERO HEADER */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          INDUSTRIES WE SERVE · BROCHURE PORTFOLIO
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Technology Solutions Across{" "}
          <span className="text-sky-400">7 Core Industries</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          From Banking and Telecommunications to Logistics, Retail, Energy and Public Services, KGS supports software, cloud, cybersecurity, data and talent initiatives.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/business/contact"
            className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
          >
            <span>Discuss Your Sector</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/business/case-studies"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 transition-all"
          >
            Explore Solution Showcases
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
            Domain capabilities mapped across sectors highlighted in official KGS company materials.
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
                    <span className="text-slate-400 block font-semibold text-[11px]">
                      Brochure Clients &amp; Context:
                    </span>
                    <span className="text-slate-200">{domain.clients}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">
                      Key Capabilities:
                    </span>
                    <span className="text-sky-300 font-mono text-[11px]">{domain.framework}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">{domain.tech}</span>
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

      {/* 3. CLIENTS REFERENCED IN OFFICIAL KGS BROCHURE */}
      <div className="space-y-6 pt-4 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
              BROCHURE CLIENT ROSTER
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Organizations &amp; Ecosystem Partners
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Clients and sector partners featured across Kaizentrix company credentials.
            </p>
          </div>

          <Link
            href="/business/services"
            className="text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1 shrink-0"
          >
            <span>Explore Services &amp; Products &rarr;</span>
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

      {/* 4. GTV POWER & GROUP ECOSYSTEM CALLOUT */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-950/30 via-slate-900 to-slate-950 border border-amber-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
            GROUP ECOSYSTEM CAPABILITY
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Power Infrastructure &amp; Data Center Setup Across India
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Alongside software, cloud and AI solutions, group partner{" "}
            <strong>GTV Power Pvt. Ltd.</strong> extends capabilities into power infrastructure and data center setup across India.
          </p>
        </div>

        <Link
          href="/business/contact"
          className="px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs uppercase tracking-wider shadow-lg transition-all shrink-0 self-start md:self-auto"
        >
          Discuss Infrastructure &rarr;
        </Link>
      </div>
    </div>
  );
}
