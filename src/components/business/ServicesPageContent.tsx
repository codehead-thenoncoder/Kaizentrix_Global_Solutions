"use client";

/**
 * @file Business Portal Services & Delivery Models
 * @module src/components/business/ServicesPageContent
 * @description Enterprise service catalog, proprietary platform filters, and engagement playbooks.
 */

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  KGS_OFFICIAL_SERVICES,
  KGS_OFFICIAL_PRODUCTS,
  KGS_TALENT_MODELS,
  type OfficialServiceItem,
} from "@/lib/kgsData";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  Gauge,
  GitBranch,
  GraduationCap,
  Layers,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Workflow,
  X,
} from "lucide-react";

type IconComponent = React.ComponentType<{
  className?: string;
  size?: number | string;
  strokeWidth?: number | string;
  style?: React.CSSProperties;
}>;

const cleanCopy = (text: string) => text.replace(/ · /g, ", ");

const SERVICE_ICONS: Record<string, IconComponent> = {
  cloud: Cloud,
  security: ShieldCheck,
  "data-ai": Brain,
  managed: Activity,
  consulting: Briefcase,
  "product-engineering": Code2,
};

const SERVICE_META: Record<string, { accent: string; image: string; caption: string }> = {
  cloud: {
    accent: "#1266BE",
    image: "/images/competencies/cloud-devops-infra.jpg",
    caption: "Multi-cloud infrastructure and automated DevOps topologies across AWS, Azure, and GCP.",
  },
  security: {
    accent: "#1E2A58",
    image: "/images/competencies/cybersecurity-defense.jpg",
    caption: "Zero-trust posture controls, threat modeling, and continuous audit readiness.",
  },
  "data-ai": {
    accent: "#0891B2",
    image: "/images/competencies/data-ai-gateway.jpg",
    caption: "Governed data pipelines connecting warehouse storage to predictive and agentic AI.",
  },
  managed: {
    accent: "#4E8A18",
    image: "/images/services/managed-noc.jpg",
    caption: "24/7 NOC and SOC reliability operations monitoring live infrastructure uptime.",
  },
  consulting: {
    accent: "#3D6C8B",
    image: "/images/services/engineering-pod.jpg",
    caption: "Fractional CIO and CTO architecture reviews and technology roadmap planning.",
  },
  "product-engineering": {
    accent: "#0F4C81",
    image: "/images/competencies/sprint-delivery.jpg",
    caption: "End-to-end discovery, architecture, security validation, and SaaS deployment.",
  },
};

const CAPABILITY_ICONS: Record<string, IconComponent> = {
  "Conversational AI": Bot,
  "Agentic AI": Workflow,
  "SaaS Platforms": Layers,
  "Cloud Monitoring Dashboards": Activity,
  "Security Assessment Tools": ShieldCheck,
  "API & Integration Platforms": GitBranch,
  "Subscription Managed Packages": SlidersHorizontal,
  "Digital Training Programs": GraduationCap,
  AIOps: Gauge,
};

const CAPABILITY_SHORT_DESC: Record<string, string> = {
  "Conversational AI": "Answer customer questions and surface internal knowledge faster.",
  "Agentic AI": "Automate connected multi-step workflows across enterprise tools.",
  "SaaS Platforms": "Multi-tenant software engineered for concurrent distributed teams.",
  "Cloud Monitoring Dashboards": "Single-pane health metrics across hybrid and multi-cloud stacks.",
  "Security Assessment Tools": "Vulnerability scanning and prioritized compliance remediation.",
  "API & Integration Platforms": "Secure API gateways syncing data across core applications.",
  "Subscription Managed Packages": "Tiered ongoing IT operations aligned with evolving teams.",
  "Digital Training Programs": "Applied technical tracks building practical team fluency.",
  AIOps: "ML telemetry analysis to detect and resolve incidents faster.",
};

const CAPABILITY_GROUPS = [
  { id: "all", label: "All Capabilities", categories: null },
  {
    id: "ai-ops",
    label: "AI & Automation",
    categories: ["AI & Engagement", "Autonomous Systems", "Ops Automation"],
  },
  {
    id: "cloud-sec",
    label: "Cloud & Security",
    categories: ["Infrastructure", "Cybersecurity", "Connectivity"],
  },
  {
    id: "platforms",
    label: "Platforms & Support",
    categories: ["Software", "Managed Services", "Consulting"],
  },
] as const;

const TALENT_VISUALS: Record<string, { image: string; alt: string }> = {
  contract: {
    image: "/images/services/engineering-pod.jpg",
    alt: "Dedicated engineering pod collaborating around technical architecture in studio",
  },
  "contract-to-hire": {
    image: "/images/competencies/talent-corporate-ld.jpg",
    alt: "Engineering team working through onboarding and applied project workflows",
  },
  permanent: {
    image: "/images/services/managed-noc.jpg",
    alt: "Full-time reliability and cloud specialists embedded in enterprise operations",
  },
};

