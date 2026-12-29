"use client";

/**
 * @file Student Portal Homepage (/student)
 * @module src/app/student/page
 * @description Interactive 12-stage career journey hero, tracks, projects, and placement highlights.
 */

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { StudentNavbar } from "@/components/layout/StudentNavbar";
import { KaizenCharacter } from "@/components/character/KaizenCharacter";
import { KGS_PARTNER_LOGOS } from "@/lib/kgsData";
import {
  GraduationCap,
  ArrowRight,
  Code2,
  Rocket,
  Award,
  Users,
  FolderGit2,
  Terminal,
  UserCheck,
  PhoneCall,
} from "lucide-react";
import "./journey-hero.css";

export default function StudentCampusHomepage() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0); // Default: Step 1 "Confused"
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 12 Authentic Student Journey Stages (Exact parity with Dhee Coding Lab + KGS Seamless Rebranding)
  const journeyStages = [
    {
      id: 1,
      name: "Confused",
      tag: "Confused",
      detail: "Begin your guided journey that turns your potential into a thriving career in technology.",
      image: "/images/journey-clock/journey-1-clean.webp",
      video: "/videos/journey/stage1.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      ),
    },
    {
      id: 2,
      name: "Discover KGS",
      tag: "Discover KGS",
      detail: "Step into our world-class software academy with live customer sprint pods.",
      image: "/images/journey-clock/journey-2-gsap/background-1670x942.webp",
      video: "/videos/journey/stage2.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
        </svg>
      ),
    },
    {
      id: 3,
      name: "Counselling",
      tag: "Counselling",
      detail: "Build a personalized engineering roadmap with expert 1-on-1 career counselling.",
      image: "/images/journey-clock/journey-3-base.webp",
      video: "/videos/journey/stage3.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      ),
    },
    {
      id: 4,
      name: "Learn Skills",
      tag: "Learn Skills",
      detail: "Master strong technical fundamentals across Python, Java, AI Transformers, and Cloud.",
      image: "/images/journey-clock/journey-4-clean.webp",
      video: "/videos/journey/stage4.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
        </svg>
      ),
    },
    {
      id: 5,
      name: "Practice Coding",
      tag: "Practice Coding",
      detail: "Grow through consistent daily hands-on practice on dual monitors in our high-tech lab.",
      image: "/images/journey-clock/journey-5-clean.webp",
      video: "/videos/journey/stage5.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
    },
    {
      id: 6,
      name: "Build Projects",
      tag: "Build Projects",
      detail: "Turn knowledge into real production systems: Warehouse Management, AI Sentinel, and Cloud FinOps.",
      image: "/images/journey-clock/journey-6-animated.webp",
      video: "/videos/journey/stage6.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
    },
    {
      id: 7,
      name: "Clarify doubts",
      tag: "Clarify doubts",
      detail: "Resolve challenges rapidly with daily 1-on-1 architect code reviews and pair debugging.",
      image: "/images/journey-clock/journey-7-hand-base-clean.webp",
      video: "/videos/journey/stage7.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="8.5" cy="7" r="4"></circle>
          <polyline points="17 11 19 13 23 9"></polyline>
        </svg>
      ),
    },
    {
      id: 8,
      name: "Communication",
      tag: "Communication",
      detail: "Present technical ideas with clarity, confidence, and enterprise agile standup poise.",
      image: "/images/journey-clock/journey-8.webp",
      video: "/videos/journey/stage8.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
          <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
          <line x1="12" y1="19" x2="12" y2="23"></line>
          <line x1="8" y1="23" x2="16" y2="23"></line>
        </svg>
      ),
    },
    {
      id: 9,
      name: "Apply for Jobs",
      tag: "Apply for Jobs",
      detail: "Reach the leading enterprise hiring companies that fit your technical career goals.",
      image: "/images/journey-clock/journey-9-reference.png",
      video: "/videos/journey/stage9.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      ),
    },
    {
      id: 10,
      name: "Face Interviews",
      tag: "Face Interviews",
      detail: "Showcase your software engineering skills with confidence before senior tech interviewers.",
      image: "/images/journey-clock/journey-10.webp",
      video: "/videos/journey/stage10.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
        </svg>
      ),
    },
    {
      id: 11,
      name: "Placed",
      tag: "Placed",
      detail: "Convert preparation into high-paying enterprise job offers with top packages reaching ₹12 LPA.",
      image: "/images/journey-clock/journey-11.webp",
      video: "/videos/journey/stage11.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="7"></circle>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
        </svg>
      ),
    },
    {
      id: 12,
      name: "Build a Career",
      tag: "Build a Career",
      detail: "Move forward into a brighter future with lifelong alumni mentorship and rapid promotion.",
      image: "/images/journey-clock/stage12_base.webp",
      video: "/videos/journey/stage12.mp4",
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
          <polyline points="17 6 23 6 23 12"></polyline>
        </svg>
      ),
    },
  ];

  const currentStage = journeyStages[activeStepIndex];

  // Auto-advance through the 12 story stages
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setActiveStepIndex((prev) => (prev + 1) % journeyStages.length);
      }, 5500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, journeyStages.length]);

  const goToStep = (index: number) => {
    setActiveStepIndex(index);
    setIsPlaying(false);
  };

  const prevStep = () => {
    setActiveStepIndex((prev) => (prev - 1 + journeyStages.length) % journeyStages.length);
    setIsPlaying(false);
  };

  const nextStep = () => {
    setActiveStepIndex((prev) => (prev + 1) % journeyStages.length);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-[#72C02C] selection:text-white">
      {/* Top Sticky Header */}
      <StudentNavbar />

      <main className="pt-[55px]">
        {/* ========================================================================= */}
        {/* EXACT DHEE CODING LAB HERO RECREATION - FULLY BRANDED FOR KGS */}
        {/* ========================================================================= */}
        <section className="journey-hero" aria-labelledby="journey-hero-title" aria-busy="false">
          {/* Right Background Canvas with Continuous Cartoon Journey Artwork & Overlays */}
          <div className="journey-hero__backgrounds" aria-hidden="true">
            {/* Seamless 12-Stage Cartoon Artworks with smooth fade transitions */}
            {journeyStages.map((stage, idx) => (
              stage.video ? (
                <video
                  key={`vid-${stage.id}`}
                  className={`journey-hero__background ${idx === activeStepIndex ? "journey-hero__background--active" : ""
                    }`}
                  src={stage.video}
                  poster={stage.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <img
                  key={stage.id}
                  className={`journey-hero__background ${idx === activeStepIndex ? "journey-hero__background--active" : ""
                    }`}
                  src={stage.image}
                  loading={idx < 3 ? "eager" : "lazy"}
                  decoding="async"
                  alt=""
                  draggable={false}
                />
              )
            ))}

            {/* Stage 1: Confused - Floating Thought Clouds */}
            {activeStepIndex === 0 && (
              <>
                <img
                  className="journey-confusion-cloud journey-confusion-cloud--question"
                  src="/images/journey-clock/question-cloud.webp"
                  alt=""
                  draggable={false}
                />
                <img
                  className="journey-confusion-cloud journey-confusion-cloud--graduation"
                  src="/images/journey-clock/graduation-cloud.webp"
                  alt=""
                  draggable={false}
                />
                <img
                  className="journey-confusion-cloud journey-confusion-cloud--briefcase"
                  src="/images/journey-clock/briefcase-cloud.webp"
                  alt=""
                  draggable={false}
                />
              </>
            )}

            {/* Stage 4: Learn Skills - Tech Stack Badges */}
            {activeStepIndex === 3 && (
              <div className="journey-stage-four-overlay">
                <img
                  src="/images/journey-clock/journey-4-overlays/react.webp"
                  alt=""
                  className="journey-stage-four__badge"
                  style={{ left: "31.9%", top: "22.2%", width: "10.2%" }}
                />
                <img
                  src="/images/journey-clock/journey-4-overlays/java.webp"
                  alt=""
                  className="journey-stage-four__badge"
                  style={{ left: "45.1%", top: "7.1%", width: "10.6%", animationDelay: "0.2s" }}
                />
                <img
                  src="/images/journey-clock/journey-4-overlays/html.webp"
                  alt=""
                  className="journey-stage-four__badge"
                  style={{ left: "58.7%", top: "22.3%", width: "10.5%", animationDelay: "0.4s" }}
                />
              </div>
            )}

            {/* Stage 5: Practice Coding - Cyan Scanning Light Beam & Verified Checks */}
            {activeStepIndex === 4 && (
              <div className="journey-stage-overlay">
                <div className="journey-stage-five__code-glow" />
                <div className="journey-stage-five__check journey-stage-five__check--first">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div className="journey-stage-five__check journey-stage-five__check--second">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              </div>
            )}

            {/* Stage 8: Communication - Live Syntax Highlighted JavaScript Code Block */}
            {activeStepIndex === 7 && (
              <div className="journey-stage-eight__code">
                <div className="journey-stage-eight__line">
                  <span className="journey-stage-eight__token--keyword">const </span>
                  <span className="journey-stage-eight__token--property">placedStudents</span> =
                </div>
                <div className="journey-stage-eight__line">
                  {"  "}cadets.<span className="journey-stage-eight__token--method">filter</span>(c =&gt; c.<span className="journey-stage-eight__token--property">status</span> === <span className="journey-stage-eight__token--string">&apos;HIRED&apos;</span>);
                </div>
                <div className="journey-stage-eight__line">
                  <span className="journey-stage-eight__token--console">console</span>.<span className="journey-stage-eight__token--method">log</span>(<span className="journey-stage-eight__token--string">&apos;Enterprise Offer Unlocked!&apos;</span>);
                </div>
              </div>
            )}

            {/* Stage 9: Apply for Jobs - Dual Royal Blue Apply Buttons */}
            {activeStepIndex === 8 && (
              <div className="journey-stage-overlay">
                <div className="journey-stage-nine__apply journey-stage-nine__apply--board">
                  APPLY
                </div>
                <div className="journey-stage-nine__apply journey-stage-nine__apply--laptop">
                  APPLY
                </div>
              </div>
            )}

            {/* Stage 11: Placed - Placement Celebration Card */}
            {activeStepIndex === 10 && (
              <div className="journey-stage-eleven-overlay">
                <div className="journey-stage-eleven__banner">
                  <span className="text-[11px] font-bold text-[#72C02C] tracking-widest uppercase block">
                    OFFER LETTER UNLOCKED
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-white mt-1 block tracking-tight">
                    ₹12,00,000 / Year
                  </span>
                  <span className="text-xs text-sky-200 block mt-1">
                    Enterprise Software Engineer &bull; Tier-1 Tech Partner
                  </span>
                </div>
              </div>
            )}

            {/* Stage 12: Build a Career - Illuminated Glowing Pathway & Welcome Banner */}
            {activeStepIndex === 11 && (
              <div className="career-scene">
                <img src="/images/journey-clock/stage12_illuminated.webp" alt="" className="career-glow" />
                <svg className="career-welcome" viewBox="0 0 1670 942">
                  <text x="50%" y="18%" textAnchor="middle">
                    WELCOME ABOARD - KAIZENTRIX GLOBAL SOLUTIONS
                  </text>
                </svg>
              </div>
            )}

            {/* Mobile Corner Ribbon Tag */}
            <div className="journey-corner-tag journey-corner-tag--mobile" aria-hidden="true">
              <svg viewBox="170 80 1690 540" focusable="false">
                <defs>
                  <clipPath id="journey-tag-shape-mobile">
                    <path d="M480 83 H1755 Q1857 83 1857 185 V521 Q1857 617 1760 617 H479 Q432 617 399 585 L203 399 Q151 351 199 300 L398 110 Q432 83 480 83Z" />
                  </clipPath>
                </defs>
                <image href="/images/journey-clock/tag.webp" width="2056" height="765" clipPath="url(#journey-tag-shape-mobile)" />
                <text x="1160" y="356" textAnchor="middle" dominantBaseline="middle" fill="#fff" fontFamily="Arial, sans-serif" fontSize="126" fontWeight="700" letterSpacing="2">
                  {currentStage.name}
                </text>
              </svg>
            </div>
          </div>

          {/* Left Gradient Wash for Text Readability */}
          <div className="journey-hero__wash" aria-hidden="true" />

          {/* Desktop Corner Ribbon Tag */}
          <div className="journey-corner-tag journey-corner-tag--desktop" aria-hidden="true">
            <svg viewBox="170 80 1690 540" focusable="false">
              <defs>
                <clipPath id="journey-tag-shape-desktop">
                  <path d="M480 83 H1755 Q1857 83 1857 185 V521 Q1857 617 1760 617 H479 Q432 617 399 585 L203 399 Q151 351 199 300 L398 110 Q432 83 480 83Z" />
                </clipPath>
              </defs>
              <image href="/images/journey-clock/tag.webp" width="2056" height="765" clipPath="url(#journey-tag-shape-desktop)" />
              <text x="1160" y="356" textAnchor="middle" dominantBaseline="middle" fill="#fff" fontFamily="Arial, sans-serif" fontSize="126" fontWeight="700" letterSpacing="2">
                {currentStage.name}
              </text>
            </svg>
          </div>

          {/* Left Hero Content: Typography & CTAs */}
          <div className="journey-hero__content">
            <p className="journey-hero__eyebrow">
              Learn <i></i> Practice <i></i> Build <i></i> Grow
            </p>
            <h2 id="journey-hero-title">
              With KGS<br />
              Own Your <strong>Journey</strong>
            </h2>
            <p className="journey-hero__intro">
              A guided journey that turns your potential into a thriving career in technology.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a className="journey-hero__cta" href="#programmes">
                Start Your Journey <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Bottom Docked Horizontal Journey Stepper Track */}
          <div className="journey-path">
            <button
              className="journey-path__arrow"
              type="button"
              aria-label="Previous journey stage"
              onClick={prevStep}
            >
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" height="1em" width="1em">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className="journey-path__viewport">
              <div className="journey-path__track">
                {/* Dynamic Connected Progress Line */}
                <div className="journey-path__line" aria-hidden="true">
                  <span style={{ width: `${(activeStepIndex / 11) * 100}%` }}></span>
                </div>

                {/* Animated Walking Student Avatar Synced along line */}
                <img
                  className="journey-path__student"
                  src="/images/journey-clock/walking-student.webp"
                  alt=""
                  aria-hidden="true"
                  style={{ "--journey-progress": activeStepIndex / 11 } as React.CSSProperties}
                  draggable={false}
                />

                {/* 12 Interactive Stage Nodes */}
                {journeyStages.map((stage, idx) => {
                  const isActive = idx === activeStepIndex;
                  const isComplete = idx < activeStepIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => goToStep(idx)}
                      className={`journey-path__stage ${isActive
                        ? "journey-path__stage--active"
                        : isComplete
                          ? "journey-path__stage--complete"
                          : ""
                        }`}
                      aria-current={isActive ? "step" : undefined}
                    >
                      <span>{stage.icon}</span>
                      <small>{stage.name}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              className="journey-path__arrow"
              type="button"
              aria-label="Next journey stage"
              onClick={nextStep}
            >
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" height="1em" width="1em">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </section>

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
                Every cadet learns by executing live customer software architecture sprints, not theoretical slide decks.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* CWDP 6 MONTHS CARD */}
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl overflow-hidden hover:shadow-2xl hover:border-[#72C02C] transition-all flex flex-col justify-between group">
                <div>
                  <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-slate-900">
                    <Image
                      src="/images/journey-clock/journey-5-clean.webp"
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
                      src="/images/journey-clock/journey-4-clean.webp"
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
                      src="/images/journey-clock/journey-11.webp"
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
      </main>
    </div>
  );
}
