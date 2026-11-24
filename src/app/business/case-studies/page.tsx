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
      id: "fintech-scaleup",
      client: "Global Payments Scale-Up",
      industry: "BFSI & Core Banking",
      region: "Bangalore & London",
      headline: "Scaling Core Payment Gateway to 40,000 Transactions/sec with 0ms Dropped Packets",
      challenge: "The client was experiencing severe latency spikes and connection drops during festive flash sales on their legacy monolithic payment API, causing transaction failures and regulatory scrutiny.",
      solution: "KGS deployed a dedicated 12-engineer distributed systems pod that re-architected the ingestion engine into event-driven Golang microservices running on AWS EKS with Kafka streaming and Redis clustering.",
      results: [
        { label: "Peak Throughput", value: "40,000 TPS", sub: "Zero connection drops" },
        { label: "Deployment Speed", value: "48 Hours", sub: "Turnkey squad ramp-up" },
        { label: "P99 API Latency", value: "18 ms", sub: "Reduced from 420 ms" },
        { label: "Direct Cloud Savings", value: "-34%", sub: "Workload rightsizing" },
      ],
      quote: "“KGS provided the engineering rigor we desperately needed. Their engineers didn't just write code; they owned the architecture end-to-end and saved our peak quarter.”",
      author: "Arjun Venkat",
      role: "VP of Engineering",
    },
    {
      id: "apex-logistics",
      client: "Apex Global Logistics",
      industry: "Supply Chain & IoT",
      region: "Mumbai & Dubai",
      headline: "Automating 14 Regional Distribution Hubs with KGS Nexus Warehouse OS",
      challenge: "Manual paper-based picking logs, uncoordinated forklift dispatch, and inaccurate barcode tracking caused 4-hour dock turnaround times and frequent inventory misplacements across 14 hubs.",
      solution: "Turnkey implementation of KGS Nexus WMS integrated with automated RFID bay scanners, dynamic forklift dispatch algorithms, and a real-time SAP ERP synchronization pipeline.",
      results: [
        { label: "Turnaround Time", value: "-42%", sub: "Dock wait times slashed" },
        { label: "Inventory Accuracy", value: "99.94%", sub: "Eliminated stockouts" },
        { label: "Daily Pallets", value: "14,800+", sub: "Processed with zero errors" },
        { label: "Full Rollout", value: "90 Days", sub: "Across all 14 distribution hubs" },
      ],
      quote: "“Our warehouse turnaround dropped by 42% in the first 90 days. The real-time telemetry gave us operational predictability we had never experienced before.”",
      author: "Sarah Lindqvist",
      role: "Chief Supply Chain Officer",
    },
    {
      id: "curehealth",
      client: "CureHealth Technologies",
      industry: "Healthcare & Life Sciences",
      region: "Singapore & US",
      headline: "HIPAA-Compliant Patient Telemetry with Sub-Second Query Speeds",
      challenge: "Handling millions of confidential patient diagnostics with strict HIPAA and GDPR compliance mandates, while delivering sub-second real-time charts to clinical practitioners.",
      solution: "Engineered a zero-trust multi-tenant medical data lakehouse on Azure with field-level cryptographic encryption, automated access audit logging, and FHIR standard APIs.",
      results: [
        { label: "Compliance Score", value: "100%", sub: "Passed third-party HIPAA audit" },
        { label: "Query Speed", value: "0.45s", sub: "Real-time diagnostic search" },
        { label: "Data Ingestion", value: "12M/day", sub: "Vitals records ingested" },
        { label: "Cost Efficiency", value: "-48%", sub: "Compared to previous vendor" },
      ],
      quote: "“HIPAA compliance, automated clinical pipelines, and sub-second patient record queries. Exceptional engineering rigor from the KGS team.”",
      author: "Dr. Rajiv Menon",
      role: "Chief Information Officer",
    },
    {
      id: "omniretail",
      client: "OmniRetail Global",
      industry: "E-Commerce & Retail",
      region: "Delhi & Southeast Asia",
      headline: "Handling 10x Flash Sale Spikes with Multi-Cloud Kubernetes Failover",
      challenge: "Black Friday and festive flash sales caused severe checkout bottlenecks and downtime when traffic surged 10-fold beyond baseline capacity.",
      solution: "Implemented an automated multi-cloud failover mesh across AWS and Azure, paired with Cloud FinOps automated downscaling policies and Kaizen Defense Sentinel API rate limiting.",
      results: [
        { label: "Uptime During Sale", value: "100.0%", sub: "Zero minutes downtime" },
        { label: "Scale Handling", value: "10x", sub: "Surge traffic absorbed" },
        { label: "Cart Abandonment", value: "-22%", sub: "Immediate checkout latency" },
        { label: "Cloud Waste", value: "$420k", sub: "Auto-reclaimed post-sale" },
      ],
      quote: "“Handled 10x Black Friday traffic with 100% uptime and automated failover across AWS and Azure multi-cloud zones. Flawless execution.”",
      author: "Elena Rostov",
      role: "VP of Technology",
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
          Schedule an architect discovery session with our engineering directors. We evaluate your current stack and provide an SLA-backed execution roadmap.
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
