"use client";

/**
 * @file Student Portal Programmes Catalog (/student/programmes)
 * @module src/app/student/programmes/page
 * @description Training cohorts, syllabus highlights, and direct application triggers.
 */

import React, { useState } from "react";
import Link from "next/link";
import { KGS_PROGRAMS } from "@/lib/kgsData";
import { addStudentApplication } from "@/lib/mockStorage";
import {
  CheckCircle2,
  Send,
} from "lucide-react";

export default function StudentProgrammesPage() {
  const [appliedMsg, setAppliedMsg] = useState<string | null>(null);

  const handleApply = (programName: string, track: string) => {
    addStudentApplication({
      title: `${programName} Cohort Enrollment Application`,
      companyOrTrack: `KGS Academy (${track})`,
      roleType: "Cadet Trainee",
      notes: "Enrolment request submitted via Student Programmes explorer.",
    });
    setAppliedMsg(`Your enrolment application for ${programName} has been logged!`);
    setTimeout(() => setAppliedMsg(null), 4000);
  };

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
            ACADEMIC CURRICULUM
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
            Corporate Capability Programmes & Opportunities
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Choose between full-cycle 6-month workforce immersion or intensive 1-month career sprint.
          </p>
        </div>

        <Link
          href="/student/applications"
          className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-orange-400 hover:text-orange-300 transition-colors self-start sm:self-auto"
        >
          View My Applications &rarr;
        </Link>
      </div>

      {appliedMsg && (
        <div className="p-4 rounded-2xl bg-kgs-green/15 border border-kgs-green/40 text-kgs-green text-xs sm:text-sm font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>{appliedMsg}</span>
        </div>
      )}

      {/* Program Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {KGS_PROGRAMS.map((prog) => (
          <div
            key={prog.id}
            className="p-8 rounded-3xl bg-slate-900 border-2 border-slate-800 hover:border-orange-500/40 shadow-xl flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/30">
                  {prog.badge}
                </span>
                <span className="text-xs font-mono text-slate-400">{prog.duration}</span>
              </div>

              <div>
                <h2 className="text-2xl font-bold font-display text-white">{prog.name}</h2>
                <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mt-0.5">
                  {prog.code} &bull; {prog.type}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {prog.subtitle}
              </p>

              {/* Pillars */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                  Pillars & Focus Areas:
                </h4>
                {prog.pillars.map((pil, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                    <div className="text-xs font-bold text-white">{pil.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{pil.description}</div>
                  </div>
                ))}
              </div>

              {/* Modules / Domains */}
              <div className="pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono mb-2">
                  Curriculum Highlights:
                </h4>
                <div className="space-y-3">
                  {prog.domainsOrModules.map((dom, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
                      <span className="text-xs font-bold text-kgs-cyan block mb-1">{dom.title}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {dom.items.map((it, j) => (
                          <span
                            key={j}
                            className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300"
                          >
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">Includes mentor code review</span>
              <button
                onClick={() => handleApply(prog.name, prog.code)}
                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Apply for this Cohort</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
