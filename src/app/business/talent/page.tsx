"use client";

import React from "react";
import Link from "next/link";
import { KGS_TALENT_MODELS, KGS_COMPANY_INFO } from "@/lib/kgsData";
import {
  Users,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Sparkles,
  GraduationCap,
  Award,
  Layers,
  Globe2,
} from "lucide-react";

export default function BusinessTalentPage() {
  const talentTracks = [
    {
      title: "Software & Product Engineering",
      stack: "Full-Stack Development · APIs · Enterprise Platforms · Cloud-Native Apps",
      model: "Contract / C2H / Permanent",
      scope: [
        "Production-grade web, backend & enterprise application delivery",
        "WMS, customer portal & distributed workflow engineering",
        "Seamless alignment with internal client delivery sprints",
      ],
    },
    {
      title: "Artificial Intelligence & Machine Learning",
      stack: "LLMs · AI Gateway Routing · Applied ML · Intelligent Automation",
      model: "Project / Dedicated Talent",
      scope: [
        "Unified model integration, smart routing & enterprise guardrails",
        "Predictive analytics & domain-specific AI assistants",
        "Responsible governance with usage & cost visibility",
      ],
    },
    {
      title: "Cloud Infrastructure, DevOps & Cybersecurity",
      stack: "AWS · Microsoft Azure · Google Cloud · Cloud Security Posture",
      model: "Contract / C2H / Advisory",
      scope: [
        "Multi-cloud adoption, readiness evaluation & infrastructure management",
        "Cloud security posture, threat visibility & Kaizen Defense integration",
        "Automated CI/CD pipelines & compliance readiness",
      ],
    },
    {
      title: "Data Engineering & Enterprise Consulting",
      stack: "Data Pipelines · Warehouse Analytics · IT Consulting · Support",
      model: "Flexible Engagement",
      scope: [
        "Structured ETL, reporting pipelines & analytics foundations",
        "IT consulting across architecture, modernization & operations",
        "Cross-ecosystem collaboration with InfyStrat & StratNex",
      ],
    },
  ];

  const academyBridgeStages = [
    {
      num: "01",
      title: "Foundational & Practical Training",
      desc: "Industry-aligned CWDP & CSAP fundamentals focusing on clean code, engineering workflows, and production tooling.",
    },
    {
      num: "02",
      title: "Live Project Exposure",
      desc: "Engineers work through structured real-world system architectures, cloud deployments, and collaborative reviews.",
    },
    {
      num: "03",
      title: "Capability Evaluation",
      desc: "Technical evaluations, code quality checks, and problem-solving assessments benchmark readiness before placement.",
    },
    {
      num: "04",
      title: "Flexible Enterprise Deployment",
      desc: "Deploy assessed engineers into Contract, Contract-to-Hire (C2H), or Permanent roles aligned with your roadmap.",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* 1. HERO HEADER */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          TALENT ACQUISITION &amp; PLACEMENT SERVICES
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Industry-Aligned Engineering Talent &amp; <span className="text-sky-400">Capability Solutions</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Scale your technical teams with KGS Talent Acquisition &amp; Placement Services across Contract, Contract-to-Hire, and Permanent models — supported by {KGS_COMPANY_INFO.experienceYears} of delivery expertise and our CWDP &amp; CSAP corporate learning ecosystem.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/business/contact"
            className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>Submit Talent Requirement</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#models"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 backdrop-blur-md transition-all"
          >
            Review Hiring Models
          </a>
        </div>
      </div>

      {/* 2. ECOSYSTEM HIGHLIGHTS BANNER */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">11+ yrs</span>
          <span className="text-xs text-sky-400 font-bold block mt-1">Staffing &amp; Tech Expertise</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Global Enterprise Delivery</span>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">+896</span>
          <span className="text-xs text-[#72C02C] font-bold block mt-1">Clients Served</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Across 7 Core Sectors</span>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">3</span>
          <span className="text-xs text-purple-400 font-bold block mt-1">Flexible Hiring Models</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Contract · C2H · Permanent</span>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">CWDP / CSAP</span>
          <span className="text-xs text-amber-400 font-bold block mt-1">Academy Talent Pipeline</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Practical Corporate Learning</span>
        </div>
      </div>

      {/* 3. CORE TECHNICAL CAPABILITY TRACKS */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            PRACTICE AREAS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Engineering &amp; Consulting Capabilities
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Specialists and delivery teams aligned directly with KGS’s Core and Other Competencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {talentTracks.map((track, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-slate-900/90 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-wider">
                    {track.model}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300">
                    KGS Competency
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">{track.title}</h3>
                <p className="text-xs text-slate-400 mt-1 font-mono">{track.stack}</p>

                <div className="mt-4 space-y-2">
                  {track.scope.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C] flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400">Aligned with enterprise delivery standards</span>
                <Link
                  href="/business/contact"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <span>Request Talent</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. THREE FLEXIBLE ENGAGEMENT MODELS */}
      <div id="models" className="space-y-6 pt-4 border-t border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            ENGAGEMENT STRUCTURE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Enterprise Staffing Engagement Models
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Clear engagement structures tailored to enterprise timelines, project scope, and long-term workforce plans.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {KGS_TALENT_MODELS.map((model) => (
            <div
              key={model.id}
              className="p-6 rounded-2xl bg-slate-900 border border-white/10 hover:border-[#72C02C]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center mb-4">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{model.title}</h3>
                <p className="text-xs font-semibold text-sky-400 mt-1">{model.tagline}</p>
                <p className="text-xs text-slate-300 mt-3 leading-relaxed">{model.description}</p>

                <div className="mt-5 space-y-2">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                    KEY CAPABILITIES:
                  </span>
                  {model.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C] flex-shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  href="/business/contact"
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors border border-white/10"
                >
                  <span>Discuss Hiring Model</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. ACADEMY TO ENTERPRISE BRIDGE */}
      <div className="space-y-6 pt-4 border-t border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            CORPORATE L&amp;D &amp; ASSESSMENT
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Structured Readiness &amp; Capability Framework
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Connecting practical technology training directly to real-world enterprise readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {academyBridgeStages.map((stage) => (
            <div key={stage.num} className="p-5 rounded-2xl bg-slate-900 border border-white/10 space-y-3">
              <span className="text-2xl font-mono font-black text-[#72C02C] block">{stage.num}</span>
              <h4 className="text-sm font-bold text-white">{stage.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 6. HIRE FROM KGS ACADEMY PIPELINE */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-950/80 via-slate-900 to-slate-950 border border-blue-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
            CWDP &amp; CSAP PIPELINE
          </span>
          <h3 className="text-2xl font-bold text-white">
            Corporate Learning &amp; Trained Engineering Talent
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Through our Corporate Workforce Development Program (CWDP), Skill Accelerator Program (CSAP), and Corporate L&amp;D tracks, KGS bridges structured learning with practical technology delivery for your organization.
          </p>
        </div>

        <Link
          href="/business/contact"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all self-start md:self-auto shrink-0"
        >
          Inquire Talent &amp; L&amp;D &rarr;
        </Link>
      </div>
    </div>
  );
}
