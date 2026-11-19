"use client";

import React, { useState, useEffect } from "react";
import {
  getBusinessProfile,
  saveBusinessProfile,
  BusinessProfile,
} from "@/lib/mockStorage";
import {
  Building2,
  Users,
  Mail,
  Phone,
  MapPin,
  Save,
  CheckCircle2,
  ShieldCheck,
  Briefcase,
} from "lucide-react";

export default function BusinessProfilePage() {
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setProfile(getBusinessProfile());
  }, []);

  if (!profile) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveBusinessProfile(profile);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="py-8 sm:py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
            CLIENT ORGANISATION PROFILE
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
            Enterprise Account & Contact Details
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Maintain your billing entity, primary engagement leads, and active staffing allocations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/15 text-sky-400 border border-sky-500/30">
            Enterprise Client Tier
          </span>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-kgs-green/15 border-2 border-kgs-green/40 text-kgs-green text-xs sm:text-sm font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>Organisation details successfully saved to your KGS Enterprise record!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Organization Summary Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Building2 className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">{profile.companyName}</h3>
              <p className="text-xs text-sky-400 font-medium">{profile.industry}</p>
              <p className="text-xs text-slate-500 mt-1">{profile.headquarters}</p>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-3 text-xs text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Company Size:</span>
                <span className="font-semibold text-white">{profile.companySize}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Active Engineers:</span>
                <span className="font-semibold text-sky-400">{profile.activeContractorsCount} Deployed</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Contract Model:</span>
                <span className="font-semibold text-kgs-green">Compliant Payroll</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Editable Form */}
        <div className="lg:col-span-8">
          <form onSubmit={handleSave} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white pb-3 border-b border-slate-800">
              Organisation & Commercial Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Company / Organization Name *
                </label>
                <input
                  type="text"
                  value={profile.companyName}
                  onChange={(e) => setProfile({ ...profile, companyName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Primary Contact Lead *
                </label>
                <input
                  type="text"
                  value={profile.contactName}
                  onChange={(e) => setProfile({ ...profile, contactName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Corporate Email *
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Contact Phone
                </label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Industry Vertical
                </label>
                <input
                  type="text"
                  value={profile.industry}
                  onChange={(e) => setProfile({ ...profile, industry: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Headquarters Location
                </label>
                <input
                  type="text"
                  value={profile.headquarters}
                  onChange={(e) => setProfile({ ...profile, headquarters: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Company Size
                </label>
                <select
                  value={profile.companySize}
                  onChange={(e) => setProfile({ ...profile, companySize: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                >
                  <option>1-50 employees</option>
                  <option>51-250 employees</option>
                  <option>250-500 employees</option>
                  <option>500-2,000 employees</option>
                  <option>2,000+ enterprise</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Engagement Framework
                </label>
                <input
                  type="text"
                  value={profile.engagementType}
                  onChange={(e) => setProfile({ ...profile, engagementType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-sm shadow-lg shadow-kgs-blue-500/25 transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Enterprise Profile Changes</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
