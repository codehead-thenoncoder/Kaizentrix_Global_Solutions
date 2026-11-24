"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Send,
  Building2,
  Briefcase,
  Sparkles,
} from "lucide-react";

export default function BusinessContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    role: "",
    serviceType: "Product Engineering",
    squadSize: "Dedicated Pod (4-8 Engineers)",
    projectDetails: "",
    ndaRequired: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          ENTERPRISE ENGAGEMENT DESK
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Request an Architecture Consultation &amp; SOW Proposal
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Submit your software, cloud, cybersecurity, AI Gateway, or staffing requirements. Our engineering team reviews your goals and responds with next steps.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
        {/* Left: RFP Submission Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-slate-900 border border-white/10 shadow-2xl">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#72C02C]/20 text-[#72C02C] flex items-center justify-center mx-auto border border-[#72C02C]/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Requisition Submitted Successfully</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Thank you, <strong>{formData.fullName}</strong>. An enterprise technical director has been assigned to review <strong>{formData.companyName}</strong>'s requirements. We will contact you at <strong>{formData.workEmail}</strong> within 24 business hours.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all"
                >
                  Submit Another Requisition
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Sharma"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Corporate Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Enterprise / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Organization Name"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Your Title / Role *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. VP of Engineering / CTO"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Engagement Category *
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Product Engineering">Turnkey Product Engineering</option>
                    <option value="Dedicated Squads">Dedicated Staffing / Engineering Squads</option>
                    <option value="Proprietary License">KGS Products (WMS / Kaizen Defense / Cloud Posture / AI Gateway)</option>
                    <option value="Cloud Architecture">Cloud, DevOps & SRE Modernization</option>
                    <option value="AI Integration">Autonomous AI Systems & LLM Workflows</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Estimated Squad Scale *
                  </label>
                  <select
                    value={formData.squadSize}
                    onChange={(e) => setFormData({ ...formData, squadSize: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Single Architect (1-2 Engineers)">Specialist Architect (1-2 Engineers)</option>
                    <option value="Dedicated Pod (4-8 Engineers)">Full Engineering Pod (4-8 Engineers)</option>
                    <option value="Multi-Squad (10+ Engineers)">Enterprise Multi-Squad (10+ Engineers)</option>
                    <option value="Platform Licensing">Enterprise Software License Only</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Brief Technical Scope &amp; Target Timeline *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Outline your target deliverables, current tech stack (e.g. Golang, React, AWS, Kubernetes), and expected sprint start date..."
                  value={formData.projectDetails}
                  onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-sky-500 resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="nda"
                  checked={formData.ndaRequired}
                  onChange={(e) => setFormData({ ...formData, ndaRequired: e.target.checked })}
                  className="w-4 h-4 rounded text-sky-500 bg-slate-950 border-white/20 focus:ring-0"
                />
                <label htmlFor="nda" className="text-xs text-slate-300 cursor-pointer">
                  Require Mutual Non-Disclosure Agreement (NDA) prior to technical disclosure
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-blue-500/25 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Enterprise Requisition</span>
              </button>
            </form>
          )}
        </div>

        {/* Right: Direct Enterprise Contacts & Trust Badges */}
        <div className="lg:col-span-5 space-y-6">
          {/* Direct Channels */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-white/10 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-sky-400" />
              Direct Executive Channels
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#72C02C] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Enterprise Inquiries &amp; RFPs</span>
                  <a href="mailto:enquiry@kaizentrixglobal.com" className="text-sky-400 hover:underline">
                    enquiry@kaizentrixglobal.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Corporate Hotline (India &amp; Global)</span>
                  <span className="text-slate-300 font-mono">+91 9187980031</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Enterprise Consultation</span>
                  <span className="text-slate-300">&lt; 24 business hours for enterprise RFPs</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Global Headquarters</span>
                  <span className="text-slate-300">
                    Kaizentrix Global Solutions Pvt Ltd<br />
                    100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra Layout, Vijayanagar, Bengaluru, 560040
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Engagement Governance */}
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#72C02C]" />
              Enterprise Quality Commitments
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C]" />
                <span>Standard Mutual Non-Disclosure Agreement (NDA)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C]" />
                <span>Dedicated project &amp; engineering governance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C]" />
                <span>IP Ownership: 100% assigned to client upon release</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C]" />
                <span>Structured NDA &amp; enterprise delivery governance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
