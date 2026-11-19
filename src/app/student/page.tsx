"use client";

import React from "react";
import Link from "next/link";
import { KaizenCharacter } from "@/components/character/KaizenCharacter";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  BookOpen,
  Award,
  CheckCircle2,
  Lock,
} from "lucide-react";

export default function StudentEntryPage() {
  return (
    <div className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-orange-500/40 p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center">
        {/* Glow behind */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold mb-6">
          <GraduationCap className="w-4 h-4" />
          <span>KGS STUDENT & TALENT PORTAL</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight max-w-2xl mx-auto">
          Welcome to Your Career Acceleration Journey
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed">
          Step into a story-driven learning campus led by our digital companion, Kaizen. Build real commercial software, track your 6-stage milestones, and access global partner job pools.
        </p>

        {/* Mascot Character Showcase */}
        <div className="my-8 flex justify-center">
          <KaizenCharacter
            pose="wave"
            size="lg"
            speechText="Hi Cadet! I'm Kaizen. Click below to step inside your Student Dashboard!"
          />
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/student/dashboard"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm shadow-xl shadow-orange-500/25 transition-all hover:scale-105"
          >
            <Sparkles className="w-4 h-4 text-yellow-200" />
            <span>Launch Student Dashboard (Demo Access)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/student/login"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white font-semibold text-sm transition-colors"
          >
            <Lock className="w-4 h-4" />
            <span>Sign In with Existing ID</span>
          </Link>
        </div>

        {/* Key Features Pill */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-400">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-orange-400" />
            <span>CWDP & CSAP Curriculum</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-orange-400" />
            <span>Live Customer Sprints</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-orange-400" />
            <span>30+ Placement Partner Desks</span>
          </div>
        </div>
      </div>
    </div>
  );
}
