"use client";

/**
 * @file Student Portal Applications Tracker (/student/applications)
 * @module src/app/student/applications/page
 * @description Displays and manages submitted student program and internship applications.
 */

import React, { useState, useEffect } from "react";
import {
  getStudentApplications,
  addStudentApplication,
  StudentApplication,
} from "@/lib/mockStorage";
import { KaizenCharacter } from "@/components/character/KaizenCharacter";
import {
  Send,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  Filter,
} from "lucide-react";

export default function StudentApplicationsPage() {
  const [apps, setApps] = useState<StudentApplication[]>([]);
  const [filter, setFilter] = useState<string>("All");
  const [showNewForm, setShowNewForm] = useState(false);

  // Form states
  const [formTitle, setFormTitle] = useState("");
  const [formCompany, setFormCompany] = useState("");
  const [formRole, setFormRole] = useState("Full-Stack Python Intern");
  const [formNotes, setFormNotes] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    setApps(getStudentApplications());
  }, []);

  const handleCreateApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formTitle.trim() || !formCompany.trim()) {
      setError("Please provide the Position / Program Title and Target Track.");
      return;
    }

    const created = addStudentApplication({
      title: formTitle.trim(),
      companyOrTrack: formCompany.trim(),
      roleType: formRole,
      notes: formNotes.trim() || "Application submitted via student portal. Verification pending.",
    });

    setApps(getStudentApplications());
    setSuccessMsg(`Application ${created.id} submitted successfully!`);
    setShowNewForm(false);
    setFormTitle("");
    setFormCompany("");
    setFormNotes("");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const filteredApps = apps.filter((a) => {
    if (filter === "All") return true;
    return a.status === filter;
  });

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
            TRACKING DASHBOARD
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
            My Submitted Applications & Inquiries
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track interview loops, recruiter remarks, and milestone evaluations in real time.
          </p>
        </div>

        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{showNewForm ? "Cancel Form" : "Submit New Application"}</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-kgs-green/15 border-2 border-kgs-green/40 text-kgs-green text-xs sm:text-sm font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* New Application Form Drawer */}
      {showNewForm && (
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border-2 border-orange-500/40 shadow-2xl space-y-5 animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-white">Submit New Application / Course Enquiry</h3>
              <p className="text-xs text-slate-400">Log a placement drive application or special cohort request</p>
            </div>
            <KaizenCharacter pose="code" size="sm" speechText="I'll help transmit this to the review board!" />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleCreateApplication} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Position / Program Title *
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Junior Backend Engineer or CSAP Accelerator"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-orange-500 text-xs text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Target Company / KGS Track *
                </label>
                <input
                  type="text"
                  value={formCompany}
                  onChange={(e) => setFormCompany(e.target.value)}
                  placeholder="e.g. TCS Enterprise Desk or KGS Fintech Track"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-orange-500 text-xs text-white outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Role Type
                </label>
                <select
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-orange-500 text-xs text-white outline-none"
                >
                  <option>Full-Stack Python Intern</option>
                  <option>Java Enterprise Developer</option>
                  <option>Associate AI/ML Platform Engineer</option>
                  <option>Data Engineering Trainee</option>
                  <option>Cloud & DevOps Associate</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Notes / Candidate Statement
                </label>
                <input
                  type="text"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="e.g. Completed Sprint 3 with 94% score. Ready for technical round."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-orange-500 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to Review Board</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400 font-mono mr-1 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> FILTER BY:
        </span>
        {["All", "Under Review", "Interview Scheduled", "Selected", "Pending"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === status
                ? "bg-orange-500 text-white font-bold"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Applications Cards List */}
      <div className="space-y-4">
        {filteredApps.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400 text-xs sm:text-sm">
            No applications found matching the selected filter.
          </div>
        ) : (
          filteredApps.map((app) => (
            <div
              key={app.id}
              className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-orange-500/40 transition-all shadow-md space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-orange-400 px-2.5 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20">
                    {app.id}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">{app.title}</h3>
                    <p className="text-xs text-slate-400">{app.companyOrTrack} &bull; {app.roleType}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <span className="text-xs text-slate-500">{app.appliedDate}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      app.status === "Selected"
                        ? "bg-kgs-green/15 text-kgs-green border border-kgs-green/30"
                        : app.status === "Interview Scheduled"
                        ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                        : "bg-orange-500/15 text-orange-400 border border-orange-500/30"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
              </div>

              {/* Progress Bar & Notes */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono">APPLICATION STAGES:</span>
                  <span className="font-bold text-white">{app.progressPct}% Processed</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all"
                    style={{ width: `${app.progressPct}%` }}
                  />
                </div>
                <div className="p-3 rounded-xl bg-slate-950 text-xs text-slate-300 border border-slate-800/80 mt-2">
                  <span className="font-bold text-orange-400">Reviewer Notes: </span>
                  {app.notes}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
