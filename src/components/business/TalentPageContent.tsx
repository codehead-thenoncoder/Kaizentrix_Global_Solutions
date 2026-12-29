"use client";

/**
 * @file Talent & Placement Page Content
 * @module src/components/business/TalentPageContent
 * @description Reusable hiring models, technical roles, and campus deployment workflow for Student/Business portals.
 */

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  KGS_TALENT_MODELS,
  KGS_TALENT_ROLES,
  KGS_COMPANY_INFO,
} from "@/lib/kgsData";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  ShieldCheck,
  Users,
} from "lucide-react";

type IconComponent = React.ComponentType<{
  className?: string;
  strokeWidth?: number | string;
}>;

const cleanCopy = (text: string) => text.replace(/ · /g, ", ");

const ROLE_ICONS: Record<string, IconComponent> = {
  "AI & ML Engineers": Brain,
  "Cloud & DevOps Engineers": Cloud,
  "Cybersecurity Experts": ShieldCheck,
  "Full-Stack Developers": Code2,
  "Data Engineers & Analysts": Database,
  "IT Support & NOC Staff": Activity,
};

const MODEL_VISUALS: Record<string, { image: string; alt: string }> = {
  contract: {
    image: "/images/services/engineering-pod.jpg",
    alt: "Dedicated engineering pod collaborating around technical architecture",
  },
  "contract-to-hire": {
    image: "/images/competencies/talent-corporate-ld.jpg",
    alt: "Applied onboarding and technical collaboration inside an enterprise team",
  },
  permanent: {
    image: "/images/services/managed-noc.jpg",
    alt: "Long-term systems and cloud engineers supporting live infrastructure",
  },
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Share Your Requirements",
    desc: "Tell us the role, stack, and whether you need contract, hybrid, or permanent support.",
  },
  {
    step: "02",
    title: "Review Candidates",
    desc: "Within 48 hours, review pre-screened specialists aligned to your domain.",
  },
  {
    step: "03",
    title: "Interview & Select",
    desc: "Evaluate technical depth directly with your leads before confirming an engagement.",
  },
  {
    step: "04",
    title: "Onboard Your Team",
    desc: "Specialists join within days and scale smoothly as roadmap priorities evolve.",
  },
];