export default function ServicesPageContent() {
  const [selectedService, setSelectedService] = useState<OfficialServiceItem | null>(null);
  const [activeGroup, setActiveGroup] =
    useState<(typeof CAPABILITY_GROUPS)[number]["id"]>("all");
  const [activeTalentIdx, setActiveTalentIdx] = useState(0);

  const currentGroup =
    CAPABILITY_GROUPS.find((g) => g.id === activeGroup) ?? CAPABILITY_GROUPS[0];
  const visibleCapabilities = currentGroup.categories
    ? KGS_OFFICIAL_PRODUCTS.filter((item) =>
        (currentGroup.categories as readonly string[]).includes(item.category)
      )
    : KGS_OFFICIAL_PRODUCTS;

  const activeTalent = KGS_TALENT_MODELS[activeTalentIdx] ?? KGS_TALENT_MODELS[0];
  const activeTalentVisual =
    TALENT_VISUALS[activeTalent.id] ?? TALENT_VISUALS.contract;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="bg-[#F7F5F0] text-[#162038]">
      {/* Hero: Clean Editorial Header Without Hero Image */}
      <section className="bg-[#F7F5F0] pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-[#DCD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="inline-block text-xs font-mono uppercase tracking-[0.18em] text-[#1266BE] font-bold">
            TECHNOLOGY SERVICES
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#162038] tracking-tight leading-[1.06] max-w-4xl">
            Cloud, Security, AI &amp; Engineering
          </h1>
          <p className="text-base sm:text-lg text-[#525B68] leading-relaxed max-w-[54ch]">
            We architect multi-cloud systems, tighten security compliance, and ship custom enterprise software and AI workflows.
          </p>
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link
              href="/business/contact"
              className="px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider shadow-sm transition-all active:scale-[0.98] whitespace-nowrap inline-flex items-center gap-2"
            >
              <span>Discuss Requirements</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#services"
              className="text-xs font-bold uppercase tracking-wider text-[#162038] hover:text-[#1266BE] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <span>Explore Practices</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: Core Technology Services */}
      <section id="services" className="bg-white py-16 sm:py-24 border-b border-[#DCD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-[65ch]">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
              Our Technology Services
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
              Select any practice below to inspect architecture scope, deliverables, and operational visuals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {KGS_OFFICIAL_SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.id] ?? Server;
              const meta = SERVICE_META[svc.id] ?? SERVICE_META.cloud;
              const accent = meta.accent;

              return (
                <div
                  key={svc.id}
                  className="w-full relative group isolate"
                  style={
                    {
                      "--accent-color": accent,
                      "--accent-bg": `${accent}08`,
                      "--accent-border": `${accent}40`,
                      "--accent-glow": `${accent}14`,
                      "--accent-shadow": `${accent}48`,
                    } as React.CSSProperties
                  }
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-1 -bottom-4 top-10 rounded-[32px] opacity-0 blur-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-1 z-0 motion-reduce:transition-none"
                    style={{
                      background: `radial-gradient(ellipse at 50% 85%, ${accent}58 0%, ${accent}26 52%, transparent 78%)`,
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className="w-full text-left relative z-10 rounded-[28px] overflow-hidden cursor-pointer h-full flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 active:scale-[0.98] shadow-[0_10px_30px_rgba(15,20,42,0.04)] group-hover:shadow-[0_24px_50px_-10px_var(--accent-shadow),0_10px_24px_-8px_var(--accent-shadow)] motion-reduce:transition-none"
                  >
                    <div
                      data-solution-card="true"
                      className="rounded-[28px] p-8 flex flex-col justify-between h-full min-h-[340px] w-full bg-white border border-slate-200/70 group-hover:border-[var(--accent-border)] text-[#162038] relative overflow-hidden transition-colors duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    >
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 15% 15%, var(--accent-glow) 0%, transparent 60%)",
                        }}
                      />

                      <div className="absolute -right-4 -bottom-4 opacity-[0.08] group-hover:opacity-[0.20] group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none z-0">
                        <Icon size={180} strokeWidth={1.2} style={{ color: accent }} />
                      </div>

                      <div className="relative z-10 flex flex-col h-full">
                        <div className="h-[58px] flex items-center mb-3">
                          <h3 className="text-lg sm:text-xl font-black leading-snug transition-colors duration-[450ms] text-[#162038] group-hover:text-[var(--accent-color)]">
                            {svc.title}
                          </h3>
                        </div>

                        <div className="h-[56px] overflow-hidden mb-5">
                          <p className="text-xs sm:text-sm leading-relaxed font-light line-clamp-2 text-slate-500">
                            {cleanCopy(svc.short)}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mt-auto min-h-[64px] items-start content-start">
                          {svc.highlights.slice(0, 3).map((h) => (
                            <span
                              key={h}
                              className="text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border border-slate-200/60 text-slate-400 bg-slate-50 opacity-75 group-hover:opacity-100 group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent-color)] group-hover:bg-[var(--accent-bg)] transition-all duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                            >
                              {cleanCopy(h)}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-slate-100 pt-5 mt-6 flex justify-between items-center text-[10px] font-black tracking-widest uppercase text-slate-400 group-hover:text-[#162038] transition-colors duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] relative z-10">
                        <span>Explore Practice</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2"
                          style={{ color: "var(--accent-color)" }}
                        />
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Platform & AI Capabilities (Architectural Hairline Matrix - Clean, Uncluttered, Tactile) */}
      <section
        id="capabilities"
        className="bg-[#E9F0F7] py-16 sm:py-24 border-b border-[#C7DCEB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-[58ch]">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
                Platform &amp; AI Capabilities
              </h2>
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
                Modular software, cloud telemetry, security tooling, and AI systems engineered for enterprise scale.
              </p>
            </div>

            <Link
              href="/business/products"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-[#F7F5F0] text-[#1266BE] font-semibold text-xs uppercase tracking-wider border border-[#C7DCEB] transition-all active:scale-[0.98] whitespace-nowrap inline-flex items-center gap-2 self-start md:self-auto"
            >
              <span>View Product Showcases</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Domain Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {CAPABILITY_GROUPS.map((group) => {
              const isActive = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all active:scale-[0.98] whitespace-nowrap ${
                    isActive
                      ? "bg-[#1266BE] text-white shadow-sm"
                      : "bg-white/80 text-[#162038] hover:bg-white"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* Unified Architectural Hairline Grid */}
          <div className="rounded-[28px] overflow-hidden border border-[#C7DCEB] bg-[#C7DCEB] shadow-[0_18px_40px_-18px_rgba(22,32,56,0.10)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
              {visibleCapabilities.map((item) => {
                const Icon = CAPABILITY_ICONS[item.name] ?? Layers;
                return (
                  <Link
                    key={item.name}
                    href="/business/products"
                    className="group relative bg-[#F4F8FC] hover:bg-white p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300"
                  >
                    {/* Top cobalt accent bar revealed on hover */}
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
                      <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#3D6C8B] font-semibold">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-[#162038] group-hover:text-[#1266BE] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525B68] leading-relaxed">
                        {CAPABILITY_SHORT_DESC[item.name] ?? cleanCopy(item.desc)}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Engagement Models (Reversed Visual Split, Taglines Removed as Requested) */}
      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[28px] overflow-hidden shadow-[0_24px_54px_-16px_rgba(22,32,56,0.16)] aspect-[16/10] bg-[#EAE7DF]">
              <img
                src={activeTalentVisual.image}
                alt={activeTalentVisual.alt}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
                Engagement Models
              </h2>
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed max-w-[54ch]">
                Flexible technology staffing structured around delivery pace, governance, and permanent team growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {KGS_TALENT_MODELS.map((model, idx) => {
                const isSelected = idx === activeTalentIdx;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setActiveTalentIdx(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all active:scale-[0.98] whitespace-nowrap ${
                      isSelected
                        ? "bg-[#1266BE] text-white shadow-sm"
                        : "bg-white text-[#162038] hover:bg-[#EAE7DF]"
                    }`}
                  >
                    {model.title}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4 pt-1">
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed max-w-[54ch]">
                {cleanCopy(activeTalent.description)}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-5 pt-1">
                {activeTalent.benefits.map((b) => (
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
                href="/student/talent"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider transition-all active:scale-[0.98] shadow-sm whitespace-nowrap"
              >
                <span>Explore Talent &amp; Internships</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Light-Theme Practice Blueprint Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#162038]/55 backdrop-blur-sm p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-[28px] bg-white overflow-hidden shadow-2xl border border-[#DCD7CD]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#F7F5F0] border-b border-[#DCD7CD] flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {KGS_OFFICIAL_SERVICES.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                      svc.id === selectedService.id
                        ? "bg-[#1266BE] text-white"
                        : "text-[#525B68] hover:bg-white hover:text-[#162038]"
                    }`}
                  >
                    {svc.title}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service preview"
                className="p-2 rounded-full hover:bg-white text-[#162038] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 p-6 bg-[#F7F5F0]/55 flex flex-col justify-center gap-3">
                <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#EAE7DF]">
                  <img
                    src={(SERVICE_META[selectedService.id] ?? SERVICE_META.cloud).image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-[#525B68] px-1">
                  {(SERVICE_META[selectedService.id] ?? SERVICE_META.cloud).caption}
                </p>
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-[#162038]">
                    {selectedService.title}
                  </h3>
                  <p className="text-sm font-medium text-[#1266BE]">
                    {cleanCopy(selectedService.short)}
                  </p>
                  <p className="text-sm text-[#525B68] leading-relaxed">
                    {cleanCopy(selectedService.details)}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    {selectedService.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#E9F0F7] text-[#162038]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E8A18]" />
                        {cleanCopy(h)}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EAE7DF] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="text-xs font-semibold text-[#525B68] hover:text-[#162038]"
                  >
                    Close
                  </button>
                  <Link
                    href="/business/contact"
                    className="px-5 py-2.5 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider whitespace-nowrap inline-flex items-center gap-2 transition-all active:scale-[0.98]"
                  >
                    <span>Discuss Requirements</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
