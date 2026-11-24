"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { KaizenCharacter } from "@/components/character/KaizenCharacter";
import { KGS_PROGRAMS, KGS_PARTNER_LOGOS } from "@/lib/kgsData";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Code2,
  Rocket,
  Award,
  Users,
  Play,
  Pause,
  Star,
  ChevronRight,
  TrendingUp,
  Compass,
  MessageSquare,
  BookOpen,
  Terminal,
  FolderGit2,
  HelpCircle,
  Mic,
  Send,
  UserCheck,
  Trophy,
  PhoneCall,
  RotateCcw,
  Building2,
  Laptop,
  Briefcase,
  FileCode,
  Cloud,
} from "lucide-react";

export default function StudentCampusHomepage() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(1); // Default: Step 2 "Discover KGS"
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const cwdp = KGS_PROGRAMS.find((p) => p.id === "cwdp")!;
  const csap = KGS_PROGRAMS.find((p) => p.id === "csap")!;

  // 12 Authentic Student Story Milestones (Continuous Video Journey - KGS Technology Academy)
  const journeyStory = [
    {
      stepNumber: 1,
      label: "Enrolled",
      tag: "Cohort Orientation",
      headlineAction: "Journey",
      detail: "Begin your guided journey that turns your potential into a thriving career in technology.",
      image: "/images/journey/stage1.webp",
      video: "/videos/steps/step1.mp4",
      icon: CheckCircle2,
    },
    {
      stepNumber: 2,
      label: "Discover KGS",
      tag: "Discover KGS",
      headlineAction: "Journey",
      detail: "Step into the right learning environment with live customer sprint pods.",
      image: "/images/journey/stage2.webp",
      video: "/videos/steps/step2.mp4",
      icon: Compass,
    },
    {
      stepNumber: 3,
      label: "Counselling",
      tag: "Career Advisory",
      headlineAction: "Journey",
      detail: "Build a personalized engineering roadmap with expert 1-on-1 counselling.",
      image: "/images/journey/stage3.webp",
      video: "/videos/steps/step3.mp4",
      icon: MessageSquare,
    },
    {
      stepNumber: 4,
      label: "Learn Skills",
      tag: "Core Engineering",
      headlineAction: "Journey",
      detail: "Master strong technical fundamentals across Python, Java, AI Transformers, and Cloud.",
      image: "/images/journey/stage4.webp",
      video: "/videos/steps/step4.mp4",
      icon: BookOpen,
    },
    {
      stepNumber: 5,
      label: "Practice Coding",
      tag: "Hands-on Lab",
      headlineAction: "Journey",
      detail: "Grow through consistent daily hands-on practice on dual monitors in our high-tech lab.",
      image: "/images/journey/stage5.webp",
      video: "/videos/steps/step5.mp4",
      icon: Terminal,
    },
    {
      stepNumber: 6,
      label: "Build Projects",
      tag: "Customer Sprints",
      headlineAction: "Journey",
      detail: "Turn knowledge into real production systems: Warehouse Management, AI Sentinel, and Cloud FinOps.",
      image: "/images/journey/stage6.webp",
      video: "/videos/steps/step6.mp4",
      icon: FolderGit2,
    },
    {
      stepNumber: 7,
      label: "Clarify Doubts",
      tag: "Mentor Reviews",
      headlineAction: "Journey",
      detail: "Resolve challenges rapidly with daily 1-on-1 architect code reviews and pair debugging.",
      image: "/images/journey/stage7.webp",
      video: "/videos/steps/step7.mp4",
      icon: HelpCircle,
    },
    {
      stepNumber: 8,
      label: "Communication",
      tag: "Executive Presence",
      headlineAction: "Journey",
      detail: "Present technical ideas with clarity, confidence, and enterprise agile standup poise.",
      image: "/images/journey/stage8.webp",
      video: "/videos/steps/step8.mp4",
      icon: Mic,
    },
    {
      stepNumber: 9,
      label: "Apply for Jobs",
      tag: "Placement Desk",
      headlineAction: "Journey",
      detail: "Reach the leading enterprise hiring companies that fit your technical career goals.",
      image: "/images/journey/stage9.webp",
      video: "/videos/steps/step9.mp4",
      icon: Send,
    },
    {
      stepNumber: 10,
      label: "Face Interviews",
      tag: "Mock Hiring Panels",
      headlineAction: "Journey",
      detail: "Showcase your software engineering skills with confidence before senior tech interviewers.",
      image: "/images/journey/stage10.webp",
      video: "/videos/steps/step10.mp4",
      icon: UserCheck,
    },
    {
      stepNumber: 11,
      label: "Placed",
      tag: "Offer Unlocked",
      headlineAction: "Journey",
      detail: "Convert preparation into high-paying enterprise job offers with top packages reaching ₹12 LPA.",
      image: "/images/journey/stage11.webp",
      video: "/videos/steps/step11.mp4",
      icon: Trophy,
    },
    {
      stepNumber: 12,
      label: "Build a Career",
      tag: "Enterprise Impact",
      headlineAction: "Journey",
      detail: "Move forward into a brighter future with lifelong alumni mentorship and rapid promotion.",
      image: "/images/journey/stage12.webp",
      video: "/videos/steps/step12.mp4",
      icon: TrendingUp,
    },
  ];

  const currentStage = journeyStory[activeStepIndex];

  // Auto-advance through the 12 story stages
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setActiveStepIndex((prev) => (prev + 1) % journeyStory.length);
      }, 5500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, journeyStory.length]);

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-[#72C02C] selection:text-white">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (KGS TECHNOLOGY ACADEMY COMPOSITION) */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-white border-b border-slate-200">
        {/* Main 2-Column Grid (Left: Clean White Typography, Right: Continuous Video Story) */}
        <div className="relative z-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* ===================================================================== */}
          {/* LEFT COLUMN (~45%): PURE WHITE BACKGROUND, CLEAN TYPOGRAPHY */}
          {/* ===================================================================== */}
          <div className="lg:col-span-5 px-6 sm:px-12 lg:pl-16 xl:pl-24 py-12 lg:py-20 flex flex-col justify-center space-y-6 bg-white z-20">
            {/* Eyebrow: LEARN • PRACTICE • BUILD • GROW (Brand Green Dots) */}
            <div className="text-xs sm:text-[13px] font-bold tracking-[0.25em] text-slate-800 uppercase flex items-center gap-2">
              <span>LEARN</span>
              <span className="text-[#72C02C]">&bull;</span>
              <span>PRACTICE</span>
              <span className="text-[#72C02C]">&bull;</span>
              <span>BUILD</span>
              <span className="text-[#72C02C]">&bull;</span>
              <span>GROW</span>
            </div>

            {/* Giant Main Headline (Clean Font Hierarchy with Brand Green Highlight) */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-950 tracking-tight leading-[1.06]">
              With KGS
              <br />
              Own Your{" "}
              <span className="text-[#72C02C]">
                Journey
              </span>
            </h1>

            {/* Subheadline (Clean, uncluttered) */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-md">
              A guided journey that turns your potential into a thriving career in technology.
            </p>

            {/* Single Clean Brand Green Pill Button (Matching Logo Upward Arrow Green) */}
            <div className="pt-2">
              <Link
                href="/student/programmes"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#72C02C] hover:bg-[#60a823] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#72C02C]/30 transition-all hover:scale-105 active:scale-95"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* RIGHT COLUMN (~55%): CONTINUOUS CARTOON STORY JOURNEY */}
          {/* ===================================================================== */}
          <div className="lg:col-span-7 relative h-80 sm:h-96 lg:h-full w-full min-h-[420px] lg:min-h-[580px] overflow-hidden bg-white flex items-center justify-center p-2 sm:p-4 lg:p-6">
            {/* Active Milestone Cartoon Story Stage */}
            <div className="relative w-full h-full max-h-[560px] rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-100 bg-white group">
              <Image
                key={currentStage.image}
                src={currentStage.image}
                alt={`Step ${currentStage.stepNumber}: ${currentStage.label} - ${currentStage.detail}`}
                fill
                priority
                className="object-contain object-right lg:object-right-center transition-all duration-700 select-none animate-fade-in"
              />

              {/* Interactive Motion Overlays for Continuous Cartoon Story */}
              {activeStepIndex === 0 && (
                /* Step 1: Confused Student Thought Clouds */
                <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
                  <div className="absolute top-[20%] left-[28%] px-3 py-1.5 rounded-2xl bg-white/95 shadow-lg border border-slate-200 text-xs font-bold text-slate-800 animate-bounce">
                    ❓ Which tech stack?
                  </div>
                  <div className="absolute top-[14%] left-[44%] px-3 py-1.5 rounded-2xl bg-white/95 shadow-lg border border-slate-200 text-xs font-bold text-slate-800 animate-pulse">
                    🎓 College to Career?
                  </div>
                  <div className="absolute top-[22%] left-[60%] px-3 py-1.5 rounded-2xl bg-white/95 shadow-lg border border-slate-200 text-xs font-bold text-[#72C02C] animate-bounce">
                    💼 High Package?
                  </div>
                </div>
              )}

              {activeStepIndex === 3 && (
                /* Step 4: Learning Skills Floating Badges */
                <div className="absolute inset-0 pointer-events-none z-10">
                  <div className="absolute top-[25%] left-[35%] px-2.5 py-1 rounded-xl bg-blue-600 text-white text-[11px] font-bold shadow-md animate-pulse">
                    Python
                  </div>
                  <div className="absolute top-[18%] left-[52%] px-2.5 py-1 rounded-xl bg-orange-600 text-white text-[11px] font-bold shadow-md animate-bounce">
                    Java
                  </div>
                  <div className="absolute top-[28%] left-[66%] px-2.5 py-1 rounded-xl bg-sky-500 text-white text-[11px] font-bold shadow-md animate-pulse">
                    React &bull; Cloud
                  </div>
                </div>
              )}

              {activeStepIndex === 4 && (
                /* Step 5: Practice Coding Scan Beam */
                <div className="absolute inset-0 pointer-events-none z-10">
                  <div className="absolute top-[32%] left-[30%] w-36 h-24 border border-[#72C02C]/40 rounded-lg overflow-hidden">
                    <div className="w-full h-1 bg-[#72C02C] shadow-lg shadow-[#72C02C] animate-pulse mt-4" />
                  </div>
                </div>
              )}

              {activeStepIndex === 10 && (
                /* Step 11: Placed & Celebration Burst */
                <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
                  <div className="p-4 rounded-3xl bg-black/60 backdrop-blur-md border border-[#72C02C]/50 text-center text-white shadow-2xl animate-fade-in">
                    <span className="text-xs font-bold text-[#72C02C] block uppercase tracking-wider">
                      Offer Letter Unlocked
                    </span>
                    <span className="text-2xl font-black text-white mt-1 block">
                      ₹12,00,000 / Year
                    </span>
                    <span className="text-[10px] text-slate-300 block mt-0.5">
                      Enterprise Software Engineer
                    </span>
                  </div>
                </div>
              )}

              {/* Bottom Info Gradient Strip */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white pointer-events-none">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#72C02C] bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    Step {currentStage.stepNumber} of 12 &bull; {currentStage.tag}
                  </span>
                  <p className="text-sm font-semibold text-white/95 mt-1.5 line-clamp-1 drop-shadow-md">
                    {currentStage.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* Soft White Vignette on Left Edge to Blend with White Left Column */}
            <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />

            {/* Top Right Floating Badge: Brand Green Pill */}
            <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-20 flex items-center gap-2">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#82C437] to-[#72C02C] text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-[#72C02C]/25 border border-white/40 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                <span>{currentStage.tag}</span>
              </div>

              {/* Play / Pause Toggle Button */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-9 h-9 rounded-full bg-white/95 hover:bg-white text-slate-800 flex items-center justify-center shadow-md border border-slate-200 transition-all hover:scale-105"
                title={isPlaying ? "Pause auto-advancing story" : "Play auto-advancing story"}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-slate-800" /> : <Play className="w-4 h-4 fill-slate-800 ml-0.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* HORIZONTAL FLOATING JOURNEY STEPPER DOCK */}
        {/* ===================================================================== */}
        <div className="relative z-30 w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 mt-auto">
          <div className="bg-white/98 backdrop-blur-md rounded-t-3xl sm:rounded-t-[32px] border-t border-x border-slate-200/90 shadow-2xl py-3 px-3 sm:px-6">
            {/* The Horizontal Connected Stepper Line */}
            <div className="relative flex items-center justify-between min-w-[850px] sm:min-w-0 overflow-x-auto py-2">
              {/* Connecting Background Line */}
              <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-[2px] bg-emerald-100 -z-0" />

              {journeyStory.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeStepIndex;
                const isPassed = idx < activeStepIndex;

                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      setActiveStepIndex(idx);
                      setIsPlaying(false);
                    }}
                    className="relative z-10 flex flex-col items-center group cursor-pointer px-2 transition-all"
                  >
                    {/* The Walking Student Avatar Marker positioned directly on top of active step! */}
                    {isActive && (
                      <div className="absolute -top-12 sm:-top-13 flex flex-col items-center animate-bounce-subtle z-20 pointer-events-none">
                        <div className="relative w-10 h-10 sm:w-11 sm:h-11 drop-shadow-md">
                          <Image
                            src="/images/journey/walking-student.webp"
                            alt="Student walking"
                            fill
                            className="object-contain"
                            priority
                          />
                        </div>
                        <div className="w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#72C02C]" />
                      </div>
                    )}

                    {/* Step Circle */}
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? "bg-[#72C02C] text-white ring-4 ring-[#72C02C]/25 shadow-md scale-110"
                          : isPassed
                          ? "bg-[#72C02C] text-white shadow-xs"
                          : "bg-white text-slate-400 border-2 border-slate-200 group-hover:border-[#72C02C]/50"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>

                    {/* Step Label (Brand Green pill when active) */}
                    <span
                      className={`mt-1.5 text-[10px] sm:text-[11px] font-bold tracking-tight whitespace-nowrap transition-colors ${
                        isActive
                          ? "text-[#72C02C] px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200"
                          : "text-slate-500 group-hover:text-slate-800"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Live Tooltip Drawer */}
            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-xs px-2 sm:px-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#72C02C] animate-ping" />
                <span className="font-bold text-slate-800">
                  Step {activeStepIndex + 1} of 12: {currentStage.label}
                </span>
                <span className="hidden md:inline text-slate-400">&bull;</span>
                <span className="hidden md:inline text-slate-600">
                  {currentStage.detail}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center gap-1"
                >
                  {isPlaying ? "Pause Story" : "Resume Auto-Play"}
                </button>
                <Link
                  href="/student/programmes"
                  className="text-[#72C02C] hover:underline font-bold text-[11px] flex items-center gap-1 shrink-0"
                >
                  <span>Curriculum Details</span>
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Corner Widgets (WhatsApp + Kaizen Bot) */}
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
          {/* WhatsApp Direct Chat Pill */}
          <a
            href="https://wa.me/919187980031?text=Hello%20KGS%20Admissions,%20I%20want%20to%20learn%20more%20about%20CWDP%20and%20CSAP"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white font-bold text-xs shadow-xl hover:scale-105 hover:bg-[#20ba59] transition-all"
            title="Chat with KGS Admissions Advisor on WhatsApp"
          >
            <PhoneCall className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp Us</span>
          </a>

          {/* Kaizen Robot Guide Avatar */}
          <div className="group relative flex items-center">
            <div className="w-12 h-12 rounded-full bg-white border-2 border-[#72C02C] shadow-2xl p-1 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <KaizenCharacter pose="wave" size="sm" />
            </div>
            {/* Tooltip speech bubble */}
            <div className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity">
              Hi, I&apos;m Kaizen! Click to explore student tracks.
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. PROGRAMMES SECTION */}
      {/* ========================================================================= */}
      <section className="py-20 bg-slate-50 border-b border-slate-200" id="programmes">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 inline-block mb-2">
              INDUSTRY TRAINING TRACKS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              Two Pathways to Enterprise Engineering
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Every cadet learns by executing live customer software architecture sprints — not theoretical slide decks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* CWDP 6 MONTHS CARD */}
            <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl overflow-hidden hover:shadow-2xl hover:border-[#72C02C] transition-all flex flex-col justify-between group">
              <div>
                <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-slate-900">
                  <Image
                    src="/images/journey/stage5.webp"
                    alt="CWDP Students collaborating in modern software engineering laboratory"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#72C02C] text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
                      6 MONTHS INTENSIVE
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow-md">
                      CUSTOMER SPRINTS
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-mono uppercase text-emerald-300 font-bold">
                      FLAGSHIP DIPLOMA
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                      Corporate Workforce Development Program (CWDP)
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    Designed for fresh engineering graduates seeking high-paying developer roles. Experience full production lifecycle across real client engagements with dedicated placement desk support.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-1">
                      <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-[#72C02C]">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 block">Customer Codebases</span>
                      <span className="text-[11px] text-slate-600">Work directly on production PRs</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-100 space-y-1">
                      <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                        <Users className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 block">1-on-1 Mentorship</span>
                      <span className="text-[11px] text-slate-600">Daily architect code reviews</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-1">
                      <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                        <Award className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 block">Dedicated Placement</span>
                      <span className="text-[11px] text-slate-600">30+ Corporate Recruiter Desks</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      TECHNOLOGY DOMAINS MASTERED:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["Python Full-Stack", "FastAPI & Microservices", "Java Spring Boot", "AI Transformers & LLMs", "AWS DevOps & Docker"].map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <Link
                  href="/student/programmes"
                  className="w-full py-4 rounded-full bg-[#72C02C] hover:bg-[#60a823] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#72C02C]/25 transition-all hover:scale-102"
                >
                  <span>Apply for Next CWDP Cohort</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* CSAP 1 MONTH CARD */}
            <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl overflow-hidden hover:shadow-2xl hover:border-sky-400 transition-all flex flex-col justify-between group">
              <div>
                <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-slate-900">
                  <Image
                    src="/images/journey/stage4.webp"
                    alt="Corporate Skill Advancement Program Intensive Workshop"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-sky-600 text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
                      1 MONTH ACCELERATOR
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow-md">
                      IN-HOUSE LABS
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-mono uppercase text-sky-400 font-bold">
                      FAST-TRACK BOOTCAMP
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                      Corporate Skill Advancement Program (CSAP)
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    Intensive 30-day career acceleration for developers looking to bridge skill gaps, refresh enterprise tech stacks, and prepare for upcoming corporate technical hiring drives.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-1">
                      <div className="w-8 h-8 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600">
                        <Rocket className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 block">Fast Track</span>
                      <span className="text-[11px] text-slate-600">30 Days 100% hands-on</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-1">
                      <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                        <Terminal className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 block">In-House Products</span>
                      <span className="text-[11px] text-slate-600">Build deployable microservices</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-cyan-50/60 border border-cyan-100 space-y-1">
                      <div className="w-8 h-8 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-600">
                        <UserCheck className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 block">Interview Drills</span>
                      <span className="text-[11px] text-slate-600">Daily live mock rounds</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      CORE ACCELERATOR MODULES:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["Advanced Python OOP", "REST API Architecture", "Database Optimization", "Docker Containerization", "Mock Tech Interviews"].map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <Link
                  href="/student/programmes"
                  className="w-full py-4 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition-all hover:scale-102"
                >
                  <span>Enroll in 1-Month CSAP</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. VISUAL PRODUCTION PROJECTS */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 inline-block mb-2">
              REAL COMMERCIAL SOFTWARE
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              Customer Projects Built by Cadets
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              No toy calculators or to-do apps. Cadets ship production microservices, AI pipelines, and enterprise automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Automated WMS",
                subtitle: "Warehouse Management System",
                desc: "Real-time RFID pallet tracking, inventory reconciliation & pick-pack microservice.",
                stack: "FastAPI • React • PostgreSQL",
                status: "Deployed on AWS",
                tagColor: "bg-emerald-100 text-emerald-800",
              },
              {
                title: "Kaizen Defense",
                subtitle: "AI Log Sentinel",
                desc: "Unsupervised anomaly detection across 1M+ server logs per second with alert routing.",
                stack: "PyTorch • Elastic • Kafka",
                status: "Production Sprint",
                tagColor: "bg-emerald-100 text-emerald-800",
              },
              {
                title: "Talent Matcher",
                subtitle: "Bench Squad Allocator",
                desc: "Vector embeddings algorithm matching engineer skill profiles to enterprise RFP requirements.",
                stack: "Next.js 14 • pgvector • OpenAI",
                status: "Client Deployed",
                tagColor: "bg-sky-100 text-sky-800",
              },
              {
                title: "Cloud FinOps",
                subtitle: "Cost Posture Analyzer",
                desc: "Automated scanner identifying orphaned EBS volumes, idle EC2 & overprovisioned RDS.",
                stack: "Golang • AWS Boto3 • Grafana",
                status: "Live Integration",
                tagColor: "bg-purple-100 text-purple-800",
              },
            ].map((proj, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-[#72C02C] hover:shadow-xl transition-all space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono uppercase font-bold px-2.5 py-0.5 rounded-full ${proj.tagColor}`}>
                      {proj.status}
                    </span>
                    <FolderGit2 className="w-4 h-4 text-slate-400 group-hover:text-[#72C02C] transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 group-hover:text-[#72C02C] transition-colors">
                      {proj.title}
                    </h4>
                    <span className="text-xs font-bold text-slate-500 block">{proj.subtitle}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {proj.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200">
                  <span className="text-[11px] font-mono text-[#72C02C] font-bold block">
                    {proj.stack}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. THE 10 PRINCIPLES OF KAIZEN LEARNING */}
      {/* ========================================================================= */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 inline-block mb-2">
              KGS PEDAGOGY
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              10 Core Principles of Practical Learning
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              How KGS trains software engineers who can contribute on Day 1 without months of unbillable corporate bench time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { num: "01", title: "100% Live Code", desc: "Every class begins with an empty code editor and a failing test." },
              { num: "02", title: "Customer Sprints", desc: "Write features for real client requirements, not mock classroom tasks." },
              { num: "03", title: "Zero Slide Decks", desc: "Concepts are taught through terminal execution and debugging traces." },
              { num: "04", title: "Architect Reviews", desc: "Senior engineers review every PR for complexity, security, and cleanliness." },
              { num: "05", title: "Daily Standups", desc: "Experience real agile ceremonies, sprint planning, and retrospectives." },
              { num: "06", title: "Full-Stack Depth", desc: "Master frontend UX, backend microservices, SQL databases, and DevOps." },
              { num: "07", title: "Modern AI Tooling", desc: "Harness LLMs, RAG, and copilot patterns as supercharged engineers." },
              { num: "08", title: "Executive Polish", desc: "Learn to demo architecture clearly to both clients and recruiters." },
              { num: "09", title: "Mock Hiring Panels", desc: "Rigorous behavioral and DSA grilling matching top tier MNC criteria." },
              { num: "10", title: "Placement Desk", desc: "Direct resume dispatch to our 30+ enterprise client partner network." },
            ].map((item) => (
              <div
                key={item.num}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#72C02C] hover:shadow-lg transition-all space-y-2 group"
              >
                <span className="text-xs font-mono font-black text-[#72C02C] px-2 py-0.5 rounded bg-emerald-50 inline-block">
                  {item.num}
                </span>
                <h4 className="text-sm font-black text-slate-900 group-hover:text-[#72C02C] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. HALL OF FAME & PLACEMENT CELEBRATION */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col: Placement Celebration Cartoon Artwork */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 group bg-slate-900">
                <div className="relative w-full h-[400px] sm:h-[480px]">
                  <Image
                    src="/images/journey/stage11.webp"
                    alt="KGS tech academy graduates proudly holding offer letters in cartoon story artwork"
                    fill
                    className="object-contain object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating Live Offer Badge */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-600 uppercase font-bold block">
                        VERIFIED PLACEMENT DESK
                      </span>
                      <h4 className="text-sm font-black text-slate-900">
                        Batch 2024-25 Placement Rate: 94.8%
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">
                      ₹12 LPA Top Offer
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Placement Network & Real Testimonials */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 inline-block">
                CAREER SUCCESS STORIES
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                Where Ambition Meets Enterprise Careers
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Our recruiting partner network includes over 30 leading global consulting firms, tech powerhouses, and high-growth product studios.
              </p>

              {/* Recruiter Network Badges */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  HIRING PARTNER LOGOS:
                </span>
                <div className="flex flex-wrap gap-2">
                  {KGS_PARTNER_LOGOS.map((name, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 shadow-xs"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Student Quotes Cards */}
              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm text-slate-900">Rahul Verma &bull; Full-Stack Python</span>
                    <span className="text-xs font-bold text-[#72C02C] bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                      ₹7.5 LPA &bull; TCS Digital
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 italic">
                    &ldquo;The customer sprints were the game-changer. In the interview, I demonstrated the exact FastAPI microservices architecture we shipped in CWDP.&rdquo;
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm text-slate-900">Ananya Iyer &bull; AI/ML Associate</span>
                    <span className="text-xs font-bold text-sky-600 bg-white px-2.5 py-0.5 rounded-full border border-sky-200">
                      ₹8.8 LPA &bull; AI Gateway Desk
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 italic">
                    &ldquo;Instead of solving textbook theory, we built real vector databases and prompt evaluation pipelines. Got hired in my first technical round!&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CALL TO ACTION & ADMISSIONS ENROLLMENT */}
      {/* ========================================================================= */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(114,192,44,0.18),transparent_50%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-3xl bg-[#72C02C]/20 border-2 border-[#72C02C] flex items-center justify-center text-[#72C02C] mx-auto shadow-2xl">
            <GraduationCap className="w-8 h-8" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Take Your Seat in the Next Cohort
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Admissions are open for the upcoming CWDP (6 Months) and CSAP (1 Month) batches. Batch sizes are strictly capped at 25 cadets to ensure 1-on-1 mentor guidance.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/student/programmes"
              className="px-8 py-4 rounded-full bg-[#72C02C] hover:bg-[#60a823] text-white font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-[#72C02C]/30 transition-all hover:scale-105 flex items-center gap-2"
            >
              <span>Explore Programmes & Syllabi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/student/dashboard"
              className="px-8 py-4 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider border border-slate-700 transition-all"
            >
              Open Cadet Dashboard Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