export default function TalentPageContent({
  portal = "student",
}: {
  portal?: "student" | "business";
}) {
  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [pauseStepCycle, setPauseStepCycle] = useState(false);

  const howSectionRef = useRef<HTMLElement>(null);
  const contactHref = portal === "student" ? "/contact" : "/business/contact";
  const topOffsetClass = portal === "student" ? "pt-20 sm:pt-24" : "pt-10 sm:pt-14";

  const activeModel = KGS_TALENT_MODELS[activeModelIdx] ?? KGS_TALENT_MODELS[0];
  const activeVisual = MODEL_VISUALS[activeModel.id] ?? MODEL_VISUALS.contract;

  // Reliable viewport entrance choreography for How It Works (always visible, zero opacity-0 lock)
  useEffect(() => {
    const section = howSectionRef.current;
    if (!section) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    let played = false;
    const playEntrance = () => {
      if (played) return;
      played = true;

      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".how-rail-track",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          ".how-step-item",
          { y: 18, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }, section);

      return ctx;
    };

    let activeCtx: gsap.Context | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          activeCtx = playEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      activeCtx?.revert();
    };
  }, []);

  // Subtle step-by-step highlight cycle across the 4 stages (pauses on hover/click)
  useEffect(() => {
    if (pauseStepCycle) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % HOW_IT_WORKS.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [pauseStepCycle]);

  const railProgressScale = activeStepIdx / (HOW_IT_WORKS.length - 1);

  return (
    <div className="bg-[#F7F5F0] text-[#162038]">
      {/* Hero: Asymmetric Split + Borderless Metrics Strip (No Boxes) */}
      <section className={`bg-[#F7F5F0] ${topOffsetClass} pb-14 sm:pb-16 border-b border-[#DCD7CD]`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-mono uppercase tracking-[0.18em] text-[#1266BE] font-bold">
                TALENT &amp; WORKFORCE
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#162038] tracking-tight leading-[1.08]">
                Skilled Technology Workforce, On Demand
              </h1>
              <p className="text-base text-[#525B68] leading-relaxed max-w-[52ch]">
                Add pre-screened engineers across AI, cloud infrastructure, cybersecurity, full-stack software, and enterprise data platforms.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  href={contactHref}
                  className="px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider shadow-sm transition-all active:scale-[0.98] whitespace-nowrap inline-flex items-center gap-2"
                >
                  <span>Discuss Staffing Needs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#models"
                  className="text-xs font-bold uppercase tracking-wider text-[#162038] hover:text-[#1266BE] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
                >
                  <span>Review Hiring Models</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[28px] overflow-hidden shadow-[0_24px_60px_-18px_rgba(22,32,56,0.16)] aspect-[16/10] bg-[#EAE7DF]">
                <img
                  src="/images/kgs_campus_hero.jpg"
                  alt="Kaizentrix Global Solutions architectural campus and engineering headquarters"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Open Typographic Metrics Strip */}
          <div className="border-t border-[#DCD7CD] pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {KGS_COMPANY_INFO.officialMetrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#1266BE] font-mono tracking-tight block">
                  {m.value}
                </span>
                <span className="text-xs sm:text-sm text-[#525B68] font-medium block">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1: Engineering & Operations Specialists (Architectural Hairline Matrix) */}
      <section className="bg-[#E9F0F7] py-16 sm:py-24 border-b border-[#C7DCEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-[60ch]">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
              Engineering &amp; Operations Specialists
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
              Role practices aligned with our cloud, security, software, data, and AI engineering teams.
            </p>
          </div>

          <div className="rounded-[28px] overflow-hidden border border-[#C7DCEB] bg-[#C7DCEB] shadow-[0_18px_40px_-18px_rgba(22,32,56,0.10)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
              {KGS_TALENT_ROLES.map((role) => {
                const Icon = ROLE_ICONS[role.title] ?? Users;
                return (
                  <Link
                    key={role.title}
                    href={contactHref}
                    className="group relative bg-[#F4F8FC] hover:bg-white p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#1266BE] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />

                    <div className="flex items-start justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white group-hover:bg-[#E9F0F7] border border-[#C7DCEB]/80 flex items-center justify-center text-[#1266BE] transition-colors duration-300">
                        <Icon className="w-5 h-5" strokeWidth={1.6} />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#1266BE] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-[#162038] group-hover:text-[#1266BE] transition-colors">
                        {role.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525B68] leading-relaxed">
                        {cleanCopy(role.desc)}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Staffing & Placement Models (Interactive Split Showcase - Unique Image per Tab) */}
      <section id="models" className="bg-white py-16 sm:py-24 border-b border-[#DCD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
                Staffing &amp; Placement Models
              </h2>
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed max-w-[54ch]">
                Structured hiring arrangements tailored around sprint timelines, compliance, and permanent team growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {KGS_TALENT_MODELS.map((model, idx) => {
                const isSelected = idx === activeModelIdx;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setActiveModelIdx(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all active:scale-[0.98] whitespace-nowrap ${
                      isSelected
                        ? "bg-[#1266BE] text-white shadow-sm"
                        : "bg-[#F7F5F0] text-[#162038] hover:bg-[#EAE7DF]"
                    }`}
                  >
                    {model.title}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4 pt-1">
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed max-w-[54ch]">
                {cleanCopy(activeModel.description)}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-5 pt-1">
                {activeModel.benefits.map((b) => (
                  <div
                    key={b}
                    className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#162038]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4E8A18] shrink-0" />
                    <span>{cleanCopy(b)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={contactHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider transition-all active:scale-[0.98] shadow-sm whitespace-nowrap"
              >
                <span>Discuss Staffing Needs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[28px] overflow-hidden shadow-[0_24px_54px_-16px_rgba(22,32,56,0.14)] aspect-[16/10] bg-[#F7F5F0]">
              <img
                src={activeVisual.image}
                alt={activeVisual.alt}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: How It Works (Animated Interactive Process Rail) */}
      <section
        ref={howSectionRef}
        onMouseEnter={() => setPauseStepCycle(true)}
        onMouseLeave={() => setPauseStepCycle(false)}
        className="bg-[#F7F5F0] py-16 sm:py-24 border-b border-[#DCD7CD]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2 max-w-[60ch]">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
              From sharing role scope to technical interviews and fast onboarding.
            </p>
          </div>

          <div className="relative">
            {/* Base hairline connector */}
            <div
              aria-hidden="true"
              className="how-rail-track hidden lg:block absolute top-6 left-6 right-6 h-[2px] bg-[#DCD7CD] overflow-hidden"
            >
              {/* Animated Cobalt Progress Fill */}
              <div
                className="h-full w-full bg-[#1266BE] origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{ transform: `scaleX(${railProgressScale})` }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {HOW_IT_WORKS.map((stage, idx) => {
                const isActive = idx === activeStepIdx;
                const isCompleted = idx < activeStepIdx;

                return (
                  <button
                    key={stage.step}
                    type="button"
                    onMouseEnter={() => setActiveStepIdx(idx)}
                    onClick={() => setActiveStepIdx(idx)}
                    className="how-step-item text-left space-y-4 group cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`w-12 h-12 rounded-full font-mono font-extrabold text-sm flex items-center justify-center transition-[background-color,border-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isActive
                          ? "bg-[#1266BE] text-white scale-110 -translate-y-1 shadow-[0_12px_28px_-6px_rgba(18,102,190,0.45)] ring-4 ring-[#1266BE]/20"
                          : isCompleted
                            ? "bg-white text-[#1266BE] border-2 border-[#1266BE] shadow-sm"
                            : "bg-white text-[#162038] border border-[#C7DCEB] shadow-sm group-hover:border-[#1266BE]/60 group-hover:text-[#1266BE]"
                      }`}
                    >
                      {stage.step}
                    </div>

                    <div
                      className={`space-y-1.5 transition-[transform,opacity] duration-300 ${
                        isActive ? "translate-x-0.5 opacity-100" : "opacity-90 group-hover:opacity-100"
                      }`}
                    >
                      <h3
                        className={`text-lg font-bold transition-colors duration-300 ${
                          isActive
                            ? "text-[#1266BE]"
                            : "text-[#162038] group-hover:text-[#1266BE]"
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="text-sm text-[#525B68] leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Technology Internship Programs (Light Split Band, Unique Coding Lab Image) */}
      <section className="bg-[#E9F0F7] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-[28px] overflow-hidden shadow-[0_20px_48px_-16px_rgba(22,32,56,0.16)] aspect-[16/10] bg-white">
              <img
                src="/images/student_coding_lab.jpg"
                alt="Technology interns pair-programming and collaborating with mentors in engineering lab"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
              Technology Internship Programs
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed max-w-[58ch]">
              KGS runs practical internships across Python Full Stack, Java Full Stack, Data Engineering, and AI/ML alongside CWDP and CSAP corporate workforce pathways.
            </p>
            <div className="pt-1">
              <Link
                href="/student"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider shadow-sm transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <span>Explore Internship Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
