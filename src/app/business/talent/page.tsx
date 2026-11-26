"use client";

import React from "react";
import Link from "next/link";
import {
  KGS_TALENT_MODELS,
  KGS_TALENT_ROLES,
  KGS_COMPANY_INFO,
} from "@/lib/kgsData";
import {
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Users,
} from "lucide-react";

export default function BusinessTalentPage() {
  const howItWorks = [
    {
      step: "01",
      title: "Share Your Requirements",
      desc: "Tell us the role, skills and whether you need contract, part-time or full-time support.",
    },
    {
      step: "02",
      title: "Review Candidates",
      desc: "Within 48 hours, we present pre-screened candidates from our talent network.",
    },
    {
      step: "03",
      title: "Interview & Select",
      desc: "Interview the candidates and choose the right fit before committing to an engagement.",
    },
    {
      step: "04",
      title: "Onboard Your Team",
      desc: "Your hire starts within days. Adjust the team as your project requirements change.",
    },
  ];

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* 1. HERO HEADER */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          TALENT-AS-A-SERVICE · INTERNSHIP PROGRAMS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Skilled Technology Workforce,{" "}
          <span className="text-sky-400">On Demand</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Add experienced technology professionals to your team or engage specialists to lead a project across AI, cloud, cybersecurity, full-stack software and data engineering.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/business/contact"
            className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
          >
            <span>Discuss Staffing Needs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#models"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 transition-all"
          >
            Review Hiring Models
          </a>
        </div>
      </div>

      {/* 2. APPROVED OVERVIEW METRICS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {KGS_COMPANY_INFO.officialMetrics.map((m) => (
          <div
            key={m.label}
            className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center"
          >
            <span className="text-3xl font-extrabold text-white font-mono block">
              {m.value}
            </span>
            <span className="text-xs text-sky-400 font-semibold block mt-1">
              {m.label}
            </span>
          </div>
        ))}
      </div>

      {/* 3. CORE SPECIALIST ROLES (OFFICIAL /services) */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            PRACTICE AREAS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Engineering &amp; Operations Specialists
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Role areas aligned directly with KGS’s cloud, security, software, data and AI services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {KGS_TALENT_ROLES.map((role) => (
            <div
              key={role.title}
              className="p-6 rounded-2xl bg-slate-900/90 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{role.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  {role.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Contract · C2H · Full-Time</span>
                <Link
                  href="/business/contact"
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1"
                >
                  <span>Inquire</span>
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
            Staffing &amp; Placement Models
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Structured hiring arrangements tailored to project scope and team plans.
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

      {/* 5. HOW IT WORKS */}
      <div className="space-y-6 pt-4 border-t border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            DELIVERY WORKFLOW
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            How It Works
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            From requirements sharing to candidate review, interviews and onboarding.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {howItWorks.map((stage) => (
            <div key={stage.step} className="p-5 rounded-2xl bg-slate-900 border border-white/10 space-y-3">
              <span className="text-2xl font-mono font-black text-[#72C02C] block">{stage.step}</span>
              <h3 className="text-sm font-bold text-white">{stage.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 6. INTERNSHIP PROGRAMS LINK */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-950/70 via-slate-900 to-slate-950 border border-blue-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
            EARLY-CAREER PATHWAYS · CWDP &amp; CSAP
          </span>
          <h3 className="text-2xl font-bold text-white">
            Technology Internship Programs
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            KGS runs practical technology internships across Python Full Stack, Java Full Stack, Data Engineering and AI / ML — alongside our CWDP &amp; CSAP corporate workforce pathways.
          </p>
        </div>

        <Link
          href="/student"
          className="px-6 py-3 rounded-full bg-white text-slate-950 hover:bg-slate-100 font-semibold text-xs uppercase tracking-wider shadow-lg transition-all self-start md:self-auto shrink-0 flex items-center gap-2"
        >
          <span>Explore Internship Portal</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
