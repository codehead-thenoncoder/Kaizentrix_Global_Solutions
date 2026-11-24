"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { SvayamPhoneMockup } from "@/components/business/SvayamPhoneMockup";
import "@/styles/svayam-portal.css";
import {
  ArrowRight,
  ShieldCheck,
  Users,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Zap,
  Globe2,
  Lock,
  Pause,
  Play,
  Briefcase,
  Layers,
  Cpu,
  Server,
  ExternalLink,
  ChevronLeft,
} from "lucide-react";

export default function BusinessEnterpriseHomepage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Scroll-driven animation state
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState<number>(0);
  const [isHero, setIsHero] = useState<boolean>(true);
  const [selectedWorkTab, setSelectedWorkTab] = useState<number>(0);

  // 5 Strategic Narrative Beats (Tailored for KGS Business Enterprise)
  const beats = [
    {
      index: 0,
      eyebrow: "Point 01 · Custom Product Engineering",
      title: "Enterprise architecture engineered from ground zero.",
      body: "High-throughput distributed backends, fault-tolerant microservices, and reactive web platforms tailored to your business operations. Production architectures engineered for 40,000+ TPS and zero dropped transactions.",
      tag: "Product Engineering",
      ctaText: "Explore Engineering Services",
      ctaHref: "/business/services",
    },
    {
      index: 1,
      eyebrow: "Point 02 · Dedicated Client Admin Portal",
      title: "Your own enterprise control plane.",
      body: "Track live sprint velocity, burn-down telemetry, git commits, code reviews, and cloud cost burn in one unified client console with single-sign-on. Complete visibility, zero guesswork.",
      tag: "Client Admin Console",
      ctaText: "Explore Client Console",
      ctaHref: "/business/contact",
    },
    {
      index: 2,
      eyebrow: "Point 03 · Autonomous AI Systems & Agents",
      title: "Autonomous AI agents built into workflows.",
      body: "Deploy custom LLM pipelines, autonomous reasoning agents, and zero-trust inference meshes without enterprise data leakage. From document intelligence to automated customer triage.",
      tag: "Enterprise AI & LLM",
      ctaText: "Consult AI Architect",
      ctaHref: "/business/services",
    },
    {
      index: 3,
      eyebrow: "Point 04 · Multi-Cloud & DevOps Telemetry",
      title: "Multi-cloud architecture that never sleeps.",
      body: "Kubernetes, Terraform, AWS, Azure, and GCP setups backed by guaranteed 99.99% uptime SLAs. Automated continuous delivery pipelines and sub-second failover clusters.",
      tag: "Cloud & DevOps Mesh",
      ctaText: "Review Infrastructure SLA",
      ctaHref: "/business/services",
    },
    {
      index: 4,
      eyebrow: "Point 05 · Enterprise ROI & Velocity",
      title: "More velocity. Lower burn. Zero tech debt.",
      body: "Cut software delivery cycles by 60% and reduce operational costs with SLA guarantees. Dedicated senior engineering squads assembled and deployed within 48 hours.",
      tag: "Measurable Impact & ROI",
      ctaText: "Request SOW Proposal",
      ctaHref: "/business/contact",
    },
  ];

  // Scroll-driven calculation
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setScrollProgress(progress);

      const heroActive = progress < 0.10;
      setIsHero(heroActive);

      if (!heroActive) {
        const beatProgress = Math.min(0.999, Math.max(0, (progress - 0.10) / 0.90));
        const index = Math.min(4, Math.max(0, Math.floor(beatProgress * 5)));
        setActiveBeatIndex(index);
      } else {
        setActiveBeatIndex(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Jump to specific beat by clicking bottom pill tabs
  const scrollToBeat = (index: number) => {
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetProgress = 0.10 + (index + 0.5) * (0.90 / 5);
    const targetY = containerTop + targetProgress * totalScrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const scrollToHero = () => {
    if (!containerRef.current) return;
    window.scrollTo({ top: containerRef.current.offsetTop, behavior: "smooth" });
  };

  const currentBeat = beats[activeBeatIndex];

  // Client Stories Carousel Data (Exact Svayam AI styling)
  const clientStories = [
    {
      no: "01",
      tint: "#161b26",
      quote: "“KGS scaled our core payment engine to 40,000 TPS with zero transaction drops. Deployed 12 senior engineers in under 48 hours.”",
      author: "Arjun Venkat",
      role: "VP of Engineering",
      company: "FinTech Scale-Up",
      metric: "40k TPS · 48h Deploy",
      tag: "BFSI & Core Banking",
    },
    {
      no: "02",
      tint: "#1a1e29",
      quote: "“Warehouse turnaround dropped by 42% in the first 90 days of deploying KGS WMS across 14 regional distribution hubs.”",
      author: "Sarah Lindqvist",
      role: "Chief Supply Chain Officer",
      company: "Apex Global Logistics",
      metric: "-42% Turnaround Time",
      tag: "Supply Chain & IoT",
    },
    {
      no: "03",
      tint: "#162420",
      quote: "“HIPAA compliance, automated clinical pipelines, and sub-second patient record queries. Exceptional engineering rigor.”",
      author: "Dr. Rajiv Menon",
      role: "Chief Information Officer",
      company: "CureHealth Technologies",
      metric: "99.99% Compliance Score",
      tag: "Healthcare Cloud",
    },
    {
      no: "04",
      tint: "#24191a",
      quote: "“Handled 10x Black Friday traffic with 100% uptime and automated failover across AWS and Azure multi-cloud zones.”",
      author: "Elena Rostov",
      role: "VP of Technology",
      company: "OmniRetail Global",
      metric: "10x Flash Sale Scale",
      tag: "E-Commerce Infrastructure",
    },
    {
      no: "05",
      tint: "#211b2b",
      quote: "“The autonomous agent pipelines built by KGS reduced our manual operations overhead by 70% in under four months.”",
      author: "Marcus Chen",
      role: "Head of AI & Data",
      company: "Quantix Intelligence",
      metric: "70% Manual Ops Cut",
      tag: "Enterprise AI & LLM",
    },
  ];

  // Work Showcase Platforms Data (Exact Dual Device Presentation)
  const workPlatforms = [
    {
      id: "wms",
      name: "KGS Nexus WMS",
      kind: "Proprietary Supply Chain & Warehouse Intelligence",
      url: "wms.kaizentrix.com",
      tag: "Logistics & Supply Chain",
      stats: "14 Hubs Live · 2.8M Items Tracked · 99.9% RFID Accuracy",
      description: "Enterprise warehouse operating platform featuring dynamic slotting, automated forklift dispatch, and real-time RFID inventory tracking.",
      browserUI: {
        title: "Warehouse Distribution Matrix · Hub #04",
        metric1: { label: "Daily Pallets Dispatched", value: "14,820", change: "+24% YoY" },
        metric2: { label: "Pick-Pack Accuracy", value: "99.94%", change: "Zero Errors" },
        metric3: { label: "Dock Turnaround Time", value: "18.4 min", change: "-42% SLA" },
        rows: [
          { code: "BAY-12A", sku: "SKU-99214 Electronic Sensors", qty: "4,200 units", status: "Loaded", carrier: "KGS Express" },
          { code: "BAY-08C", sku: "SKU-33810 Microcontroller Boards", qty: "1,850 units", status: "Staging", carrier: "BlueDart Air" },
          { code: "BAY-03F", sku: "SKU-81920 Industrial Power Cells", qty: "920 units", status: "Inbound", carrier: "DHL Global" },
        ],
      },
      mobileUI: {
        screenTitle: "Forklift Scanner Pod",
        action: "Scan Bay Barcode",
        activeOrder: "Order #8841-A",
        assignedBay: "Bay 12-A",
        status: "Ready for Dispatch",
      },
    },
    {
      id: "sentinel",
      name: "Kaizen Defense Sentinel",
      kind: "AI-Powered Cyber Threat & API Mesh",
      url: "sentinel.kaizentrix.com",
      tag: "Cybersecurity & API Mesh",
      stats: "40M Threats Blocked · < 1ms Latency · Zero False Positives",
      description: "Real-time perimeter defense system with automated packet inspection, DDoS absorption, and LLM-driven threat hunting.",
      browserUI: {
        title: "Threat Telemetry & Security Mesh Monitor",
        metric1: { label: "Perimeter Packets/sec", value: "1.82M", change: "Normal Peak" },
        metric2: { label: "Automated Mitigations", value: "482/hr", change: "100% Blocked" },
        metric3: { label: "Average Edge Latency", value: "0.85 ms", change: "Sub-millisecond" },
        rows: [
          { code: "RULE-99", sku: "SQL Injection Probe Blocked", qty: "184.22.91.x", status: "Isolated", carrier: "Edge Firewall" },
          { code: "RULE-42", sku: "Distributed SYN Flood Absorbed", qty: "3.2 Gbps", status: "Absorbed", carrier: "Cloud Shield" },
          { code: "RULE-17", sku: "OAuth Token Forgery Attempt", qty: "JWT Tamper", status: "Blacklisted", carrier: "Zero-Trust Mesh" },
        ],
      },
      mobileUI: {
        screenTitle: "SOC Sentinel Alert",
        action: "Threat Auto-Neutralized",
        activeOrder: "Incident #9921",
        assignedBay: "Edge US-East",
        status: "Zero Breach Risk",
      },
    },
    {
      id: "finops",
      name: "Cloud FinOps Telemetry",
      kind: "Multi-Cloud Cost Reduction & K8s Autopilot",
      url: "finops.kaizentrix.com",
      tag: "Cloud Infrastructure",
      stats: "$2.4M Saved · AWS & Azure · Automated Downscaling",
      description: "Automated cost intelligence engine that eliminates orphan volumes, rightsizes Kubernetes workloads, and optimizes spot instances in real time.",
      browserUI: {
        title: "Multi-Cloud Cost Governance & Reclamation",
        metric1: { label: "Monthly Cloud Run-Rate", value: "$84,200", change: "-38% Saved" },
        metric2: { label: "Reclaimed Idle Compute", value: "128 Nodes", change: "Autopilot" },
        metric3: { label: "Kubernetes Rightsizing", value: "98.2%", change: "Zero OOM" },
        rows: [
          { code: "AWS-EKS", sku: "us-east-1 Production Cluster", qty: "48 Pods", status: "Optimized", carrier: "-$4,800/mo" },
          { code: "AZURE-AKS", sku: "West Europe Analytics Mesh", qty: "32 Pods", status: "Optimized", carrier: "-$3,200/mo" },
          { code: "GCP-GKE", sku: "asia-south1 Microservices", qty: "24 Pods", status: "Optimized", carrier: "-$2,100/mo" },
        ],
      },
      mobileUI: {
        screenTitle: "FinOps Spend Radar",
        action: "Idle Compute Purged",
        activeOrder: "Batch #4102",
        assignedBay: "AWS us-east-1",
        status: "$14.2k Saved",
      },
    },
    {
      id: "talentx",
      name: "TalentX Squad Matcher",
      kind: "AI-Powered Technical Assessment & SOW Engine",
      url: "talent.kaizentrix.com",
      tag: "Talent & Capability",
      stats: "< 48h Turnaround · 99.2% Retention · Top 1% Engineers",
      description: "Rigorous algorithmic candidate evaluation engine that pairs enterprise teams with pre-vetted full-stack squads in under 48 hours.",
      browserUI: {
        title: "Engineering Squad Dispatch & Verification",
        metric1: { label: "Squad Assembly Time", value: "36 Hours", change: "Record Speed" },
        metric2: { label: "First-Time Match Rate", value: "96.4%", change: "Vetted Rigor" },
        metric3: { label: "Active Enterprise SOWs", value: "142 Contracts", change: "100% SLA" },
        rows: [
          { code: "SQUAD-1", sku: "React + Golang Enterprise Pod", qty: "6 Engineers", status: "Active", carrier: "FinTech Global" },
          { code: "SQUAD-2", sku: "Data Engineering & Snowflake", qty: "4 Architects", status: "Deployed", carrier: "Healthcare Corp" },
          { code: "SQUAD-3", sku: "DevOps & K8s Site Reliability", qty: "3 Engineers", status: "Active", carrier: "OmniRetail Group" },
        ],
      },
      mobileUI: {
        screenTitle: "Squad Match Active",
        action: "Candidate Pod Ready",
        activeOrder: "Req #7712",
        assignedBay: "Golang / React",
        status: "Deployed in 48h",
      },
    },
  ];

  const currentWork = workPlatforms[selectedWorkTab];

  // Carousel scroll helpers
  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="svayam-root min-h-screen">
      {/* ========================================================================= */}
      {/* 1. APPLE-LEVEL SCROLL-DRIVEN STICKY STORY SECTION (#top / .story)        */}
      {/* ========================================================================= */}
      <div ref={containerRef} className="story-scroll-container">
        <section id="top" className="story__stage">
          <div className="story__inner">
            {/* A. LEFT COLUMN: PERSISTENT HERO & SCROLL-DRIVEN 5 NARRATIVE BEATS */}
            <div className="story__copy">
              {/* HERO BLOCK (Active at scrollProgress < 0.10) */}
              <div
                className="beat"
                style={{
                  opacity: isHero ? 1 : 0,
                  transform: isHero ? "translateY(-50%)" : "translateY(-75%) scale(0.97)",
                  pointerEvents: isHero ? "auto" : "none",
                  visibility: isHero ? "visible" : "hidden",
                  transition: "opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <p className="t-eyebrow mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#72C02C] animate-pulse" />
                  Enterprise Digital Engineering · KGS Global
                </p>
                <h1 className="t-headline text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.04]">
                  <span className="text-slate-400 block">Not just software squads.</span>
                  <span className="text-white block mt-1">Systems that scale.</span>
                </h1>
                <p className="beat__body text-slate-300 text-sm sm:text-base leading-relaxed mt-4 max-w-lg">
                  We engineer mission-critical platforms, deploy autonomous AI systems, manage multi-cloud infrastructure, and assemble elite engineering squads in <strong className="text-white font-semibold">under 48 hours</strong>.
                </p>
                <div className="beat__cta mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/business/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
                  >
                    <span>Request SOW Proposal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => scrollToBeat(0)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 backdrop-blur-md transition-all hover:scale-105"
                  >
                    <span>Explore The 5 Systems</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 5 NARRATIVE BEATS (Active at scrollProgress >= 0.10) */}
              {beats.map((beat, idx) => {
                const isActive = !isHero && activeBeatIndex === idx;
                return (
                  <div
                    key={beat.index}
                    className="beat"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive
                        ? "translateY(-50%)"
                        : isHero || idx > activeBeatIndex
                        ? "translateY(-25%) scale(0.97)"
                        : "translateY(-75%) scale(0.97)",
                      pointerEvents: isActive ? "auto" : "none",
                      visibility: isActive ? "visible" : "hidden",
                      transition: "opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  >
                    <p className="beat__eyebrow">{beat.eyebrow}</p>
                    <h2 className="beat__title text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-[1.06]">
                      {beat.title}
                    </h2>
                    <p className="beat__body text-slate-300 text-sm sm:text-base leading-relaxed mt-4 max-w-lg">
                      {beat.body}
                    </p>
                    <div className="beat__cta mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={beat.ctaHref}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
                      >
                        <span>{beat.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={scrollToHero}
                        className="px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white font-semibold text-xs border border-white/10 transition-all"
                      >
                        Back to Top ↑
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* B. RIGHT COLUMN: 3D TITANIUM PHONE MOCKUP (ZERO OVERLAP, AMBIENT GLOW) */}
            <div className="story__device">
              <SvayamPhoneMockup activeBeatIndex={isHero ? 0 : activeBeatIndex} />
            </div>
          </div>

          {/* C. BOTTOM INTERACTIVE STEP PROGRESS BAR (01 to 05 PILLS) */}
          <div className="story__progress">
            {beats.map((beat, idx) => {
              const isActive = !isHero && activeBeatIndex === idx;
              return (
                <button
                  key={beat.index}
                  onClick={() => scrollToBeat(idx)}
                  className="sp"
                  data-active={isActive ? "true" : "false"}
                >
                  <span className="font-mono text-[11px] font-bold">{`0${idx + 1}`}</span>
                  <span className="hidden sm:inline font-semibold">{beat.tag}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* 2. CLIENT STORIES CAROUSEL SECTION (#stories / .stories)                  */}
      {/* ========================================================================= */}
      <section id="stories" className="stories-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <p className="t-eyebrow">Client stories</p>
              <h2 className="t-headline text-white mt-1">Hear it from them.</h2>
              <p className="t-intro mt-2">
                Real enterprise leaders. <strong>In their own words.</strong>
              </p>
            </div>

            {/* Carousel Navigation Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollCarousel("left")}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
                title="Previous story"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
                title="Next story"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </header>
        </div>

        {/* Horizontal Carousel Track */}
        <div ref={carouselRef} className="stories__stage">
          {clientStories.map((story) => (
            <div
              key={story.no}
              className="scard group cursor-pointer"
              style={{ "--tint": story.tint } as React.CSSProperties}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <span className="scard__no text-white/60">{story.no}</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-bold text-white/90 border border-white/10">
                  {story.tag}
                </span>
              </div>

              {/* Quote Content */}
              <blockquote className="scard__quote">
                {story.quote}
              </blockquote>

              {/* Card Meta Footer */}
              <div className="scard__meta">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="font-bold text-sm text-white">{story.author}</span>
                  <span className="text-[11px] font-mono font-bold text-[#72C02C]">
                    {story.metric}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {story.role} &bull; <span className="text-slate-300">{story.company}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. DUAL-DEVICE WORK SHOWCASE (#work / .work)                              */}
      {/* ========================================================================= */}
      <section id="work" className="work-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10 text-center md:text-left">
            <p className="t-eyebrow">Our work</p>
            <h2 className="t-headline text-white mt-1">Platforms that perform.</h2>
            <p className="t-intro max-w-2xl mt-2">
              Real enterprise software and proprietary platforms powering live industries. <strong>Select any platform</strong> to explore.
            </p>
          </header>

          {/* Product Switcher Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {workPlatforms.map((plat, idx) => (
              <button
                key={plat.id}
                onClick={() => setSelectedWorkTab(idx)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  selectedWorkTab === idx
                    ? "bg-[#0071e3] text-white shadow-lg shadow-blue-500/25 scale-102"
                    : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/5"
                }`}
              >
                <span>{plat.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/30 font-mono">
                  {plat.tag.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Dual-Device Stage Presentation */}
          <div className="wk__stage">
            {/* Desktop Browser Mockup (.wk__win) */}
            <div className="wk__win">
              {/* Browser Header Bar */}
              <div className="wk__bar">
                <span className="wk__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="wk__url">
                  <Lock className="w-3 h-3 text-[#72C02C]" />
                  <span>{currentWork.url}</span>
                </span>
              </div>

              {/* Inside Browser Window Dashboard Preview */}
              <div className="p-5 sm:p-7 overflow-y-auto flex-1 bg-[#101116] text-white space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400 font-bold">
                      {currentWork.kind}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                      {currentWork.browserUI.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#72C02C]/15 text-[#72C02C] border border-[#72C02C]/30 self-start sm:self-auto">
                    {currentWork.stats}
                  </span>
                </div>

                {/* 3 Live Metric Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-xs text-slate-400 block font-medium">
                      {currentWork.browserUI.metric1.label}
                    </span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-xl font-bold text-white font-mono">
                        {currentWork.browserUI.metric1.value}
                      </span>
                      <span className="text-[10px] text-[#72C02C] font-semibold">
                        {currentWork.browserUI.metric1.change}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-xs text-slate-400 block font-medium">
                      {currentWork.browserUI.metric2.label}
                    </span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-xl font-bold text-white font-mono">
                        {currentWork.browserUI.metric2.value}
                      </span>
                      <span className="text-[10px] text-sky-400 font-semibold">
                        {currentWork.browserUI.metric2.change}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-xs text-slate-400 block font-medium">
                      {currentWork.browserUI.metric3.label}
                    </span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-xl font-bold text-white font-mono">
                        {currentWork.browserUI.metric3.value}
                      </span>
                      <span className="text-[10px] text-purple-400 font-semibold">
                        {currentWork.browserUI.metric3.change}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live Data Table Rows */}
                <div className="rounded-xl border border-white/10 overflow-hidden bg-black/30">
                  <div className="px-4 py-2 bg-white/5 border-b border-white/10 text-[11px] font-bold text-slate-400 uppercase tracking-wider grid grid-cols-12">
                    <span className="col-span-3">Identifier</span>
                    <span className="col-span-5">Resource Description</span>
                    <span className="col-span-2">Throughput</span>
                    <span className="col-span-2 text-right">Status</span>
                  </div>
                  <div className="divide-y divide-white/5 text-xs">
                    {currentWork.browserUI.rows.map((row, rIdx) => (
                      <div key={rIdx} className="px-4 py-2.5 grid grid-cols-12 items-center">
                        <span className="col-span-3 font-mono font-bold text-slate-200">
                          {row.code}
                        </span>
                        <span className="col-span-5 text-slate-300 truncate">
                          {row.sku}
                        </span>
                        <span className="col-span-2 font-mono text-slate-400">
                          {row.qty}
                        </span>
                        <span className="col-span-2 text-right">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#72C02C]/20 text-[#72C02C]">
                            {row.status}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping Mobile Phone Mockup (.wk__phone) */}
            <div className="wk__phone hidden md:flex flex-col">
              <span className="wk__phone-island" />
              <div className="pt-8 px-3.5 pb-4 text-white flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">
                    Mobile Dispatch App
                  </span>
                  <h4 className="text-xs font-bold text-white mt-0.5">
                    {currentWork.mobileUI.screenTitle}
                  </h4>
                  <div className="mt-3 p-2.5 rounded-xl bg-white/10 border border-white/10 text-center">
                    <span className="text-[10px] text-slate-300 block">Active Assignment</span>
                    <span className="text-xs font-bold text-sky-400 block mt-0.5">
                      {currentWork.mobileUI.activeOrder}
                    </span>
                    <span className="text-[9px] font-mono text-emerald-400 block mt-1">
                      {currentWork.mobileUI.status}
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-blue-600 text-white text-center text-xs font-bold shadow-md">
                  {currentWork.mobileUI.action}
                </div>
              </div>
            </div>
          </div>

          {/* Description & Link Bar */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/10 gap-4">
            <div>
              <h4 className="text-sm font-bold text-white">{currentWork.name}</h4>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                {currentWork.description}
              </p>
            </div>
            <Link
              href="/business/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all whitespace-nowrap self-start sm:self-auto"
            >
              <span>Explore Platform Suite</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. HIGH-IMPACT DARK CTA SECTION (#contact / .cta)                         */}
      {/* ========================================================================= */}
      <section id="contact" className="cta-section">
        {/* Ambient Bottom Light Radial Sheen (.cta__light) */}
        <div className="cta__light" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <p className="t-eyebrow">Enterprise Advisory</p>

          <h2 className="t-hero text-white">
            <span className="t-muted">Let's build</span>
            <br />
            <span>your enterprise system.</span>
          </h2>

          <p className="t-intro max-w-xl mx-auto text-slate-300">
            Send us your technical requirements. We will assess your architecture, draft an SLA-backed execution roadmap, and deploy dedicated senior engineering squads within <strong>48 hours</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/business/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm shadow-2xl transition-all hover:scale-105 active:scale-95"
            >
              <Briefcase className="w-4 h-4 text-[#0052CC]" />
              <span>Schedule Architecture Consultation</span>
            </Link>

            <Link
              href="/business/services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Explore Enterprise Services</span>
            </Link>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#72C02C]" />
              Strict Non-Disclosure (NDA)
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#72C02C]" />
              SLA-Guaranteed Delivery
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#72C02C]" />
              Zero Lock-In Contracts
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
