"use client";

import React from "react";
import Link from "next/link";
import { KGS_COMPANY_INFO } from "@/lib/kgsData";
import { CheckCircle2, ArrowRight, MapPin } from "lucide-react";

export default function BusinessAboutPage() {
  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          ABOUT KAIZENTRIX GLOBAL SOLUTIONS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Continuous Innovation. Global Impact.
        </h1>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
          {KGS_COMPANY_INFO.officialStory}
        </p>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          {KGS_COMPANY_INFO.officialTeamNote}
        </p>
      </div>

      {/* Approved Official Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {KGS_COMPANY_INFO.officialMetrics.map((metric) => (
          <div
            key={metric.label}
            className="p-5 rounded-2xl bg-slate-900 border border-white/10 text-center"
          >
            <span className="text-3xl font-extrabold text-white font-mono block">
              {metric.value}
            </span>
            <span className="text-xs text-sky-400 font-semibold block mt-1">
              {metric.label}
            </span>
          </div>
        ))}
      </div>

      {/* The Kaizentrix Way — 10 Official Principles */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            THE KAIZENTRIX WAY
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            10 Principles of Continuous Excellence
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            How we plan projects, collaborate with customers and continually improve our delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {KGS_COMPANY_INFO.principles.map((p) => (
            <div
              key={p.num}
              className="p-6 rounded-2xl bg-slate-900/90 border border-white/10 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2.5">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 border border-sky-500/20">
                    {String(p.num).padStart(2, "0")}
                  </span>
                  <span>{p.title}</span>
                </h3>
              </div>
              <p className="text-xs font-semibold text-[#72C02C] italic">
                &ldquo;{p.tagline}&rdquo;
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 6 Core Values (from Official About Us page) */}
      <div className="space-y-6 pt-4 border-t border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
            HOW WE WORK
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Our Values
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Six values guide how we make decisions, deliver projects and work with clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {KGS_COMPANY_INFO.officialValues.map((val) => (
            <div
              key={val.title}
              className="p-6 rounded-2xl bg-slate-900 border border-white/10 space-y-2.5"
            >
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#72C02C] shrink-0" />
                <span>{val.title}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bengaluru HQ & Group Ecosystem */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-white/10">
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-slate-900 border border-white/10 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            BENGALURU OFFICE
          </span>
          <h3 className="text-xl font-bold text-white">{KGS_COMPANY_INFO.name}</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {KGS_COMPANY_INFO.contact.address}
          </p>
          <div className="pt-2 space-y-1 text-xs text-slate-300">
            <p>Phone: {KGS_COMPANY_INFO.contact.combinedPhone}</p>
            <p>Email: {KGS_COMPANY_INFO.contact.email}</p>
            <p>Hours: {KGS_COMPANY_INFO.contact.hours}</p>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {KGS_COMPANY_INFO.groupEcosystem.map((entity) => (
            <div
              key={entity.name}
              className="p-5 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col justify-between space-y-3"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 font-bold">
                  {entity.badge}
                </span>
                <h4 className="text-base font-bold text-white mt-1">{entity.name}</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{entity.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h3 className="text-xl font-bold text-white">Discuss Your Requirements</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Ask our Bengaluru engineering and consulting team about cloud infrastructure, security assessments, Data &amp; AI, or software delivery.
          </p>
        </div>
        <Link
          href="/business/contact"
          className="px-6 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs uppercase tracking-wider shadow-lg whitespace-nowrap self-center sm:self-auto flex items-center gap-2"
        >
          <span>Get in Touch</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
