"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { KGS_COMPANY_INFO } from "@/lib/kgsData";
import { ArrowRight, CheckCircle2, Compass, Globe2, MapPin, ShieldCheck } from "lucide-react";

const cleanCopy = (text: string) =>
  text.replace(/\s*[—–]\s*/g, ", ").replace(/ · /g, ", ");

export default function AboutPageContent() {
  const [activePrincipleIdx, setActivePrincipleIdx] = useState(0);
  const [activeValueIdx, setActiveValueIdx] = useState(0);

  const pageRef = useRef<HTMLDivElement>(null);
  const principleRefs = useRef<(HTMLElement | null)[]>([]);

  const activePrinciple =
    KGS_COMPANY_INFO.principles[activePrincipleIdx] ?? KGS_COMPANY_INFO.principles[0];
  const activeValue =
    KGS_COMPANY_INFO.officialValues[activeValueIdx] ?? KGS_COMPANY_INFO.officialValues[0];

  // Scroll-sync active principle as user scrolls through chapters
  useEffect(() => {
    const els = principleRefs.current.filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-principle-idx");
            if (idxAttr !== null) {
              setActivePrincipleIdx(Number(idxAttr));
            }
          }
        });
      },
      {
        rootMargin: "-32% 0px -42% 0px",
        threshold: 0.05,
      }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Transform-only scroll animations (never locked at opacity 0)
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const targets = root.querySelectorAll<HTMLElement>(".about-scroll-rise");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target,
              { y: 22, scale: 0.985 },
              {
                y: 0,
                scale: 1,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform",
              }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const jumpToPrinciple = (idx: number, num: number) => {
    setActivePrincipleIdx(idx);
    const el = document.getElementById(`principle-${num}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div ref={pageRef} className="bg-[#F7F5F0] text-[#162038]">
      {/* Section 0: Asymmetric Hero Split & Open Typographic Metrics Strip */}
      <section className="relative bg-[#F7F5F0] pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#DCD7CD] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[520px] rounded-full blur-3xl opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(18,102,190,0.16) 0%, rgba(18,102,190,0.03) 65%, transparent 80%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-mono uppercase tracking-[0.18em] text-[#1266BE] font-bold">
                ABOUT KAIZENTRIX
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#162038] tracking-tight leading-[1.08]">
                Continuous Innovation. Global Impact.
              </h1>
              <p className="text-base text-[#525B68] leading-relaxed max-w-[54ch]">
                {cleanCopy(KGS_COMPANY_INFO.officialStory)}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  href="/business/contact"
                  className="px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider shadow-[0_12px_28px_-8px_rgba(18,102,190,0.45)] hover:shadow-[0_18px_36px_-8px_rgba(18,102,190,0.62)] transition-all active:scale-[0.98] whitespace-nowrap inline-flex items-center gap-2"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#principles"
                  className="text-xs font-bold uppercase tracking-wider text-[#162038] hover:text-[#1266BE] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
                >
                  <span>The Kaizentrix Way</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative group isolate">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-2 -bottom-5 top-8 rounded-[32px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 85%, rgba(18,102,190,0.38) 0%, transparent 75%)",
                }}
              />
              <div className="relative z-10 rounded-[28px] overflow-hidden aspect-[16/10] bg-[#EAE7DF] shadow-[0_24px_60px_-18px_rgba(22,32,56,0.16)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                <img
                  src="/images/kgs_campus_hero.jpg"
                  alt="Kaizentrix Global Solutions engineering headquarters entrance"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Open Borderless Typographic Metrics Strip */}
          <div className="about-scroll-rise border-t border-[#DCD7CD] pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {KGS_COMPANY_INFO.officialMetrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#1266BE] font-mono tracking-tight block">
                  {metric.value}
                </span>
                <span className="text-xs sm:text-sm text-[#525B68] font-medium block">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1: Scroll-Based "The Kaizentrix Way — 10 Principles" (No Boxes) */}
      <section id="principles" className="bg-white py-16 sm:py-24 border-b border-[#DCD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2 max-w-[62ch]">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
              The Kaizentrix Way: 10 Principles
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
              {cleanCopy(KGS_COMPANY_INFO.officialTeamNote)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Principle Compass with Underglow */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 hidden lg:block">
              <div className="relative isolate">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -bottom-6 top-6 rounded-[36px] blur-2xl opacity-80 transition-all duration-500 z-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 45% 85%, rgba(18,102,190,0.20) 0%, rgba(78,138,24,0.08) 55%, transparent 80%)",
                  }}
                />

                <div className="relative z-10 space-y-6 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#1266BE] text-white flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(18,102,190,0.45)]">
                      <Compass className="w-5 h-5" strokeWidth={1.7} />
                    </div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1266BE]">
                      Principle {String(activePrinciple.num).padStart(2, "0")} of 10
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="text-6xl font-extrabold font-mono text-[#1266BE]/15 leading-none select-none">
                      {String(activePrinciple.num).padStart(2, "0")}
                    </div>
                    <h3 className="text-3xl font-extrabold text-[#162038] tracking-tight">
                      {activePrinciple.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#4E8A18]">
                      &ldquo;{activePrinciple.tagline}&rdquo;
                    </p>
                    <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
                      {cleanCopy(activePrinciple.desc)}
                    </p>
                  </div>

                  {/* Interactive 01-10 Quick-Jump Strip */}
                  <div className="border-t border-[#EAE7DF] pt-5 flex flex-wrap gap-2">
                    {KGS_COMPANY_INFO.principles.map((p, idx) => {
                      const isCurrent = idx === activePrincipleIdx;
                      return (
                        <button
                          key={p.num}
                          type="button"
                          onClick={() => jumpToPrinciple(idx, p.num)}
                          className={`w-9 h-9 rounded-full text-xs font-mono font-bold transition-all duration-300 ${
                            isCurrent
                              ? "bg-[#1266BE] text-white shadow-[0_8px_20px_-4px_rgba(18,102,190,0.50)] scale-105"
                              : "bg-[#F7F5F0] text-[#525B68] hover:bg-[#E9F0F7] hover:text-[#1266BE]"
                          }`}
                        >
                          {String(p.num).padStart(2, "0")}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Flowing Scroll Chapters */}
            <div className="lg:col-span-7 divide-y divide-[#EAE7DF]">
              {KGS_COMPANY_INFO.principles.map((p, idx) => {
                const isActive = idx === activePrincipleIdx;
                return (
                  <article
                    key={p.num}
                    id={`principle-${p.num}`}
                    data-principle-idx={idx}
                    ref={(el) => {
                      principleRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActivePrincipleIdx(idx)}
                    className="about-scroll-rise relative py-7 sm:py-8 group isolate"
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-x-3 bottom-0 top-4 rounded-3xl blur-2xl transition-opacity duration-500 -z-10 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                      style={{
                        background:
                          "radial-gradient(ellipse at 40% 85%, rgba(18,102,190,0.16) 0%, transparent 72%)",
                      }}
                    />

                    <div
                      className={`flex items-start gap-5 px-2 sm:px-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? "lg:translate-x-2" : "lg:group-hover:translate-x-1.5"
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-full font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 ${
                          isActive
                            ? "bg-[#1266BE] text-white shadow-[0_10px_24px_-6px_rgba(18,102,190,0.48)]"
                            : "bg-[#F7F5F0] text-[#162038] group-hover:bg-[#E9F0F7] group-hover:text-[#1266BE]"
                        }`}
                      >
                        {String(p.num).padStart(2, "0")}
                      </span>

                      <div className="space-y-1.5">
                        <h3
                          className={`text-lg sm:text-xl font-bold transition-colors duration-300 ${
                            isActive
                              ? "text-[#1266BE]"
                              : "text-[#162038] group-hover:text-[#1266BE]"
                          }`}
                        >
                          {p.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#4E8A18]">
                          &ldquo;{p.tagline}&rdquo;
                        </p>
                        <p className="text-sm text-[#525B68] leading-relaxed">
                          {cleanCopy(p.desc)}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Our Values Stage (Split Visual + Open Hairline Rows — Zero Boxes) */}
      <section id="values" className="bg-[#E9F0F7] py-16 sm:py-24 border-b border-[#C7DCEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-[60ch]">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
              Our Core Values
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
              Six principles guiding every architecture decision, security review, and client handover.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Interactive Visual Preview with Underglow */}
            <div className="lg:col-span-5 relative group isolate">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-2 -bottom-5 top-8 rounded-[32px] blur-2xl opacity-75 transition-opacity duration-500 z-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 85%, rgba(18,102,190,0.34) 0%, transparent 75%)",
                }}
              />
              <div className="relative z-10 space-y-5">
                <div className="rounded-[28px] overflow-hidden aspect-[16/10] bg-white shadow-[0_24px_54px_-16px_rgba(22,32,56,0.16)]">
                  <img
                    src="/images/services/engineering-pod.jpg"
                    alt="Kaizentrix engineering specialists reviewing project delivery outcomes"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-1 space-y-1.5">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1266BE]">
                    Active Value · {String(activeValueIdx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-bold text-[#162038]">{activeValue.title}</h3>
                  <p className="text-sm text-[#525B68] leading-relaxed">
                    {cleanCopy(activeValue.desc)}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Open Hairline Accordion List */}
            <div className="lg:col-span-7 divide-y divide-[#BFD4E6] border-y border-[#BFD4E6]">
              {KGS_COMPANY_INFO.officialValues.map((val, idx) => {
                const isSelected = idx === activeValueIdx;
                return (
                  <button
                    key={val.title}
                    type="button"
                    onMouseEnter={() => setActiveValueIdx(idx)}
                    onClick={() => setActiveValueIdx(idx)}
                    className={`w-full text-left py-5 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl transition-all duration-300 flex items-start gap-4 ${
                      isSelected ? "bg-white/80 shadow-sm" : "hover:bg-white/45"
                    }`}
                  >
                    <CheckCircle2
                      className={`w-5 h-5 mt-0.5 shrink-0 transition-colors duration-300 ${
                        isSelected ? "text-[#1266BE]" : "text-[#4E8A18]"
                      }`}
                    />
                    <div className="space-y-1 flex-1">
                      <h3
                        className={`text-base sm:text-lg font-bold transition-colors ${
                          isSelected ? "text-[#1266BE]" : "text-[#162038]"
                        }`}
                      >
                        {val.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525B68] leading-relaxed">
                        {cleanCopy(val.desc)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Bengaluru HQ & Group Ecosystem (Unboxed Architectural Directory) */}
      <section id="ecosystem" className="bg-[#F7F5F0] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="about-scroll-rise grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-b border-[#DCD7CD] pb-14">
            {/* Open Bengaluru HQ Directory Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1266BE]">
                <MapPin className="w-4 h-4" />
                <span>Bengaluru Headquarters</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#162038] tracking-tight">
                {KGS_COMPANY_INFO.name}
              </h2>
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
                {KGS_COMPANY_INFO.contact.address}
              </p>

              <div className="border-t border-[#DCD7CD] pt-4 space-y-2 text-sm text-[#162038]">
                <p>
                  <span className="text-[#525B68] mr-2">Phone:</span>
                  <span className="font-semibold">{KGS_COMPANY_INFO.contact.combinedPhone}</span>
                </p>
                <p>
                  <span className="text-[#525B68] mr-2">Email:</span>
                  <a
                    href={`mailto:${KGS_COMPANY_INFO.contact.email}`}
                    className="font-semibold text-[#1266BE] hover:underline"
                  >
                    {KGS_COMPANY_INFO.contact.email}
                  </a>
                </p>
                <p>
                  <span className="text-[#525B68] mr-2">Hours:</span>
                  <span>{KGS_COMPANY_INFO.contact.hours}</span>
                </p>
              </div>
            </div>

            {/* Open Group Ecosystem Hairline Index */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3D6C8B]">
                <Globe2 className="w-4 h-4" />
                <span>Group Ecosystem &amp; Strategic Partners</span>
              </div>

              <div className="divide-y divide-[#DCD7CD] border-y border-[#DCD7CD]">
                {KGS_COMPANY_INFO.groupEcosystem.map((entity) => (
                  <div
                    key={entity.name}
                    className="group relative py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-transform duration-300 hover:translate-x-1.5"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="w-4 h-4 text-[#4E8A18] shrink-0" />
                        <h3 className="text-base sm:text-lg font-bold text-[#162038] group-hover:text-[#1266BE] transition-colors">
                          {entity.name}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#525B68] pl-6">
                        {cleanCopy(entity.role)}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#1266BE] font-bold pl-6 sm:pl-0 shrink-0">
                      {entity.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Open Closing Invitation */}
          <div className="about-scroll-rise flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#162038] tracking-tight">
                Discuss Your Requirements
              </h2>
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
                Ask our Bengaluru engineering and consulting team about cloud infrastructure, security assessments, Data &amp; AI, or software delivery.
              </p>
            </div>
            <Link
              href="/business/contact"
              className="px-7 py-3.5 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider shadow-[0_12px_28px_-8px_rgba(18,102,190,0.45)] hover:shadow-[0_18px_36px_-8px_rgba(18,102,190,0.62)] transition-all active:scale-[0.98] whitespace-nowrap self-start sm:self-auto inline-flex items-center gap-2"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
