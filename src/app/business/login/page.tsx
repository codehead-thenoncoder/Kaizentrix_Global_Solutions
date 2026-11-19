"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Briefcase,
} from "lucide-react";

export default function BusinessLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please provide your Corporate Email and Password.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/business/dashboard");
    }, 600);
  };

  const handleQuickDemo = () => {
    setEmail("p.venkatesh@nexusdigital.io");
    setPassword("••••••••••••");
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/business/dashboard");
    }, 500);
  };

  return (
    <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Enterprise Overview */}
        <div className="md:col-span-5 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <Building2 className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold font-display text-white">
            Enterprise Client Suite
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Manage your deployed contractors, submit new staffing requisitions, and access custom software proposals.
          </p>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-kgs-green" />
              <span>SOC2 & ISO 27001 Security Standard</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-kgs-green" />
              <span>SLA-backed Candidate Shortlisting</span>
            </div>
          </div>
        </div>

        {/* Right: Login Box */}
        <div className="md:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 border-2 border-sky-500/30 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-2xl font-bold font-display text-white">Enterprise Sign-In</h3>
                <p className="text-xs text-slate-400 mt-0.5">Corporate credentials authentication</p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold">
                CLIENT PORTAL
              </span>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Quick Demo Fill Button */}
            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-sky-500/20 via-kgs-blue-500/15 to-sky-500/20 border border-sky-500/40 text-sky-400 hover:text-sky-300 text-xs font-bold transition-all flex items-center justify-center gap-2 hover:bg-sky-500/30"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>One-Click Demo Login (Nexus Digital Systems &bull; BFSI)</span>
            </button>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Corporate Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-300">Password</label>
                  <span className="text-[11px] text-sky-400 cursor-pointer hover:underline">
                    Reset corporate key
                  </span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs sm:text-sm text-white outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-sm shadow-lg shadow-kgs-blue-500/25 transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>
                    <span>Authenticate Enterprise Access</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
              <span>Need enterprise onboarding? </span>
              <Link href="/contact" className="text-sky-400 font-semibold hover:underline">
                Contact Corporate Partnerships
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
