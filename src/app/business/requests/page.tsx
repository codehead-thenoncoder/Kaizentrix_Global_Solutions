"use client";

import React, { useState, useEffect } from "react";
import {
  getBusinessRequests,
  addBusinessRequest,
  BusinessRequest,
} from "@/lib/mockStorage";
import {
  FileSpreadsheet,
  PlusCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Filter,
  Building2,
  Clock,
  ShieldCheck,
} from "lucide-react";

export default function BusinessRequestsPage() {
  const [requests, setRequests] = useState<BusinessRequest[]>([]);
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [requestType, setRequestType] = useState<BusinessRequest["requestType"]>("Staffing Requisition");
  const [title, setTitle] = useState("");
  const [headcount, setHeadcount] = useState("");
  const [techStack, setTechStack] = useState("");
  const [timeline, setTimeline] = useState("Immediate (Within 2 weeks)");
  const [budgetRange, setBudgetRange] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [successId, setSuccessId] = useState("");

  useEffect(() => {
    setRequests(getBusinessRequests());
  }, []);

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !headcount.trim() || !details.trim()) {
      setError("Please complete all required fields: Title, Scope/Headcount, and Details.");
      return;
    }

    const newReq = addBusinessRequest({
      requestType,
      title: title.trim(),
      headcountOrScope: headcount.trim(),
      primaryTechStack: techStack.trim() || "Full-Stack Web & Cloud",
      timeline,
      budgetRange: budgetRange.trim() || "To be scoped in proposal",
      details: details.trim(),
    });

    setRequests(getBusinessRequests());
    setSuccessId(newReq.id);
    setShowForm(false);
    setTitle("");
    setHeadcount("");
    setTechStack("");
    setBudgetRange("");
    setDetails("");
    setTimeout(() => setSuccessId(""), 5000);
  };

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
            REQUISITION MANAGEMENT
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
            Service Requests & SOW Tracking
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Dispatch staffing requisitions, product pilot RFPs, or cloud assessment inquiries.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{showForm ? "Close Form" : "Create New Requisition"}</span>
        </button>
      </div>

      {successId && (
        <div className="p-4 rounded-2xl bg-kgs-green/15 border-2 border-kgs-green/40 text-kgs-green text-xs sm:text-sm font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>Requisition {successId} successfully logged! KGS client directors will review the scope within 24 hours.</span>
        </div>
      )}

      {/* Requisition Submission Form Drawer */}
      {showForm && (
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border-2 border-sky-500/40 shadow-2xl space-y-5 animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-white">Create New Service Request / RFP</h3>
              <p className="text-xs text-slate-400">Specify requirements for our solutions architects and talent recruiters</p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold">
              KGS SOW DISPATCH
            </span>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleCreateRequest} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Request Category *
                </label>
                <select
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-white outline-none"
                >
                  <option value="Staffing Requisition">Staffing Requisition (Contract / Permanent)</option>
                  <option value="Product Development RFP">Product Development RFP (WMS / Custom)</option>
                  <option value="Cloud Assessment">Cloud Posture & Security Assessment</option>
                  <option value="Corporate L&D">Corporate L&D / Graduate Upskilling</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Requisition Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. 2 Senior Java Microservices Engineers"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-white outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Headcount / Project Scope *
                </label>
                <input
                  type="text"
                  value={headcount}
                  onChange={(e) => setHeadcount(e.target.value)}
                  placeholder="e.g. 3 Engineers or Full Platform SOW"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Target Tech Stack
                </label>
                <input
                  type="text"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  placeholder="e.g. Python, FastAPI, Next.js, AWS"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Deployment Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-white outline-none"
                >
                  <option>Immediate (Within 2 weeks)</option>
                  <option>Next 30 Days</option>
                  <option>Q1 2027 Planning</option>
                  <option>Flexible / SOW Scoping</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Estimated Commercial Budget
              </label>
              <input
                type="text"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                placeholder="e.g. ₹1,10,000 / month per engineer or ₹5,00,000 Fixed SOW"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-white outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Technical Scope & Deliverables *
              </label>
              <textarea
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Detail key responsibilities, security/compliance prerequisites, or integration architectures..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-white outline-none resize-none"
                required
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit SOW Requisition</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Requests Table / Cards */}
      <div className="space-y-4">
        {requests.map((req) => (
          <div
            key={req.id}
            className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-sky-500/40 transition-all shadow-md space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-sky-400 px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/20">
                  {req.id}
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{req.title}</h3>
                  <p className="text-xs text-slate-400">
                    Category: <span className="text-slate-300">{req.requestType}</span> &bull; Scope: <span className="text-slate-300">{req.headcountOrScope}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="text-xs text-slate-500">{req.submittedDate}</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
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
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                <span className="text-slate-500 font-mono block">PRIMARY TECH STACK:</span>
                <span className="text-slate-200 font-semibold mt-0.5 block">{req.primaryTechStack}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                <span className="text-slate-500 font-mono block">COMMERCIAL BUDGET:</span>
                <span className="text-sky-400 font-semibold mt-0.5 block">{req.budgetRange}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                <span className="text-slate-500 font-mono block">TARGET TIMELINE:</span>
                <span className="text-slate-200 font-semibold mt-0.5 block">{req.timeline}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 text-xs text-slate-300 border border-slate-800/80">
              <span className="font-bold text-sky-400">Scope Overview: </span>
              {req.details}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
