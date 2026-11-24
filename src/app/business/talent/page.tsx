"use client";

import React, { useState } from "react";
import Link from "next/link";
import { KGS_TALENT_MODELS, KGS_PARTNER_LOGOS } from "@/lib/kgsData";
import {
  Users,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Sparkles,
  Zap,
  Clock,
  Award,
  Code2,
  ChevronRight,
  Terminal,
  FileCheck,
} from "lucide-react";

export default function BusinessTalentPage() {
  const [selectedRole, setSelectedRole] = useState("Full-Stack Distributed Systems");

  const squadRoles = [
    {
      title: "Full-Stack Distributed Systems",
      stack: "Golang, Java Spring Boot, React, Next.js, PostgreSQL, Redis",
      experience: "Senior (6-10 yrs)",
      availability: "< 48 Hours",
      verifiedSkills: ["40k+ TPS concurrency", "Event-driven Kafka streams", "Clean Architecture & DDD"],
    },
    {
      title: "Enterprise AI & LLM Systems",
      stack: "Python, PyTorch, LangChain, LlamaIndex, Vector DBs, vLLM",
      experience: "Staff / Principal (7-12 yrs)",
      availability: "< 72 Hours",
      verifiedSkills: ["RAG & Autonomous Agents", "Model Quantization & Fine-Tuning", "Zero Data Leakage Guardrails"],
    },
    {
      title: "Multi-Cloud DevOps & SRE Pod",
      stack: "Kubernetes, Terraform, AWS, Azure, GCP, Prometheus, ArgoCD",
      experience: "Senior / Lead (5-9 yrs)",
      availability: "< 48 Hours",
      verifiedSkills: ["Zero-downtime failover", "Cloud FinOps cost optimization", "SOC2 & ISO compliance hardening"],
    },
    {
      title: "Data Engineering & Stream Analytics",
      stack: "Apache Kafka, Spark, Snowflake, dbt, Airflow, ClickHouse",
      experience: "Senior (6-10 yrs)",
      availability: "< 48 Hours",
      verifiedSkills: ["Sub-second lakehouse queries", "Real-time ETL streaming", "Data governance & lineage"],
    },
  ];

  const vettingStages = [
    {
      num: "01",
      title: "Algorithmic & Concurrency Screening",
      desc: "Live algorithmic assessment evaluating algorithmic complexity, race conditions, memory leakage, and distributed systems fundamentals.",
    },
    {
      num: "02",
      title: "Live Production Architecture Challenge",
      desc: "Candidates build and debug an active microservice in a containerized sandbox simulating enterprise traffic spikes and failover recovery.",
    },
    {
      num: "03",
      title: "System Design & Trade-Off Defense",
      desc: "Technical defense before senior KGS staff engineers defending cache invalidation, consensus mechanisms, and fault boundaries.",
    },
    {
      num: "04",
      title: "Enterprise Background & Security Vetting",
      desc: "Comprehensive identity verification, NDA execution, criminal background checks, and IP confidentiality clearance.",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* 1. HERO HEADER */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          TALENT & CAPABILITY SOLUTIONS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Elite Engineering Squads Assembled in <span className="text-sky-400">Under 48 Hours</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Scale your enterprise software capability with pre-vetted full-stack squads, specialized AI architects, and multi-cloud engineers under flexible governance models.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/business/contact"
            className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>Request Squad Requisition</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#models"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 backdrop-blur-md transition-all"
          >
            Review Engagement Models
          </a>
        </div>
      </div>

      {/* 2. STATS BANNER */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">&lt; 48h</span>
          <span className="text-xs text-sky-400 font-bold block mt-1">Deployment Speed</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">From Requisition to Day-1 Commit</span>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">Top 1%</span>
          <span className="text-xs text-[#72C02C] font-bold block mt-1">Vetting Acceptance</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Rigorously Tested Talent</span>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">99.2%</span>
          <span className="text-xs text-purple-400 font-bold block mt-1">Squad Retention</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Zero Mid-Sprint Disruption</span>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center">
          <span className="text-3xl font-extrabold text-white font-mono block">100%</span>
          <span className="text-xs text-amber-400 font-bold block mt-1">IP & NDA Protection</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Clean IP Assignment Guarantees</span>
        </div>
      </div>

      {/* 3. READY-TO-DEPLOY SPECIALIZED SQUADS */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            PRE-ASSEMBLED PODS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Turnkey Engineering Squads by Discipline
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Ready-to-deploy squads managed under senior technical leads, ready to integrate into your Jira/GitHub workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {squadRoles.map((squad, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-slate-900/90 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-wider">
                    {squad.availability} Availability
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300">
                    {squad.experience}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">{squad.title}</h3>
                <p className="text-xs text-slate-400 mt-1 font-mono">{squad.stack}</p>

                <div className="mt-4 space-y-2">
                  {squad.verifiedSkills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C] flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400">Deploy within 48 hours</span>
                <Link
                  href="/business/contact"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <span>Requisition Squad</span>
                  <ChevronRight className="w-3.5 h-3.5" />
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
            CONTRACTUAL FLEXIBILITY
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Enterprise Staffing Engagement Models
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Predictable cost structures tailored to enterprise governance, project timelines, and operational needs.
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
                    GOVERNANCE BENEFITS:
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
                  <span>Build Engagement SOW</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. 4-STAGE VETTING METHODOLOGY */}
      <div className="space-y-6 pt-4 border-t border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            QUALITY ASSURANCE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Our 4-Stage Technical Vetting Funnel
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Only engineers who pass rigorous hands-on distributed architecture challenges are admitted to the KGS Enterprise Roster.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {vettingStages.map((stage) => (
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
            DIRECT PIPELINE
          </span>
          <h3 className="text-2xl font-bold text-white">
            Hire Trained Talent from the KGS Technology Academy
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Need early-career engineers trained specifically on your tech stack? Through our Corporate Workforce Development Program (CWDP) and Skill Accelerator (CSAP), KGS trains and benchmarks junior and mid-level talent on live production repos before they join your team.
          </p>
        </div>

        <Link
          href="/business/contact"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all self-start md:self-auto shrink-0"
        >
          Request Academy Cohort Roster &rarr;
        </Link>
      </div>
    </div>
  );
}
