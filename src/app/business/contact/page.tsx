"use client";

import React, { useState } from "react";
import { KGS_COMPANY_INFO } from "@/lib/kgsData";
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Send,
  Building2,
} from "lucide-react";

export default function BusinessContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    role: "",
    serviceType: "Cloud & Infrastructure",
    engagementType: "Project Delivery",
    projectDetails: "",
    ndaRequired: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `[KGS Business Enquiry] ${formData.serviceType} — ${formData.companyName || formData.fullName}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.workEmail}\nCompany: ${formData.companyName}\nRole: ${formData.role}\nArea of Interest: ${formData.serviceType}\nEngagement Preference: ${formData.engagementType}\nNDA Requested: ${formData.ndaRequired ? "Yes" : "No"}\n\nSummary:\n${formData.projectDetails}`
  );

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-[#72C02C]/10 border border-[#72C02C]/30 inline-block">
          DISCUSS YOUR REQUIREMENTS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Get in Touch With Kaizentrix
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Ask about our product development, cloud infrastructure, security assessments, Data &amp; AI solutions, or staffing models. Tell us what you need and our Bengaluru team will follow up.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
        {/* Left: Client-Side Enquiry Preparation Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-slate-900 border border-white/10 shadow-2xl">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#72C02C]/20 text-[#72C02C] flex items-center justify-center mx-auto border border-[#72C02C]/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">Enquiry Brief Prepared</h2>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{formData.fullName}</strong>. Your enquiry summary for{" "}
                <strong>{formData.companyName}</strong> ({formData.serviceType}) is ready below. Send it directly via your email client or WhatsApp to reach our team immediately.
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${KGS_COMPANY_INFO.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold transition-all"
                >
                  Open in Email App ({KGS_COMPANY_INFO.contact.email})
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all"
                >
                  Edit Enquiry Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-bold text-slate-300 block mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Priya Nair"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-xs font-bold text-slate-300 block mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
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
                  <label htmlFor="contact-company" className="text-xs font-bold text-slate-300 block mb-1.5">
                    Company Name *
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    required
                    placeholder="e.g. Organization Name"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label htmlFor="contact-role" className="text-xs font-bold text-slate-300 block mb-1.5">
                    Title / Role *
                  </label>
                  <input
                    id="contact-role"
                    type="text"
                    required
                    placeholder="e.g. Technology Lead / Director"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-service" className="text-xs font-bold text-slate-300 block mb-1.5">
                    Service of Interest *
                  </label>
                  <select
                    id="contact-service"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Cloud & Infrastructure">Cloud &amp; Infrastructure</option>
                    <option value="Security & Compliance">Security &amp; Compliance</option>
                    <option value="Data & AI Solutions">Data &amp; AI Solutions (Agentic AI &amp; AIOps)</option>
                    <option value="Product Development & Engineering">Product Development &amp; Engineering</option>
                    <option value="Managed IT Services">Managed IT Services (NOC / SOC)</option>
                    <option value="Business Consulting">Business Consulting</option>
                    <option value="Talent-as-a-Service">Talent &amp; Staffing Services</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-engagement" className="text-xs font-bold text-slate-300 block mb-1.5">
                    Engagement Model *
                  </label>
                  <select
                    id="contact-engagement"
                    value={formData.engagementType}
                    onChange={(e) => setFormData({ ...formData, engagementType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Project Delivery">Consultation &amp; Project Delivery</option>
                    <option value="Contract Staffing">Contract Employment (Under KGS Payroll)</option>
                    <option value="Contract-to-Hire">Contract-to-Hire</option>
                    <option value="Permanent Hiring">Permanent Hiring &amp; Referrals</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-details" className="text-xs font-bold text-slate-300 block mb-1.5">
                  Project Scope or Requirements *
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  required
                  placeholder="Share the systems, cloud platform, security goals or hiring skills you would like to discuss..."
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
                  Request standard confidentiality / mutual NDA prior to detailed scoping
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs uppercase tracking-wider shadow-xl transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Prepare Enquiry Brief</span>
              </button>
            </form>
          )}
        </div>

        {/* Right: Official Bengaluru Office & Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-white/10 space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-sky-400" />
              <span>Bengaluru Office &amp; Direct Contacts</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#72C02C] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Email</span>
                  <a
                    href={`mailto:${KGS_COMPANY_INFO.contact.email}`}
                    className="text-sky-400 hover:underline"
                  >
                    {KGS_COMPANY_INFO.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Phone</span>
                  <span className="text-slate-300 font-mono">
                    {KGS_COMPANY_INFO.contact.combinedPhone}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Office Hours</span>
                  <span className="text-slate-300">{KGS_COMPANY_INFO.contact.hours}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Bengaluru Address</span>
                  <span className="text-slate-300 leading-relaxed">
                    {KGS_COMPANY_INFO.name}
                    <br />
                    {KGS_COMPANY_INFO.contact.address}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#72C02C]" />
              <span>How We Begin an Engagement</span>
            </h3>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C]" />
                <span>Agree on business goals before selecting an architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C]" />
                <span>Share scope, risks and milestones transparently</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C]" />
                <span>Consider security by design and compliance controls early</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
