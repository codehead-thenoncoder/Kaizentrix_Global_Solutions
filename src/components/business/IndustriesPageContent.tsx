"use client";

/**
 * @file Business Portal Industries Content
 * @module src/components/business/IndustriesPageContent
 * @description Client logo marquee, industry vertical cards, and domain delivery metrics.
 */

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { KGS_VERIFIED_CLIENTS } from "@/lib/kgsData";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Cpu,
  Flame,
  Landmark,
  RadioTower,
} from "lucide-react";

const CLIENT_LOGO_MAP: Record<string, string> = {
  "Standard Bank": "/images/clients/standard-bank.svg",
  MTN: "/images/clients/mtn.svg",
  STANLIB: "/images/clients/stanlib.svg",
  "Nedbank Group": "/images/clients/nedbank-group.svg",
  W1TTY: "/images/clients/w1tty.svg",
  "American Hospital Clinics": "/images/clients/american-hospital-clinics.svg",
  "Media City Qatar": "/images/clients/media-city-qatar.svg",
  "Mind Stream": "/images/clients/mind-stream.svg",
  "Old Mutual": "/images/clients/old-mutual.svg",
  MOSIP: "/images/clients/mosip-official.png",
  Syngene: "/images/clients/syngene.svg",
  Ooredoo: "/images/clients/ooredoo.svg",
  AirtelTigo: "/images/clients/airteltigo.svg",
  Liberty: "/images/clients/liberty.svg",
  "Salam Technology": "/images/clients/salam-technology.svg",
  "Sequence Cyber": "/images/clients/sequence-cyber.svg",
};

interface SectorChapter {
  id: string;
  num: string;
  name: string;
  shortLabel: string;
  clients: string;
  capabilities: string[];
  description: string;
  image: string;
  imageAlt: string;
  accent: string;
  icon: "landmark" | "radio" | "boxes" | "building" | "flame" | "cpu";
}

const SECTOR_CHAPTERS: SectorChapter[] = [
  {
    id: "sector-bfsi",
    num: "01",
    name: "Banking, FinServ & Insurance",
    shortLabel: "BFSI",
    clients: "Standard Bank, Nedbank Group, W1TTY, Old Mutual, Liberty, STANLIB",
    capabilities: ["Software Engineering", "Cloud Posture", "Kaizen Defense"],
    description:
      "Resilient digital banking channels, regulated cloud governance, and zero-trust security posture aligned with financial institutions.",
    image: "/images/industries/bfsi-finance.jpg",
    imageAlt: "Sunlit fintech workspace displaying digital banking settlement curves and security geometry",
    accent: "#1266BE",
    icon: "landmark",
  },
  {
    id: "sector-telecom",
    num: "02",
    name: "Telecommunications & Media",
    shortLabel: "Telecom",
    clients: "MTN, AirtelTigo, Ooredoo, Media City Qatar, Salam Technology",
    capabilities: ["Data Engineering", "AI/ML Workflows", "Multi-Cloud Ops"],
    description:
      "High-throughput service portals, automated telemetry pipelines, and multi-cloud infrastructure operations for carrier and media networks.",
    image: "/images/industries/telecom-network.jpg",
    imageAlt: "Modern carrier telecommunications core network room with fiber-optic cable bundles",
    accent: "#0891B2",
    icon: "radio",
  },
  {
    id: "sector-logistics",
    num: "03",
    name: "Retail, Distribution & Logistics",
    shortLabel: "Logistics",
    clients: "Supply Chain, Warehouse & Multi-Location Distribution Teams",
    capabilities: ["WMS Application", "Inventory Visibility", "Workflow Control"],
    description:
      "Connected warehouse automation tracking every item and dispatch handoff across receiving, storage, picking, and fulfillment.",
    image: "/images/industries/retail-logistics.jpg",
    imageAlt: "Automated smart warehouse fulfillment center with sorting conveyors and workstations",
    accent: "#4E8A18",
    icon: "boxes",
  },
  {
    id: "sector-public",
    num: "04",
    name: "Government & Public Services",
    shortLabel: "Public Sector",
    clients: "MOSIP, Sequence Cyber",
    capabilities: ["Compliance Readiness", "Security Posture", "IT Consulting"],
    description:
      "Public-scale identity advisory, security assessment, and modular architecture designed around auditability and access controls.",
    image: "/images/industries/public-services.jpg",
    imageAlt: "Bright architectural atrium colonnade supporting civic and public digital institutions",
    accent: "#1E2A58",
    icon: "building",
  },
  {
    id: "sector-healthcare",
    num: "05",
    name: "Healthcare, Mining & Energy",
    shortLabel: "Healthcare & Energy",
    clients: "Syngene, American Hospital Clinics, Mind Stream",
    capabilities: ["AI Gateway", "Data Warehousing", "Product Engineering"],
    description:
      "Guided AI workflows through AI Gateway paired with structured data warehouses, operational dashboards, and clinical platform support.",
    image: "/images/industries/healthcare-energy.jpg",
    imageAlt: "Clinical diagnostic laboratory and energy research workflow facility",
    accent: "#0F766E",
    icon: "flame",
  },
  {
    id: "sector-power",
    num: "06",
    name: "Power Infra & Data Centers",
    shortLabel: "Power & DC",
    clients: "GTV Power Pvt. Ltd. (Group Partner, India)",
    capabilities: ["Power Infrastructure", "Data Center Setup", "IT Infrastructure"],
    description:
      "Through group partner GTV Power Pvt. Ltd., physical power reliability and data center setups scale alongside enterprise IT services.",
    image: "/images/services/hero-engineering.jpg",
    imageAlt: "High-availability hardware compute monoliths and data center interconnects",
    accent: "#1266BE",
    icon: "cpu",
  },
];

