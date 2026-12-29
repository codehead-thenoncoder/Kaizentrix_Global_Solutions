"use client";

/**
 * @file Student Portal Cadet Dashboard (/student/dashboard)
 * @module src/app/student/dashboard/page
 * @description Student progress metrics, sprint stage tracker, and quick navigation hub.
 */

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { KaizenCharacter, CharacterPose } from "@/components/character/KaizenCharacter";
import {
  getStudentProfile,
  getStudentApplications,
  addStudentApplication,
  StudentProfile,
  StudentApplication,
} from "@/lib/mockStorage";
import { KGS_PROGRESSION_LIFECYCLE } from "@/lib/kgsData";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Code2,
  Award,
  Send,
} from "lucide-react";

export default function StudentDashboardPage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [applications, setApplications] = useState<StudentApplication[]>([]);
  const [mascotPose, setMascotPose] = useState<CharacterPose>("wave");
  const [mascotSpeech, setMascotSpeech] = useState<string>(
    "Great work, Arjun! You're in Stage 3: Live Project Exposure. Let's finish your FastAPI sprint!"
  );
  const [appliedSuccess, setAppliedSuccess] = useState<string | null>(null);

  useEffect(() => {
    setProfile(getStudentProfile());
    setApplications(getStudentApplications());
  }, []);

  const handleApplyOpportunity = (title: string, company: string, role: string) => {
    addStudentApplication({
      title,
      companyOrTrack: company,
      roleType: role,
      notes: "Application submitted via Student Opportunity Board. Portfolio link attached.",
    });
    setApplications(getStudentApplications());
    setMascotPose("celebrate");
    setMascotSpeech(`Woohoo! Successfully submitted your application for ${title}!`);
    setAppliedSuccess(title);
    setTimeout(() => {
      setAppliedSuccess(null);
      setMascotPose("wave");
    }, 4000);
  };

  const opportunities = [
    {
      id: "opp-1",
      title: "Junior Python & Next.js Engineer",
      company: "TCS Enterprise Digital Desk",
      type: "Contract-to-Hire",
      stipend: "₹35,000 / month (Intern) &rarr; ₹7.2 LPA",
      tags: ["Python", "FastAPI", "React", "Docker"],
    },
    {
      id: "opp-2",
      title: "Associate AI/ML Platform Engineer",
      company: "KGS AI Gateway Lab",
      type: "In-House Product Track",
      stipend: "₹40,000 / month &rarr; ₹8.5 LPA",
      tags: ["Transformers", "RAG", "PyTorch", "LLMs"],
    },
    {
      id: "opp-3",
      title: "Cloud & DevOps Associate",
      company: "Capgemini Cloud Services",
      type: "Permanent Referral",
      stipend: "₹6.8 LPA",
      tags: ["AWS", "Terraform", "Kubernetes", "CI/CD"],
    },
  ];

  if (!profile) return null;

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* 1. TOP WELCOME & STORY GUIDE BANNER */}
      <div className="rounded-3xl bg-gradient-to-r from-orange-950/80 via-slate-900 to-slate-950 border-2 border-orange-500/40 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Welcome Message */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                ACTIVE COHORT: {profile.enrolledProgram}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300">
                Track: {profile.track}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Welcome Back, {profile.name}! 🚀
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
              You are currently navigating <span className="text-orange-400 font-bold">Stage {profile.currentStage} of 6</span>: Customer Project Exposure. Review your sprint deliverables, submit assessments, and apply to exclusive partner placement tracks below.
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-[11px] text-slate-400 block font-mono">GAMIFICATION XP</span>
                <span className="text-lg font-bold text-yellow-400 flex items-center gap-1">
                  <Sparkles className="w-4 h-4" /> {profile.xpPoints} XP
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-[11px] text-slate-400 block font-mono">PROGRESS STAGE</span>
                <span className="text-lg font-bold text-orange-400">0{profile.currentStage} / 06</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-[11px] text-slate-400 block font-mono">SPRINT VELOCITY</span>
                <span className="text-lg font-bold text-kgs-green">68% Complete</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-[11px] text-slate-400 block font-mono">APPLICATIONS</span>
                <span className="text-lg font-bold text-kgs-cyan">{applications.length} Tracked</span>
              </div>
            </div>
          </div>

          {/* Interactive Mascot Guide */}
          <div className="lg:col-span-4 flex justify-center">
            <KaizenCharacter
              pose={mascotPose}
              size="md"
              speechText={mascotSpeech}
              onCharacterClick={() => {
                setMascotPose((prev) => (prev === "code" ? "celebrate" : "code"));
                setMascotSpeech("Kaizen says: Clean architecture + continuous practice = guaranteed placement!");
              }}
            />
          </div>
        </div>
      </div>

      {appliedSuccess && (
        <div className="p-4 rounded-2xl bg-kgs-green/15 border-2 border-kgs-green/40 text-kgs-green text-xs sm:text-sm font-semibold flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>Application successfully submitted for &ldquo;{appliedSuccess}&rdquo;! You can track its live progress below.</span>
        </div>
      )}

      {/* 2. THE 6-STAGE PROGRESSION LIFECYCLE TRACKER (Interactive Story) */}
      <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold font-display text-white">
              Your 6-Stage Career Progression Journey
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Code of Sagar inspired narrative milestones: Each stage marks a verified technical threshold.
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30 font-bold self-start sm:self-auto">
            CURRENT: STAGE 3 ACTIVE
          </span>
        </div>

        {/* Stepper Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {KGS_PROGRESSION_LIFECYCLE.map((stage) => {
            const isCompleted = stage.step < profile.currentStage;
            const isCurrent = stage.step === profile.currentStage;
            return (
              <div
                key={stage.step}
                className={`p-4 rounded-2xl border transition-all ${
                  isCurrent
                    ? "bg-orange-500/15 border-orange-500 shadow-lg shadow-orange-500/15 -translate-y-1"
                    : isCompleted
                    ? "bg-slate-950/80 border-kgs-green/40 text-slate-300"
                    : "bg-slate-950/40 border-slate-800 text-slate-500 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold">
                    0{stage.step}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-kgs-green" />
                  ) : isCurrent ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-ping" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-700" />
                  )}
                </div>
                <h4 className="text-xs font-bold text-white">{stage.name}</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">{stage.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. TWO-COLUMN WORKSPACE: Active Sprints & Opportunity Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Active Sprints & Learning Tasks */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-orange-400" />
                <h3 className="text-lg font-bold text-white">Active CWDP Project Sprints</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">Cohort CWDP-2026-Q4</span>
            </div>

            <div className="space-y-4">
              {/* Sprint 1 */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    Sprint 3.2: FastAPI Microservices Architecture
                  </span>
                  <span className="text-xs font-bold text-kgs-green">85% Completed</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-kgs-green rounded-full" />
                </div>
                <p className="text-[11px] text-slate-400">
                  Implement JWT auth, rate limiting, and PostgreSQL connection pool. Next code review on Friday.
                </p>
              </div>

              {/* Sprint 2 */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    Sprint 3.3: Vector DB & RAG Prompt Pipeline
                  </span>
                  <span className="text-xs font-bold text-orange-400">40% In Progress</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[40%] h-full bg-orange-400 rounded-full" />
                </div>
                <p className="text-[11px] text-slate-400">
                  Integration with Pinecone / Chroma vector stores and LangChain agent pipelines.
                </p>
              </div>

              {/* Sprint 3 */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2 opacity-70">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    Sprint 3.4: Docker Multi-Stage Build & ECS Deploy
                  </span>
                  <span className="text-xs font-bold text-slate-500">Upcoming Sprint</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[0%] h-full bg-slate-600 rounded-full" />
                </div>
                <p className="text-[11px] text-slate-400">
                  Containerize the fintech payment gateway with health check probes and secret management.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Verified Opportunity Board */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                <h3 className="text-lg font-bold text-white">Placement Opportunity Board</h3>
              </div>
              <Link href="/student/programmes" className="text-xs text-orange-400 hover:underline">
                View All &rarr;
              </Link>
            </div>

            <div className="space-y-4">
              {opportunities.map((opp) => (
                <div
                  key={opp.id}
                  className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-orange-500/40 transition-colors space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-500/10 text-orange-400 font-bold border border-orange-500/20">
                      {opp.type}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400" dangerouslySetInnerHTML={{ __html: opp.stipend }} />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">{opp.title}</h4>
                    <p className="text-xs text-kgs-cyan font-medium">{opp.company}</p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {opp.tags.map((t, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => handleApplyOpportunity(opp.title, opp.company, opp.type)}
                    className="w-full mt-2 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Quick Apply with KGS Profile</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. RECENT APPLICATIONS TRACKER */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-white">My Submitted Applications & Status Tracker</h3>
            <p className="text-xs text-slate-400 mt-0.5">Real-time interview loops, reviewer notes, and progress stages</p>
          </div>
          <Link
            href="/student/applications"
            className="text-xs font-semibold text-orange-400 hover:underline flex items-center gap-1"
          >
            <span>Manage All Applications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-3 rounded-l-xl">Reference ID</th>
                <th className="p-3">Position / Program</th>
                <th className="p-3">Track / Company</th>
                <th className="p-3">Date</th>
                <th className="p-3">Current Status</th>
                <th className="p-3 rounded-r-xl">Review Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {applications.slice(0, 3).map((app) => (
                <tr key={app.id} className="hover:bg-slate-950/40">
                  <td className="p-3 font-mono font-bold text-orange-400">{app.id}</td>
                  <td className="p-3 font-semibold text-white">{app.title}</td>
                  <td className="p-3 text-slate-300">{app.companyOrTrack}</td>
                  <td className="p-3 text-slate-500">{app.appliedDate}</td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        app.status === "Selected"
                          ? "bg-kgs-green/15 text-kgs-green border border-kgs-green/30"
                          : app.status === "Interview Scheduled"
                          ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                          : "bg-orange-500/15 text-orange-400 border border-orange-500/30"
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-400 max-w-xs truncate">{app.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
