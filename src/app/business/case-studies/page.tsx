"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function BusinessCaseStudiesPage() {
  const showcases = [
    {
      id: "wms-application",
      industry: "Warehouse & Supply Chain",
      context: "Brochure Product Showcase",
      headline: "WMS Application — Every Item Tracked, Every Move Connected",
      challenge:
        "Warehouse operations lose visibility when inventory tracking, inbound receiving and dispatch scheduling are spread across disconnected spreadsheets.",
      solution:
        "KGS WMS Application brings inventory visibility, workflow control and smarter dispatch into one structured system from receiving through dispatch.",
      pillars: [
        { label: "Visibility", value: "Inventory", sub: "Clear stock state across bays" },
        { label: "Tracking", value: "Connected", sub: "Every item movement recorded" },
        { label: "Execution", value: "Workflow", sub: "Guided putaway and picking" },
        { label: "Outbound", value: "Dispatch", sub: "Organized carrier staging" },
      ],
      highlight:
        "Every Item Tracked, Every Move Connected — built around inventory visibility, workflow control and smarter dispatch.",
      practice: "KGS Product Development & Engineering",
    },
    {
      id: "kaizen-defense",
      industry: "Cybersecurity & Cloud Security",
      context: "Brochure Product Showcase",
      headline: "Kaizen Defense — See Threats Earlier, Secure Smarter",
      challenge:
        "Security teams managing multiple cloud accounts face fragmented alerts, delayed triage and unclear visibility across security posture.",
      solution:
        "Kaizen Defense brings cloud security signals together so security teams see threats earlier, monitor vulnerabilities and prioritize corrective action.",
      pillars: [
        { label: "Coverage", value: "Unified", sub: "Centralized security signals" },
        { label: "Detection", value: "Proactive", sub: "Identify threats earlier" },
        { label: "Governance", value: "Posture", sub: "Ongoing risk review support" },
        { label: "Standards", value: "Aligned", sub: "SOC 2 · ISO 27001 · GDPR" },
      ],
      highlight:
        "Unified cloud security and threat visibility — helping teams see threats earlier and secure smarter.",
      practice: "KGS Security & Compliance",
    },
    {
      id: "cloud-posture",
      industry: "Cloud & Infrastructure",
      context: "Brochure & Official Cloud Practice",
      headline: "Cloud Posture Management & Assessment Across Multi-Cloud Estates",
      challenge:
        "Teams planning migrations or running hybrid workloads across AWS, Azure and Google Cloud need an objective picture of readiness, risks and cost drivers.",
      solution:
        "KGS delivers Multi-Cloud Strategy & Adoption alongside Smart Cloud Assessment, Cloud Readiness Evaluation and Compliance & Security Readiness checks.",
      pillars: [
        { label: "Providers", value: "AWS · Azure · GCP", sub: "Multi-cloud architecture" },
        { label: "Assessment", value: "Readiness", sub: "Structured workload evaluation" },
        { label: "Security", value: "Compliance", sub: "Prioritized gap remediation" },
        { label: "Operations", value: "Cost View", sub: "Balanced resource utilization" },
      ],
      highlight:
        "Plan cloud architecture, migrate applications and review infrastructure readiness across AWS, Microsoft Azure and Google Cloud.",
      practice: "KGS Cloud & Infrastructure",
    },
    {
      id: "ai-gateway",
      industry: "Data Engineering, Agentic AI & AIOps",
      context: "Brochure & Official AI Practice",
      headline: "AI Gateway — Unified Model Access, Routing & Guardrails",
      challenge:
        "Organizations integrating generative models across internal teams risk fragmented credentials, uncontrolled spend and inconsistent security policies.",
      solution:
        "KGS AI Gateway provides one gateway for AI with unified model access, smart request routing, security guardrails and clear usage and cost visibility.",
      pillars: [
        { label: "Integration", value: "One Gateway", sub: "Centralized model interface" },
        { label: "Routing", value: "Smart Flow", sub: "Context-aware model selection" },
        { label: "Safety", value: "Guardrails", sub: "Access & policy enforcement" },
        { label: "Operations", value: "AI & AIOps", sub: "Usage and cost visibility" },
      ],
      highlight:
        "One Gateway for AI — combining unified model access, smart request routing, guardrails and usage visibility alongside Agentic AI and AIOps.",
      practice: "KGS Data & AI Solutions",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          SOLUTION SHOWCASES &amp; CAPABILITY BRIEFS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Platforms &amp; Solution Blueprints
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          An overview of flagship Kaizentrix product capabilities and reference architectures across warehouse systems, cloud security, multi-cloud posture and AI workflows.
        </p>
      </div>

      {/* Blueprint Dossiers */}
      <div className="space-y-8 pt-4">
        {showcases.map((item) => (
          <div
            key={item.id}
            className="p-6 sm:p-10 rounded-3xl bg-slate-900 border border-white/10 hover:border-white/20 transition-all shadow-2xl space-y-6"
          >
            {/* Top Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-sky-400 font-bold text-xs">
                  {item.industry}
                </span>
                <span className="text-xs text-slate-400 font-medium">&bull; {item.context}</span>
              </div>
              <span className="text-xs font-bold text-[#72C02C] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Capability Overview
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
              {item.headline}
            </h2>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold block">
                  Operational Need
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.challenge}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                  KGS Architecture Approach
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.solution}
                </p>
              </div>
            </div>

            {/* Capabilities Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {item.pillars.map((res, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <span className="text-lg sm:text-xl font-bold text-white font-mono block">
                    {res.value}
                  </span>
                  <span className="text-[11px] font-bold text-sky-400 block mt-0.5">
                    {res.label}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    {res.sub}
                  </span>
                </div>
              ))}
            </div>

            {/* Practice Summary */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-950 border border-blue-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-200 font-medium">
                {item.highlight}
              </p>
              <span className="text-xs font-bold text-sky-300 whitespace-nowrap self-end sm:self-auto">
                {item.practice}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0052CC]/30 via-slate-900 to-slate-950 border border-blue-500/30 text-center space-y-4">
        <h3 className="text-2xl sm:text-3xl font-bold text-white">
          Discuss a solution for your environment
        </h3>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Talk to the Kaizentrix team about product development, multi-cloud posture, security assessments or AI Gateway workflows.
        </p>
        <div className="pt-2">
          <Link
            href="/business/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-sm shadow-xl transition-all hover:scale-105"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
