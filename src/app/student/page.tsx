"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { KaizenCharacter } from "@/components/character/KaizenCharacter";
import { KGS_PROGRAMS, KGS_PROGRESSION_LIFECYCLE, KGS_PARTNER_LOGOS } from "@/lib/kgsData";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Code2,
  Rocket,
  Award,
  Layers,
  Clock,
  Briefcase,
  Users,
  Play,
  Star,
  ExternalLink,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

export default function StudentCampusHomepage() {
  const [activeTab, setActiveTab] = useState<"cwdp" | "csap">("cwdp");

  const cwdp = KGS_PROGRAMS.find((p) => p.id === "cwdp")!;
  const csap = KGS_PROGRAMS.find((p) => p.id === "csap")!;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (INSPIRED DIRECTLY BY DHEE CODING LAB) */}
      {/* ========================================================================= */}
      <section className="relative pt-8 pb-20 md:pt-14 md:pb-28 overflow-hidden border-b border-slate-800/80">
        {/* Vibrant Gradient Glows */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[500px] bg-gradient-to-br from-orange-500/20 via-amber-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-kgs-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Dhee Coding Lab Style Headline & Messaging */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Batch Alert Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />
                <span>ADMISSIONS OPEN FOR NEXT CWDP & CSAP COHORT</span>
                <span className="hidden sm:inline">&bull; 100% Practical Sprints</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.12]">
                Transform Your Ambition Into A{" "}
                <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
                  High-Paying Tech Career.
                </span>
              </h1>

              {/* Supporting Subheadline */}
              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Bridge the gap between college academics and enterprise software engineering. Master Python Full-Stack, Java Microservices, AI/ML Transformers, and Cloud DevOps on live customer projects with dedicated placement desks.
              </p>

              {/* Dhee Coding Lab Style Live Stat Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 shadow-sm">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>Highest Package: <strong className="text-orange-400">₹12 LPA</strong></span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 shadow-sm">
                  <Briefcase className="w-4 h-4 text-kgs-cyan" />
                  <span>30+ Placement Partners</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-kgs-green" />
                  <span>Customer Project Sprints</span>
                </div>
              </div>

              {/* Primary Call to Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-3">
                <Link
                  href="/student/programmes"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm shadow-xl shadow-orange-500/25 transition-all hover:scale-105"
                >
                  <Rocket className="w-4 h-4" />
                  <span>Explore CWDP (6 Months)</span>
                </Link>

                <Link
                  href="/student/dashboard"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-orange-500/40 text-orange-400 hover:text-white font-bold text-sm transition-all"
                >
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span>Launch Student Dashboard (Demo)</span>
                </Link>
              </div>

              {/* Recruiter Network logos preview */}
              <div className="pt-6 border-t border-slate-800/80">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  TOP RECRUITING PARTNERS:
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-bold text-slate-400">
                  {["TCS", "Infosys", "IBM", "Capgemini", "Cisco", "Deloitte", "Oracle"].map((c, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300">
                      {c}
                    </span>
                  ))}
                  <Link href="/talent" className="text-orange-400 text-xs font-semibold hover:underline ml-1">
                    +25 More &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Rich Visual Graphic Card (Dhee Coding Lab Composition) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl bg-slate-900/90 border-2 border-orange-500/30 p-4 shadow-2xl overflow-hidden group">
                {/* Real Modern Software Engineering Student Image */}
                <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                    alt="Students collaborating on real customer coding sprint"
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                </div>

                {/* Floating Live Code Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-950/95 border border-slate-700 shadow-2xl backdrop-blur-md space-y-2">
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                    <span className="font-mono text-kgs-cyan font-bold flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-orange-400" /> main.py &bull; FastAPI Microservice
                    </span>
                    <span className="text-[10px] text-kgs-green font-bold px-2 py-0.5 rounded bg-kgs-green/10">
                      LIVE SPRINT
                    </span>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-300 leading-relaxed overflow-x-auto">
                    <code>
                      <span className="text-orange-400">@app.post</span>(<span className="text-green-300">&quot;/api/v1/auth/token&quot;</span>)<br />
                      <span className="text-sky-400">async def</span> <span className="text-yellow-300">authenticate_cadet</span>(cadet: CadetModel):<br />
                      &nbsp;&nbsp;token = jwt.create(cadet.id, role=<span className="text-green-300">&quot;CWDP_ENGINEER&quot;</span>)<br />
                      &nbsp;&nbsp;<span className="text-sky-400">return</span> &#123;<span className="text-green-300">&quot;status&quot;</span>: <span className="text-orange-400">200</span>, <span className="text-green-300">&quot;token&quot;</span>: token&#125;
                    </code>
                  </pre>
                </div>

                {/* Floating Offer Letter Received Badge */}
                <div className="absolute top-6 right-6 p-3 rounded-2xl bg-slate-900/95 border-2 border-kgs-green/60 shadow-xl backdrop-blur-md flex items-center gap-2.5 animate-bounce-subtle">
                  <div className="w-8 h-8 rounded-xl bg-kgs-green/20 flex items-center justify-center text-kgs-green">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-[11px] font-bold text-white">Offer Letter Received!</div>
                    <div className="text-[10px] text-kgs-green font-semibold">TCS Client Desk &bull; ₹7.2 LPA</div>
                  </div>
                </div>

                {/* Floating Mentor Rating */}
                <div className="absolute top-6 left-6 p-2.5 rounded-xl bg-slate-900/95 border border-slate-800 shadow-lg backdrop-blur-md flex items-center gap-2">
                  <KaizenCharacter pose="wave" size="sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. PROGRAMMES VISUAL CARDS (CWDP 6 Months & CSAP 1 Month) */}
      {/* ========================================================================= */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 inline-block mb-2">
              VERIFIED KGS CURRICULUM
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              Two Specialized Industry Training Tracks
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              Choose between structured 6-month development on live customer engagements or intensive 1-month career acceleration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* CWDP Card */}
            <div className="rounded-3xl bg-slate-900 border-2 border-orange-500/40 p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6 hover:border-orange-400 transition-all">
              <div className="space-y-4">
                {/* Visual Header Image */}
                <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-slate-800">
                  <Image
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
                    alt="Corporate Workforce Development Program"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500 text-white shadow-md">
                      6 MONTHS FULL-TIME
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900/90 text-orange-300 border border-orange-500/30">
                      CUSTOMER PROJECTS
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold font-display text-white">{cwdp.name}</h3>
                  <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mt-0.5">
                    {cwdp.code} &bull; {cwdp.type}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    {cwdp.subtitle}
                  </p>
                </div>

                {/* 3 Pillars */}
                <div className="space-y-2">
                  {cwdp.pillars.map((pil, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-white block">{pil.title}</span>
                        <span className="text-[11px] text-slate-400">{pil.description}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stacks Covered */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                    DOMAINS COVERED:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python Full Stack", "Java Spring Boot", "AI/ML Transformers", "LLMs & RAG", "Data Engineering & ETL"].map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg text-xs bg-slate-800 text-slate-200 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <Link
                  href="/student/programmes"
                  className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all"
                >
                  <span>Apply for Next CWDP Cohort</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* CSAP Card */}
            <div className="rounded-3xl bg-slate-900 border-2 border-sky-500/40 p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6 hover:border-sky-400 transition-all">
              <div className="space-y-4">
                {/* Visual Header Image */}
                <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-slate-800">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                    alt="Corporate Skill Accelerator Program"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500 text-white shadow-md">
                      1 MONTH INTENSIVE BOOTCAMP
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900/90 text-sky-300 border border-sky-500/30">
                      IN-HOUSE PROJECTS
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold font-display text-white">{csap.name}</h3>
                  <p className="text-xs font-bold text-sky-400 uppercase tracking-wider mt-0.5">
                    {csap.code} &bull; {csap.type}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    {csap.subtitle}
                  </p>
                </div>

                {/* 3 Pillars */}
                <div className="space-y-2">
                  {csap.pillars.map((pil, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-white block">{pil.title}</span>
                        <span className="text-[11px] text-slate-400">{pil.description}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Accelerator Modules */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                    CORE ACCELERATOR MODULES:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {csap.domainsOrModules[0].items.map((mod, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg text-xs bg-slate-800 text-slate-200 border border-slate-700">
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <Link
                  href="/student/programmes"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-kgs-blue-500/25 transition-all"
                >
                  <span>Join Next 1-Month CSAP Bootcamp</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. THE 6-STAGE PROGRESSION STORY JOURNEY (CODE OF SAGAR INSPIRED) */}
      {/* ========================================================================= */}
      <section className="py-20 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold px-3 py-1 rounded-full bg-kgs-green/10 border border-kgs-green/30 inline-block mb-2">
              STORY-DRIVEN PROGRESSION
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              The 6-Stage Journey from Cadet to Industry Professional
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Every student progresses through a gamified, milestone-driven pathway with Kaizen mascot guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {KGS_PROGRESSION_LIFECYCLE.map((stage) => (
              <div
                key={stage.step}
                className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-orange-500/50 transition-all shadow-xl space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-2xl bg-orange-500/20 text-orange-400 font-extrabold text-sm flex items-center justify-center border border-orange-500/40 group-hover:scale-110 transition-transform">
                    0{stage.step}
                  </span>
                  <span className="text-xs font-mono text-slate-500 uppercase font-bold">
                    MILESTONE {stage.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                  {stage.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/student/dashboard"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-xl shadow-orange-500/25 hover:scale-105 transition-all"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Launch Your Cadet Dashboard & Track Milestones</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. PLACEMENT ECOSYSTEM & 30+ GLOBAL PARTNERS */}
      {/* ========================================================================= */}
      <section className="py-20 bg-slate-900/40 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-kgs-cyan font-bold px-3 py-1 rounded-full bg-kgs-blue-500/10 border border-kgs-blue-500/30 inline-block mb-2">
              DIRECT RECRUITMENT DESKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              Where Our Graduates Land High-Paying Roles
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Over 30 global MNCs and high-growth technology firms actively recruit from KGS cohorts.
            </p>
          </div>

          {/* Logo Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-5xl mx-auto mb-14">
            {KGS_PARTNER_LOGOS.map((name, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm font-bold text-slate-300 hover:text-white hover:border-orange-500/40 transition-colors shadow-sm"
              >
                {name}
              </span>
            ))}
          </div>

          {/* Success Story Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Rahul Verma",
                role: "Full-Stack Python Engineer",
                company: "TCS Enterprise Digital",
                pkg: "₹7.5 LPA",
                batch: "CWDP 2025 Cohort",
                quote: "The hands-on customer sprints gave me real production confidence that set me apart in technical interviews.",
              },
              {
                name: "Ananya Iyer",
                role: "AI/ML Solutions Associate",
                company: "KGS AI Gateway Lab",
                pkg: "₹8.8 LPA",
                batch: "CWDP Generative AI Track",
                quote: "Building real vector database pipelines and prompt routers was 10x better than generic college theory.",
              },
              {
                name: "Vikram Nair",
                role: "Cloud & DevOps Specialist",
                company: "Capgemini Cloud Services",
                pkg: "₹7.2 LPA",
                batch: "CSAP Accelerator",
                quote: "In just 1 month, CSAP aligned my coding and system design with enterprise expectations. Placed immediately!",
              },
            ].map((story, i) => (
              <div key={i} className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center font-bold text-white text-sm">
                    {story.name.charAt(0)}
                  </div>
                  <span className="text-xs font-bold text-orange-400 px-2.5 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/20">
                    {story.pkg}
                  </span>
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">{story.name}</h4>
                  <p className="text-xs text-kgs-cyan font-medium">{story.role} &bull; {story.company}</p>
                  <p className="text-[11px] text-slate-500">{story.batch}</p>
                </div>
                <p className="text-xs text-slate-300 italic leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. STUDENT APPLICATION & ENROLLMENT CTA */}
      {/* ========================================================================= */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-3xl bg-orange-500/20 border-2 border-orange-500/40 flex items-center justify-center text-orange-400 mx-auto shadow-xl">
            <GraduationCap className="w-8 h-8" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            Ready to Take Your Seat in the Next Cohort?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Limited seats per batch ensure 1-on-1 mentor code reviews and personalized placement preparation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/student/dashboard"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-sm shadow-xl shadow-orange-500/25 transition-all hover:scale-105 flex items-center gap-2"
            >
              <span>Access Student Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/contact"
              className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm transition-all"
            >
              Book a Free Counselling Session
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