const CLIENT_FILTERS = [
  { id: "all", label: "All Partners", match: null },
  {
    id: "bfsi",
    label: "BFSI & Fintech",
    match: ["BFSI", "Banking", "Asset Management", "Fintech", "Insurance", "Financial Services"],
  },
  {
    id: "telecom",
    label: "Telecom & Media",
    match: ["Telecom", "Media & Broadcast"],
  },
  {
    id: "tech",
    label: "Healthcare, Identity & Tech",
    match: ["Healthcare", "Identity Infrastructure", "Biopharma", "Technology", "Digital Transformation", "Cybersecurity"],
  },
] as const;

function SectorIcon({ kind, className }: { kind: SectorChapter["icon"]; className?: string }) {
  if (kind === "landmark") return <Landmark className={className} strokeWidth={1.6} />;
  if (kind === "radio") return <RadioTower className={className} strokeWidth={1.6} />;
  if (kind === "boxes") return <Boxes className={className} strokeWidth={1.6} />;
  if (kind === "building") return <Building2 className={className} strokeWidth={1.6} />;
  if (kind === "flame") return <Flame className={className} strokeWidth={1.6} />;
  return <Cpu className={className} strokeWidth={1.6} />;
}

export default function IndustriesPageContent() {
  const [activeSectorIdx, setActiveSectorIdx] = useState(0);
  const [clientFilter, setClientFilter] = useState<(typeof CLIENT_FILTERS)[number]["id"]>("all");

  const pageRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  const activeSector = SECTOR_CHAPTERS[activeSectorIdx] ?? SECTOR_CHAPTERS[0];

  const activeFilterObj =
    CLIENT_FILTERS.find((f) => f.id === clientFilter) ?? CLIENT_FILTERS[0];
  const filteredClients = activeFilterObj.match
    ? KGS_VERIFIED_CLIENTS.filter((c) =>
        (activeFilterObj.match as readonly string[]).includes(c.industry)
      )
    : KGS_VERIFIED_CLIENTS;

  // Scroll-sync active sector based on whichever chapter crosses the middle band of viewport
  useEffect(() => {
    const els = chapterRefs.current.filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-sector-idx");
            if (idxAttr !== null) {
              setActiveSectorIdx(Number(idxAttr));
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

  // Subtle GPU transform entrance animations (zero opacity-0 lock traps)
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const targets = root.querySelectorAll<HTMLElement>(".scroll-rise");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target,
              { y: 24, scale: 0.985 },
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

  const jumpToSector = (idx: number, id: string) => {
    setActiveSectorIdx(idx);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div ref={pageRef} className="bg-[#F7F5F0] text-[#162038]">
      <style>{`
        @keyframes kgsSectorMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .kgs-marquee-track {
          display: flex;
          width: max-content;
          animation: kgsSectorMarquee 34s linear infinite;
        }
        .kgs-marquee-wrap:hover .kgs-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .kgs-marquee-track {
            animation: none;
          }
        }
      `}</style>

      {/* Section 0: Editorial Asymmetric Hero with Quick-Jump Sector Controls */}
      <section className="relative bg-[#F7F5F0] pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-[#DCD7CD] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-[360px] w-[480px] rounded-full blur-3xl opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(18,102,190,0.16) 0%, rgba(18,102,190,0.03) 65%, transparent 80%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block text-xs font-mono uppercase tracking-[0.18em] text-[#1266BE] font-bold">
              INDUSTRIES
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#162038] tracking-tight leading-[1.06]">
              Technology Across 7 Core Industries
            </h1>
            <p className="text-base sm:text-lg text-[#525B68] leading-relaxed max-w-[54ch]">
              Delivering resilient software, multi-cloud infrastructure, cybersecurity, and AI systems from banking to energy and public services.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                href="/business/contact"
                className="px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider shadow-[0_12px_28px_-8px_rgba(18,102,190,0.45)] hover:shadow-[0_18px_36px_-8px_rgba(18,102,190,0.60)] transition-all active:scale-[0.98] whitespace-nowrap inline-flex items-center gap-2"
              >
                <span>Discuss Your Sector</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/business/case-studies"
                className="text-xs font-bold uppercase tracking-wider text-[#162038] hover:text-[#1266BE] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
              >
                <span>Explore Solution Showcases</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Interactive Sector Quick-Jump Pills with Hover Underglow */}
          <div className="border-t border-[#DCD7CD] pt-6 flex flex-wrap items-center gap-2.5">
            {SECTOR_CHAPTERS.map((sector, idx) => {
              const isActive = idx === activeSectorIdx;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => jumpToSector(idx, sector.id)}
                  onMouseEnter={() => setActiveSectorIdx(idx)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 active:scale-[0.98] whitespace-nowrap ${
                    isActive
                      ? "bg-[#1266BE] text-white shadow-[0_10px_24px_-6px_rgba(18,102,190,0.50)]"
                      : "bg-white text-[#162038] hover:text-[#1266BE] hover:shadow-[0_10px_24px_-8px_rgba(18,102,190,0.28)]"
                  }`}
                >
                  {sector.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 1: Scroll-Based Industry Verticals (Sticky Visual Stage + Open Scroll Chapters) */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#DCD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2 max-w-[60ch]">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
              Industry Verticals &amp; Solution Focus
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
              Scroll through each practice chapter below or hover a sector to shift the visual focus and engineering stack.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Sticky Scroll Stage with Reactive Accent Underglow */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 hidden lg:block">
              <div className="relative isolate">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -bottom-6 top-10 rounded-[36px] blur-2xl opacity-75 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-0"
                  style={{
                    background: `radial-gradient(ellipse at 50% 85%, ${activeSector.accent}52 0%, ${activeSector.accent}1E 55%, transparent 80%)`,
                  }}
                />

                <div className="relative z-10 space-y-5 transition-all duration-500">
                  <div className="rounded-[28px] overflow-hidden aspect-[16/10] bg-[#EAE7DF] shadow-[0_24px_54px_-16px_rgba(22,32,56,0.18)]">
                    <img
                      src={activeSector.image}
                      alt={activeSector.imageAlt}
                      className="w-full h-full object-cover transition-opacity duration-500"
                    />
                  </div>

                  <div className="px-1 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="text-xs font-mono font-bold uppercase tracking-widest transition-colors duration-300"
                        style={{ color: activeSector.accent }}
                      >
                        {activeSector.num} · {activeSector.shortLabel}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {SECTOR_CHAPTERS.map((s, idx) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => jumpToSector(idx, s.id)}
                            aria-label={`Jump to ${s.name}`}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === activeSectorIdx
                                ? "w-6 bg-[#1266BE]"
                                : "w-1.5 bg-[#DCD7CD] hover:bg-[#1266BE]/50"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-[#162038]">
                      {activeSector.name}
                    </h3>
                    <p className="text-sm text-[#525B68] leading-relaxed">
                      {activeSector.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {activeSector.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E9F0F7] text-[#162038]"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Scroll Chapters (Unboxed Open Flow with Hover/Active Underglow) */}
            <div className="lg:col-span-7 divide-y divide-[#DCD7CD]">
              {SECTOR_CHAPTERS.map((sector, idx) => {
                const isActive = idx === activeSectorIdx;

                return (
                  <article
                    key={sector.id}
                    id={sector.id}
                    data-sector-idx={idx}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveSectorIdx(idx)}
                    className="scroll-rise relative py-9 sm:py-11 group isolate transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    {/* Hover & Active Ambient Underglow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-x-4 bottom-1 top-8 rounded-3xl blur-2xl transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -z-10 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                      style={{
                        background: `radial-gradient(ellipse at 45% 85%, ${sector.accent}24 0%, transparent 72%)`,
                      }}
                    />

                    <div
                      className={`space-y-4 px-2 sm:px-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? "lg:translate-x-2" : "lg:group-hover:translate-x-1.5"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                              isActive
                                ? "bg-[#1266BE] text-white shadow-[0_10px_24px_-6px_rgba(18,102,190,0.45)]"
                                : "bg-[#F7F5F0] text-[#162038] group-hover:bg-[#E9F0F7] group-hover:text-[#1266BE]"
                            }`}
                          >
                            <SectorIcon kind={sector.icon} className="w-5 h-5" />
                          </div>

                          <div>
                            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#3D6C8B]">
                              {sector.num} · {sector.shortLabel}
                            </span>
                            <h3
                              className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                                isActive
                                  ? "text-[#1266BE]"
                                  : "text-[#162038] group-hover:text-[#1266BE]"
                              }`}
                            >
                              {sector.name}
                            </h3>
                          </div>
                        </div>

                        <Link
                          href="/business/contact"
                          aria-label={`Discuss ${sector.name}`}
                          className="p-2.5 rounded-full text-[#1266BE] bg-[#F7F5F0] group-hover:bg-[#1266BE] group-hover:text-white transition-all duration-300 shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>

                      {/* Mobile visual fallback inside chapter */}
                      <div className="lg:hidden rounded-2xl overflow-hidden aspect-[16/9] bg-[#EAE7DF]">
                        <img
                          src={sector.image}
                          alt={sector.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
                        {sector.description}
                      </p>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 text-xs">
                        <p className="text-[#162038] font-medium">
                          <span className="text-[#6D7580] font-normal mr-1.5">Organizations:</span>
                          {sector.clients}
                        </p>
                        <Link
                          href="/business/contact"
                          className="font-bold text-[#1266BE] hover:text-[#0E54A0] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <span>Discuss Scope</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Organizations & Ecosystem Partners (Kinetic Marquee + Open Filterable Index - No 16 Boxes) */}
      <section className="bg-[#E9F0F7] py-16 sm:py-24 border-b border-[#C7DCEB] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-[58ch]">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
                Organizations &amp; Ecosystem Partners
              </h2>
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
                Enterprises, banks, telecom carriers, and public institutions highlighted across Kaizentrix engagements.
              </p>
            </div>

            <Link
              href="/business/services"
              className="text-xs font-bold uppercase tracking-wider text-[#1266BE] hover:text-[#0E54A0] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>Explore Services &amp; Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Interactive Sector Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CLIENT_FILTERS.map((f) => {
              const isSelected = clientFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setClientFilter(f.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all active:scale-[0.98] whitespace-nowrap ${
                    isSelected
                      ? "bg-[#1266BE] text-white shadow-[0_10px_24px_-6px_rgba(18,102,190,0.45)]"
                      : "bg-white/80 text-[#162038] hover:bg-white"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Single Smooth Kinetic Partner Logo Marquee (Paused on Hover) */}
          <div className="kgs-marquee-wrap overflow-hidden border-y border-[#BFD4E6] py-6 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="kgs-marquee-track gap-12 items-center">
              {[...KGS_VERIFIED_CLIENTS, ...KGS_VERIFIED_CLIENTS].map((client, idx) => {
                const logoSrc = CLIENT_LOGO_MAP[client.name];
                if (!logoSrc) return null;
                return (
                  <div
                    key={`${client.name}-${idx}`}
                    className="flex items-center justify-center px-3 opacity-90 hover:opacity-100 transition-transform duration-300 hover:scale-105 shrink-0"
                  >
                    <img
                      src={logoSrc}
                      alt={client.name}
                      className="h-9 sm:h-10 w-auto max-w-[150px] object-contain"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Unboxed Open Filterable Logo Wall */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-8 items-center">
            {filteredClients.map((client) => {
              const logoSrc = CLIENT_LOGO_MAP[client.name];
              if (!logoSrc) return null;
              return (
                <div
                  key={client.name}
                  className="group relative flex items-center justify-center h-20 px-4 py-2 isolate transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 bottom-0 top-3 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 80%, rgba(18,102,190,0.20) 0%, transparent 75%)",
                    }}
                  />
                  <img
                    src={logoSrc}
                    alt={client.name}
                    className="max-h-11 sm:max-h-12 w-auto max-w-[175px] object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Group Ecosystem Split with Subtle Cobalt Underglow (No Dark Slab Box) */}
      <section className="bg-[#F7F5F0] py-16 sm:py-24">
        <div className="scroll-rise max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative group isolate">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-2 -bottom-5 top-8 rounded-[32px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 85%, rgba(18,102,190,0.42) 0%, transparent 75%)",
              }}
            />
            <div className="relative z-10 rounded-[28px] overflow-hidden aspect-[16/10] bg-[#EAE7DF] shadow-[0_24px_54px_-16px_rgba(22,32,56,0.18)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
              <img
                src="/images/industries/power-ecosystem.jpg"
                alt="Utility-scale solar and power generation infrastructure grid"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#162038] tracking-tight">
              Power Infrastructure &amp; Data Center Setup Across India
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed max-w-[54ch]">
              Alongside software, cloud, and AI systems, group partner{" "}
              <strong className="text-[#162038]">GTV Power Pvt. Ltd.</strong> extends capabilities into power infrastructure and data center setup across India.
            </p>
            <div className="pt-2">
              <Link
                href="/business/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider shadow-[0_12px_28px_-8px_rgba(18,102,190,0.45)] hover:shadow-[0_18px_36px_-8px_rgba(18,102,190,0.65)] transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <span>Discuss Infrastructure</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
