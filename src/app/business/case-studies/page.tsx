"use client";

/**
 * @file Business Portal Case Studies (/business/case-studies)
 * @module src/app/business/case-studies/page
 * @description Delivery outcomes and enterprise transformation case studies.
 */

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function BusinessCaseStudiesPage() {
  const showcases = [
    {
      id: "wms-application",
      industry: "Warehouse & Supply Chain",
      context: "Brochure Product Showcase",
      headline: "WMS Application: Every Item Tracked, Every Move Connected",
      challenge:
        "Warehouse operations lose visibility when inventory tracking, inbound receiving and dispatch scheduling are spread across disconnected spreadsheets.",
      solution:
        "KGS WMS Application brings inventory visibility, workflow control and smarter dispatch into one structured system from receiving through dispatch.",
      pillars: [
        { label: "Visibility", value: "Inventory", sub: "Clear stock state across bays" },
        { label: "Tracking", value: "Connected", sub: "Every item movement recorded" },
        { label: "Execution", value: "Workflow", sub: "Guided putaway and picking" },
        { label: "Outbound", value: "Dispatch", sub: "Organized carrier staging" },
      ],
      highlight:
        "Every Item Tracked, Every Move Connected, built around inventory visibility, workflow control and smarter dispatch.",
      practice: "KGS Product Development & Engineering",
    },
    {
      id: "kaizen-defense",
      industry: "Cybersecurity & Cloud Security",
      context: "Brochure Product Showcase",
      headline: "Kaizen Defense: See Threats Earlier, Secure Smarter",
      challenge:
        "Security teams managing multiple cloud accounts face fragmented alerts, delayed triage and unclear visibility across security posture.",
      solution:
        "Kaizen Defense brings cloud security signals together so security teams see threats earlier, monitor vulnerabilities and prioritize corrective action.",
      pillars: [
        { label: "Coverage", value: "Unified", sub: "Centralized security signals" },
        { label: "Detection", value: "Proactive", sub: "Identify threats earlier" },
        { label: "Governance", value: "Posture", sub: "Ongoing risk review support" },
        { label: "Standards", value: "Aligned", sub: "SOC 2 · ISO 27001 · GDPR" },
      ],
      highlight:
        "Unified cloud security and threat visibility, helping teams see threats earlier and secure smarter.",
      practice: "KGS Security & Compliance",
    },
    {
      id: "cloud-posture",
      industry: "Cloud & Infrastructure",
      context: "Brochure & Official Cloud Practice",
      headline: "Cloud Posture Management & Assessment Across Multi-Cloud Estates",
      challenge:
        "Teams planning migrations or running hybrid workloads across AWS, Azure and Google Cloud need an objective picture of readiness, risks and cost drivers.",
      solution:
        "KGS delivers Multi-Cloud Strategy & Adoption alongside Smart Cloud Assessment, Cloud Readiness Evaluation and Compliance & Security Readiness checks.",
      pillars: [
        { label: "Providers", value: "AWS · Azure · GCP", sub: "Multi-cloud architecture" },
        { label: "Assessment", value: "Readiness", sub: "Structured workload evaluation" },
        { label: "Security", value: "Compliance", sub: "Prioritized gap remediation" },
        { label: "Operations", value: "Cost View", sub: "Balanced resource utilization" },
      ],
      highlight:
        "Plan cloud architecture, migrate applications and review infrastructure readiness across AWS, Microsoft Azure and Google Cloud.",
      practice: "KGS Cloud & Infrastructure",
    },
    {
      id: "ai-gateway",
      industry: "Data Engineering, Agentic AI & AIOps",
      context: "Brochure & Official AI Practice",
      headline: "AI Gateway: Unified Model Access, Routing & Guardrails",
      challenge:
        "Organizations integrating generative models across internal teams risk fragmented credentials, uncontrolled spend and inconsistent security policies.",
      solution:
        "KGS AI Gateway provides one gateway for AI with unified model access, smart request routing, security guardrails and clear usage and cost visibility.",
      pillars: [
        { label: "Integration", value: "One Gateway", sub: "Centralized model interface" },
        { label: "Routing", value: "Smart Flow", sub: "Context-aware model selection" },
        { label: "Safety", value: "Guardrails", sub: "Access & policy enforcement" },
        { label: "Operations", value: "AI & AIOps", sub: "Usage and cost visibility" },
      ],
      highlight:
        "One Gateway for AI, combining unified model access, smart request routing, guardrails and usage visibility alongside Agentic AI and AIOps.",
      practice: "KGS Data & AI Solutions",
    },
  ];

  return (
    <div className="space-y-0">
      {/* Header (Warm Cream) */}
      <section className="bg-[#F7F5F0] py-12 sm:py-16 border-b border-[#DCD7CD]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#3D6C8B] font-bold px-3.5 py-1 rounded-full bg-[#E9F0F7] border border-[#C7DCEB] inline-block">
            SOLUTION SHOWCASES &amp; CAPABILITY BRIEFS
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#162038] tracking-tight">
            Platforms &amp; Solution Blueprints
          </h1>
          <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
            An overview of flagship Kaizentrix product capabilities and reference architectures across warehouse systems, cloud security, multi-cloud posture and AI workflows.
          </p>
        </div>
      </section>

      {/* Dossiers (Warm Ivory backdrop with crisp White Cards + Soft Ice-Blue inner blocks) */}
      <section className="bg-[#F2EFE8] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {showcases.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-10 rounded-3xl bg-white border border-[#DCD7CD] shadow-sm space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE7DF]">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#E9F0F7] text-[#1266BE] font-bold text-xs">
                    {item.industry}
                  </span>
                  <span className="text-xs text-[#525B68] font-medium">&bull; {item.context}</span>
                </div>
                <span className="text-xs font-bold text-[#4E8A18] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Capability Overview
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#162038] tracking-tight leading-snug">
                {item.headline}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-[#F7F5F0] border border-[#EAE7DF] space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#3D6C8B] font-bold block">
                    Operational Need
                  </span>
                  <p className="text-xs sm:text-sm text-[#162038]/85 leading-relaxed">
                    {item.challenge}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#E9F0F7] border border-[#C7DCEB] space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#1266BE] font-bold block">
                    KGS Architecture Approach
                  </span>
                  <p className="text-xs sm:text-sm text-[#162038] leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {item.pillars.map((res, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#DCD7CD] text-center">
                    <span className="text-lg sm:text-xl font-bold text-[#162038] font-mono block">
                      {res.value}
                    </span>
                    <span className="text-[11px] font-bold text-[#1266BE] block mt-0.5">
                      {res.label}
                    </span>
                    <span className="text-[10px] text-[#525B68] block mt-0.5">
                      {res.sub}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#E9F0F7]/70 border border-[#C7DCEB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#162038] font-medium">
                  {item.highlight}
                </p>
                <span className="text-xs font-bold text-[#3D6C8B] whitespace-nowrap self-end sm:self-auto">
                  {item.practice}
                </span>
              </div>
            </div>
          ))}

          {/* Bottom CTA */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#1E2A58] to-[#1266BE] text-center space-y-4 shadow-md">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Discuss a solution for your environment
            </h3>
            <p className="text-sm text-[#C7DCEB] max-w-xl mx-auto">
              Talk to the Kaizentrix team about product development, multi-cloud posture, security assessments or AI Gateway workflows.
            </p>
            <div className="pt-2">
              <Link
                href="/business/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#F7F5F0] hover:bg-white text-[#162038] font-semibold text-sm shadow-sm transition-all"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
