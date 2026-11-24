"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Sparkles,
  BarChart3,
  Server,
  Zap,
} from "lucide-react";

export default function BusinessCaseStudiesPage() {
  const caseStudies = [
    {
      id: "wms-application",
      client: "Retail, Distribution & Logistics",
      industry: "Warehouse Operations",
      region: "Global Supply Chain",
      headline: "WMS Application — Every Item Tracked, Every Move Connected",
      challenge: "Warehouse and distribution centers face operational blind spots when stock tracking, inbound/outbound workflows, and dispatch queues rely on fragmented manual processes.",
      solution: "KGS engineered the WMS Application to unify live inventory visibility, connected warehouse workflows, and smarter order dispatch across fulfillment operations.",
      results: [
        { label: "Tracking", value: "End-to-End", sub: "Every item tracked across bays" },
        { label: "Operations", value: "Visibility", sub: "Real-time inventory control" },
        { label: "Execution", value: "Workflow", sub: "Connected receiving & picking" },
        { label: "Fulfillment", value: "Dispatch", sub: "Smarter dispatch prioritization" },
      ],
      quote: "“Every Item Tracked, Every Move Connected — built around inventory visibility, workflow control, and smarter dispatch.”",
      author: "KGS Product Development",
      role: "Core Software Practice",
    },
    {
      id: "kaizen-defense",
      client: "BFSI, Telecom & Public Sector",
      industry: "Cybersecurity & Cloud Security",
      region: "Global Enterprise Estates",
      headline: "Kaizen Defense — See Threats Earlier, Secure Smarter",
      challenge: "Modern enterprise workloads spanning hybrid servers and cloud environments struggle with siloed logs, delayed threat correlation, and inconsistent security posture monitoring.",
      solution: "Kaizen Defense provides unified cloud security and threat visibility — pairing centralized visibility with continuous threat detection and actionable security posture management.",
      results: [
        { label: "Coverage", value: "24/7", sub: "Continuous threat monitoring" },
        { label: "Architecture", value: "Unified", sub: "Centralized security visibility" },
        { label: "Detection", value: "Proactive", sub: "See threats earlier across cloud" },
        { label: "Governance", value: "Posture", sub: "Continuous security readiness" },
      ],
      quote: "“Unified cloud security and threat visibility — enabling security teams to see threats earlier and secure smarter.”",
      author: "Kaizen Defense Architecture",
      role: "KGS Cybersecurity Practice",
    },
    {
      id: "cloud-posture",
      client: "Multi-Cloud Enterprise Adoption",
      industry: "Cloud & DevOps",
      region: "AWS · Microsoft Azure · GCP",
      headline: "Cloud Posture Management & Assessment Across Multi-Cloud Estates",
      challenge: "Organizations adopting AWS, Microsoft Azure, and Google Cloud need structured visibility into cloud readiness, workload architecture, and compliance exposure before scaling.",
      solution: "KGS delivers Multi-Cloud Strategy & Adoption paired with Smart Cloud Assessment, Cloud Readiness Evaluation, and Compliance & Security Readiness checks.",
      results: [
        { label: "Platforms", value: "3 Clouds", sub: "AWS · Microsoft Azure · GCP" },
        { label: "Evaluation", value: "Readiness", sub: "Structured cloud assessment" },
        { label: "Security", value: "Compliant", sub: "Compliance & security checks" },
        { label: "Delivery", value: "DevOps", sub: "Multi-cloud CI/CD governance" },
      ],
      quote: "“Practical multi-cloud strategy, readiness evaluation, and security governance tailored for AWS, Azure, and Google Cloud.”",
      author: "KGS Cloud & DevOps",
      role: "Cloud Competencies Practice",
    },
    {
      id: "ai-gateway-enterprise",
      client: "AI Transformation & Data Teams",
      industry: "AI / ML & Data Engineering",
      region: "13 Countries · Bengaluru HQ",
      headline: "AI Gateway — One Gateway for All Your Enterprise AI Needs",
      challenge: "Enterprise AI adoption stalls when teams connect independently to multiple model providers without centralized routing, security guardrails, or clear usage visibility.",
      solution: "KGS AI Gateway provides one unified gateway for enterprise AI — combining unified model access, smart request routing, security & guardrails, and usage & cost visibility.",
      results: [
        { label: "Integration", value: "Unified", sub: "Single gateway model access" },
        { label: "Performance", value: "Routing", sub: "Smart request orchestration" },
        { label: "Safety", value: "Guardrails", sub: "Enterprise policy enforcement" },
        { label: "Finance Ops", value: "Visibility", sub: "Central usage & cost tracking" },
      ],
      quote: "“One Gateway for AI — delivering unified model access, smart request routing, guardrails, and clear cost visibility.”",
      author: "KGS AI & Data Engineering",
      role: "AI Gateway Practice",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          PROVEN ENTERPRISE IMPACT
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Client Success Stories &amp; Case Studies
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          See how leading global enterprises in BFSI, Logistics, Healthcare, and E-Commerce scale with Kaizentrix Global Solutions.
        </p>
      </div>

      {/* Case Studies Dossiers */}
      <div className="space-y-8 pt-4">
        {caseStudies.map((study) => (
          <div
            key={study.id}
            className="p-6 sm:p-10 rounded-3xl bg-slate-900 border border-white/10 hover:border-white/20 transition-all shadow-2xl space-y-6"
          >
            {/* Top Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-sky-400 font-bold text-xs">
                  {study.industry}
                </span>
                <span className="text-xs text-slate-400 font-medium">&bull; {study.region}</span>
              </div>
              <span className="text-xs font-bold text-[#72C02C] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Verified Deployment
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
              {study.headline}
            </h2>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold block">
                  The Operational Challenge
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {study.challenge}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                  The KGS Engineering Solution
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {study.solution}
                </p>
              </div>
            </div>

            {/* Metrics Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {study.results.map((res, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <span className="text-xl sm:text-2xl font-bold text-white font-mono block">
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

            {/* Quote Block */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-950 border border-blue-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-200 italic font-medium">
                {study.quote}
              </p>
              <div className="text-right whitespace-nowrap self-end sm:self-auto">
                <span className="text-xs font-bold text-white block">{study.author}</span>
                <span className="text-[11px] text-slate-400 block">{study.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0052CC]/30 via-slate-900 to-slate-950 border border-blue-500/30 text-center space-y-4">
        <h3 className="text-2xl sm:text-3xl font-bold text-white">
          Ready to achieve similar velocity for your enterprise?
        </h3>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Schedule an engineering discovery conversation with the KGS team to discuss your product, cloud posture, cybersecurity, or talent roadmap.
        </p>
        <div className="pt-2">
          <Link
            href="/business/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-sm shadow-xl transition-all hover:scale-105"
          >
            <span>Schedule Architecture Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
