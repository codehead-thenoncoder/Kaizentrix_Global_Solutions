"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  ShieldCheck,
  Server,
  Zap,
  ArrowRight,
  CheckCircle2,
  Lock,
  Cpu,
  BarChart3,
  ExternalLink,
  Sparkles,
  Database,
  Cloud,
} from "lucide-react";

export default function BusinessProductsPage() {
  const products = [
    {
      id: "wms",
      name: "KGS Nexus WMS",
      tagline: "Intelligent Warehouse & Supply Chain Operating System",
      category: "Supply Chain & IoT",
      stats: "14 Hubs Deployed · 2.8M Items Handled Daily · 99.9% RFID Accuracy",
      description: "A high-performance enterprise warehouse management system that synchronizes automated conveyor lines, forklift dispatch, dynamic bay slotting, and real-time inventory telemetry.",
      features: [
        "Dynamic pick-pack-ship route optimization algorithms",
        "Sub-second barcode & RFID automated scanning telemetry",
        "Seamless ERP integrations with SAP, Oracle NetSuite, and Microsoft Dynamics",
        "Automated bay congestion mitigation and forklift queue dispatch",
        "Real-time temperature and perishable expiration monitoring",
      ],
      architecture: "Distributed Golang microservices · Apache Kafka event stream · Multi-region PostgreSQL",
      liveDemoUrl: "wms.kaizentrix.com",
    },
    {
      id: "sentinel",
      name: "Kaizen Defense Sentinel",
      tagline: "AI-Powered Cyber Threat Mitigation & API Security Mesh",
      category: "Cybersecurity & Zero-Trust",
      stats: "40M Threats Neutralized · < 1ms Edge Latency · SOC2 Type II Certified",
      description: "An automated edge defense perimeter that inspects high-volume ingress traffic, halts DDoS floods, detects credential stuffing, and identifies API abuse through behavioral machine learning.",
      features: [
        "Automated Layer 3/4/7 distributed DDoS mitigation at sub-millisecond edge latency",
        "Machine learning behavioral anomaly detection for API tokens and session hijacking",
        "Zero-Trust service-to-service cryptographic mutual TLS mesh",
        "Automated compliance audit reports for HIPAA, ISO 27001, and PCI-DSS Level 1",
        "Self-healing firewall rules with zero false positive rate in banking environments",
      ],
      architecture: "eBPF kernel telemetry · Rust edge proxies · Automated SIEM webhook integration",
      liveDemoUrl: "sentinel.kaizentrix.com",
    },
    {
      id: "finops",
      name: "Cloud FinOps Telemetry",
      tagline: "Autonomous Multi-Cloud Cost Optimization & Kubernetes Autopilot",
      category: "Cloud Infrastructure",
      stats: "$2.4M Cloud Spend Saved · AWS & Azure & GCP · -38% Compute Burn",
      description: "A continuous multi-cloud cost intelligence platform that eliminates orphan resources, rightsizes over-provisioned Kubernetes nodes, and dynamically leverages spot instances with zero SLA impact.",
      features: [
        "Automated idle compute reclamation for off-peak developer clusters",
        "Predictive Kubernetes Horizontal Pod Autoscaling (HPA) without memory thrashing",
        "Real-time cost attribution by engineering squad, microservice, and customer tenant",
        "Automated Reserved Instance (RI) and Savings Plan portfolio optimization",
        "One-click executive cloud waste audits delivered to Slack and Microsoft Teams",
      ],
      architecture: "Kubernetes Operator CRDs · Prometheus & OpenTelemetry · CloudWatch & Azure Monitor",
      liveDemoUrl: "finops.kaizentrix.com",
    },
    {
      id: "talentx",
      name: "TalentX Squad Matcher",
      tagline: "Algorithmic Engineering Assessment & Turnkey Pod Dispatch",
      category: "Capability & Staffing",
      stats: "< 48h Turnaround · 99.2% Retention Rate · Top 1% Pre-Vetted Engineers",
      description: "A specialized engineering evaluation platform that assesses senior technical talent on live distributed customer codebases, guaranteeing day-one commit readiness for enterprise clients.",
      features: [
        "Live interactive code sandbox challenges replicating real production architectures",
        "System design and architectural trade-off evaluations by senior staff engineers",
        "Automated background verification and intellectual property security screening",
        "SLA-backed turnkey pod deployment within 48 hours of requisition approval",
        "Single consolidated monthly invoicing with flexible monthly SOW contracts",
      ],
      architecture: "Isolated Docker evaluation containers · WebAssembly sandbox · Automated AI code review",
      liveDemoUrl: "talent.kaizentrix.com",
    },
  ];

  const [activeProduct, setActiveProduct] = useState(products[0]);

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          PROPRIETARY PLATFORM SUITE
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Enterprise Software Built for Operational Scale
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Battle-tested, turnkey platforms engineered and maintained by Kaizentrix Global Solutions. Ready to license or customize for your enterprise infrastructure.
        </p>
      </div>

      {/* Main Grid: Left Tabs / Selector, Right Detailed Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
        {/* Left Column: Product Selection Cards */}
        <div className="lg:col-span-5 space-y-3">
          {products.map((prod) => {
            const isSelected = activeProduct.id === prod.id;
            return (
              <button
                key={prod.id}
                onClick={() => setActiveProduct(prod)}
                className={`w-full text-left p-5 rounded-2xl transition-all border ${
                  isSelected
                    ? "bg-slate-900 border-[#0071e3] shadow-lg shadow-blue-500/10 scale-102"
                    : "bg-slate-950/80 hover:bg-slate-900 border-white/10"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono text-sky-400 font-bold uppercase tracking-wider">
                    {prod.category}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                    Production Ready
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{prod.name}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {prod.tagline}
                </p>
              </button>
            );
          })}

          <div className="p-5 rounded-2xl bg-[#0071e3]/10 border border-[#0071e3]/30 text-white space-y-3 mt-6">
            <h4 className="text-sm font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              Custom Enterprise Licensing
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Need on-premises air-gapped deployment, private cloud tenancy, or source-code escrow? We provide custom enterprise licensing agreements.
            </p>
            <Link
              href="/business/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-white"
            >
              <span>Consult an Enterprise Architect</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Column: Detailed Platform Specifications */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-white/10 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-3">
            <div>
              <span className="text-xs font-mono text-[#72C02C] font-bold uppercase tracking-wider">
                {activeProduct.category}
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">{activeProduct.name}</h2>
              <p className="text-xs text-slate-400 mt-1">{activeProduct.tagline}</p>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-sky-400 self-start sm:self-auto">
              {activeProduct.liveDemoUrl}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#72C02C] flex-shrink-0" />
            <span>{activeProduct.stats}</span>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-2">
              Platform Overview
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {activeProduct.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3">
              Core Enterprise Capabilities
            </h4>
            <div className="space-y-2.5">
              {activeProduct.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#72C02C] flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold mb-1">
              Underlying Technology Stack
            </span>
            <span className="text-xs text-sky-300 font-mono">
              {activeProduct.architecture}
            </span>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <Link
              href="/business/contact"
              className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all hover:scale-105"
            >
              Request Enterprise License Demo
            </Link>
            <Link
              href="/business/case-studies"
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/10 transition-all"
            >
              View Client Deployment Stories
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
