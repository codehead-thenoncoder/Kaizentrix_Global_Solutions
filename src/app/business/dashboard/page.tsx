"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  getBusinessProfile,
  getBusinessRequests,
  BusinessProfile,
  BusinessRequest,
} from "@/lib/mockStorage";
import {
  Building2,
  Users,
  ShieldCheck,
  FileSpreadsheet,
  PlusCircle,
  ArrowRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Layers,
} from "lucide-react";

export default function BusinessDashboardPage() {
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [requests, setRequests] = useState<BusinessRequest[]>([]);

  useEffect(() => {
    setProfile(getBusinessProfile());
    setRequests(getBusinessRequests());
  }, []);

  if (!profile) return null;

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* 1. TOP ORG BANNER */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-kgs-navy to-slate-950 border-2 border-sky-500/40 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/20 text-sky-400 border border-sky-500/30">
                CLIENT ORG: {profile.companyName}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300">
                {profile.industry}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Enterprise Dashboard &bull; {profile.contactName}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Managing dedicated staffing cohorts, proprietary product integrations, and compliance milestones under your master services agreement.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <Link
              href="/business/requests"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-kgs-blue-500/25 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Submit Staffing / RFP Request</span>
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-800/80">
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 block">ACTIVE CONTRACTORS</span>
            <span className="text-2xl font-bold text-sky-400 mt-1 block">
              {profile.activeContractorsCount} Engineers
            </span>
            <span className="text-[10px] text-kgs-green flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-3 h-3" /> Fully Compliant Payroll
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 block">ACTIVE REQUISITIONS</span>
            <span className="text-2xl font-bold text-white mt-1 block">
              {requests.length} Open Inquiries
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5 block">Across Staffing & Cloud</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 block">SLA ADHERENCE</span>
            <span className="text-2xl font-bold text-kgs-green mt-1 block">
              99.8%
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5 block">Sprint Velocity Standard</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 block">CANDIDATE SOURCING</span>
            <span className="text-2xl font-bold text-orange-400 mt-1 block">
              &lt; 48 Hours
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5 block">Average First Shortlist</span>
          </div>
        </div>
      </div>

      {/* 2. REQUISITIONS & SERVICE REQUESTS STATUS BOARD */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              Submitted Service Requests & SOW Status
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Track talent shortlists, technical interview schedules, and proposal readiness.
            </p>
          </div>
          <Link
            href="/business/requests"
            className="text-xs font-semibold text-sky-400 hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Create New Request</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-3 rounded-l-xl">Requisition ID</th>
                <th className="p-3">Category</th>
                <th className="p-3">Title / Requirement</th>
                <th className="p-3">Scope / Headcount</th>
                <th className="p-3">Budget Range</th>
                <th className="p-3">Submitted</th>
                <th className="p-3 rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-950/40">
                  <td className="p-3 font-mono font-bold text-sky-400">{req.id}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                      {req.requestType}
                    </span>
                  </td>
                  <td className="p-3 font-semibold text-white">{req.title}</td>
                  <td className="p-3 text-slate-300">{req.headcountOrScope}</td>
                  <td className="p-3 text-slate-400">{req.budgetRange}</td>
                  <td className="p-3 text-slate-500">{req.submittedDate}</td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        req.status === "Approved"
                          ? "bg-kgs-green/15 text-kgs-green border border-kgs-green/30"
                          : req.status === "Shortlisting"
                          ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                          : req.status === "Proposal Ready"
                          ? "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                          : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. ENTERPRISE SERVICE CATALOG QUICK LAUNCH */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Contract Staffing Pool</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Quickly onboard Python, Java, or React squads deployed under compliant KGS payroll.
          </p>
          <Link
            href="/business/requests"
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:underline pt-1"
          >
            <span>Request Candidates</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-kgs-cyan/15 text-kgs-cyan flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Kaizen Defense & Cloud Audit</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Commission a 1-month comprehensive multi-cloud CIS/SOC2 posture audit across AWS, Azure, and GCP.
          </p>
          <Link
            href="/business/requests"
            className="inline-flex items-center gap-1 text-xs font-semibold text-kgs-cyan hover:underline pt-1"
          >
            <span>Initiate Audit Scope</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center">
            <Briefcase className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Custom CSAP Corporate L&D</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Upskill your incoming graduate cohort with our 1-month intensive project accelerator.
          </p>
          <Link
            href="/business/requests"
            className="inline-flex items-center gap-1 text-xs font-semibold text-orange-400 hover:underline pt-1"
          >
            <span>Design Custom Cohort</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
