"use client";

/**
 * @file Student Portal Sign-In (/student/login)
 * @module src/app/student/login/page
 * @description Demo cadet authentication and quick-fill login screen.
 */

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KaizenCharacter } from "@/components/character/KaizenCharacter";
import {
  GraduationCap,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  AlertCircle,
} from "lucide-react";

export default function StudentLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please provide both your Student Email / ID and Password.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/student/dashboard");
    }, 600);
  };

  const handleQuickDemo = () => {
    setEmail("arjun.sharma@student.kaizentrix.com");
    setPassword("••••••••••••");
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/student/dashboard");
    }, 500);
  };

  return (
    <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Mascot & Encouragement */}
        <div className="md:col-span-5 flex flex-col items-center text-center">
          <KaizenCharacter
            pose="point"
            size="lg"
            speechText="Welcome Cadet! Sign in to view your sprint tasks & placement updates!"
          />
          <h2 className="text-xl font-bold text-white mt-4">KGS Student Portal</h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xs">
            CWDP & CSAP cohorts: access your learning pathway, assignments, and mock interviews.
          </p>
        </div>

        {/* Right: Login Box */}
        <div className="md:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 border-2 border-orange-500/30 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-2xl font-bold font-display text-white">Student Sign-In</h3>
                <p className="text-xs text-slate-400 mt-0.5">Enter your verified student credentials</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <GraduationCap className="w-5 h-5" />
              </div>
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
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-orange-500/20 via-amber-500/15 to-orange-500/20 border border-orange-500/40 text-orange-400 hover:text-orange-300 text-xs font-bold transition-all flex items-center justify-center gap-2 hover:bg-orange-500/30"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>One-Click Demo Login (Arjun Sharma &bull; Stage 3)</span>
            </button>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Student Email / Enrolment ID
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@kaizentrix.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-orange-500 text-xs sm:text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-300">Password</label>
                  <span className="text-[11px] text-orange-400 cursor-pointer hover:underline">
                    Forgot password?
                  </span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-orange-500 text-xs sm:text-sm text-white outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>
                    <span>Enter Student Campus</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
              <span>New student? </span>
              <Link href="/learning" className="text-orange-400 font-semibold hover:underline">
                Explore CWDP & CSAP Programs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
