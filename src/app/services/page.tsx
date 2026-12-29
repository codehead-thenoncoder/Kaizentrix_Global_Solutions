"use client";

/**
 * @file Corporate Services & Products Catalog (/services)
 * @module src/app/services/page
 * @description Overview of software development, cloud, AI, and proprietary KGS products.
 */

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InteractiveCard3D } from "@/components/interactive/InteractiveCard3D";
import { KGS_PRODUCTS } from "@/lib/kgsData";
import {
  Code2,
  Brain,
  Database,
  Cloud,
  Shield,
  Network,
  Users,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function ServicesPage() {
  const [selectedProduct, setSelectedProduct] = useState<string>("wms");

  const coreCompetencies = [
    {
      icon: Code2,
      title: "Software & Product Development",
      description: "End-to-end custom application development, cloud-native microservices, mobile platforms, and high-performance frontend engineering.",
      skills: ["Next.js / React", "Python & FastAPI", "Java Spring Boot", "PostgreSQL / Redis", "GraphQL & REST"],
      color: "blue",
    },
    {
      icon: Brain,
      title: "Artificial Intelligence & ML",
      description: "Custom transformer fine-tuning, retrieval-augmented generation (RAG), autonomous agent systems, predictive intelligence, and computer vision pipelines.",
      skills: ["Generative AI & LLMs", "PyTorch / TensorFlow", "Vector Databases", "Prompt Engineering", "MLOps Pipelines"],
      color: "green",
    },
    {
      icon: Database,
      title: "Data Engineering & Analytics",
      description: "Scalable data warehouse architectures, real-time streaming ETL, lakehouse migrations, and executive business intelligence dashboards.",
      skills: ["Apache Spark / Kafka", "Snowflake & BigQuery", "dbt Pipelines", "Data Governance", "PowerBI / Superset"],
      color: "cyan",
    },
  ];

  const otherCompetencies = [
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      desc: "Multi-cloud architecture (AWS, Azure, GCP), Kubernetes orchestration, infrastructure as code (Terraform), and zero-downtime CI/CD pipelines.",
    },
    {
      icon: Shield,
      title: "Cybersecurity & Posture",
      desc: "Cloud security posture management (CSPM), identity governance, penetration audits, and SOC2/ISO 27001 compliance readiness.",
    },
    {
      icon: Network,
      title: "IT Infrastructure Management",
      desc: "Datacenter setup, network topology optimization, power infrastructure collaboration via GTV Power Pvt. Ltd., and 24/7 NOC monitoring.",
    },
    {
      icon: Briefcase,
      title: "IT Consulting Services",
      desc: "Enterprise digital transformation roadmaps, legacy refactoring strategies, technology debt evaluation, and executive CTO advisory.",
    },
    {
      icon: Users,
      title: "Talent Acquisition & Placement",
      desc: "On-demand technical talent across contract employment, contract-to-hire, and permanent staffing with rigorous pre-vetting.",
    },
    {
      icon: GraduationCap,
      title: "Corporate L&D Programs",
      desc: "Custom corporate workforce upskilling cohorts, internship pipelines, and intensive skill acceleration programs for tech teams.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header Banner */}
        <section className="relative py-16 border-b border-slate-800/60 overflow-hidden">
          <div className="absolute top-0 right-10 w-96 h-96 bg-kgs-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-cyan font-bold">
                ENTERPRISE CAPABILITIES
              </span>
              <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight mt-2">
                Digital & Technology Solutions
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                Combining battle-tested proprietary products with custom engineering, AI architectures, and verified talent pipelines.
              </p>
            </div>
          </div>
        </section>

        {/* Core Competencies (3D Cards) */}
        <section className="py-20 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Core Engineering Competencies
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Our primary technical pillars powering modern high-throughput enterprise platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {coreCompetencies.map((comp, idx) => {
                const Icon = comp.icon;
                return (
                  <InteractiveCard3D
                    key={idx}
                    glowColor={comp.color as any}
                    className="p-8 flex flex-col justify-between h-full bg-slate-900/90 border-slate-800"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-kgs-cyan mb-5">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{comp.title}</h3>
                      <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
                        {comp.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-800/80">
                      <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                        STACK & ARCHITECTURE:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {comp.skills.map((s, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[11px] bg-slate-800/80 text-slate-300 border border-slate-700/60"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </InteractiveCard3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* Detailed Proprietary Products Breakdown */}
        <section className="py-20 bg-slate-900/30 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-green font-bold">
                PROPRIETARY SOFTWARE SUITE
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">
                Ready-to-Deploy Enterprise Products
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Production-grade platforms engineered and supported by Kaizentrix Global Solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Product Navigation Sidebar */}
              <div className="lg:col-span-4 space-y-2">
                {KGS_PRODUCTS.map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => setSelectedProduct(prod.id)}
                    className={`w-full text-left p-4 rounded-xl transition-all border ${
                      selectedProduct === prod.id
                        ? "bg-slate-900 border-kgs-cyan text-white shadow-md shadow-kgs-cyan/10"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">{prod.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {prod.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{prod.tagline}</p>
                  </button>
                ))}
              </div>

              {/* Product Deep-Dive Panel */}
              <div className="lg:col-span-8">
                {(() => {
                  const p = KGS_PRODUCTS.find((item) => item.id === selectedProduct) || KGS_PRODUCTS[0];
                  return (
                    <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-kgs-blue-500/10 text-kgs-cyan border border-kgs-blue-500/20">
                            {p.badge}
                          </span>
                          <h3 className="text-2xl font-bold font-display text-white mt-2">{p.name}</h3>
                          <p className="text-xs sm:text-sm text-slate-400 font-mono mt-0.5">{p.tagline}</p>
                        </div>
                        <Link
                          href="/business/contact"
                          className="px-4 py-2 rounded-xl bg-kgs-blue-600 hover:bg-kgs-blue-500 text-white text-xs font-bold transition-all shadow-md"
                        >
                          Request Product Demo & RFP
                        </Link>
                      </div>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {p.description}
                      </p>

                      <div className="space-y-2.5 pt-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                          Key Capabilities & Engineering Specifications:
                        </h4>
                        {p.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-kgs-green flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-slate-800 flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-mono">TARGET AUDIENCE:</span>
                        {p.builtFor.map((user, idx) => (
                          <span key={idx} className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300">
                            {user}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </section>

        {/* Other Extended Competencies */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Comprehensive Technology Services
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Delivering holistic enterprise support across infrastructure, talent, and compliance.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCompetencies.map((c, i) => {
                const Icon = c.icon;
                return (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-kgs-blue-400 mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">{c.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{c.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/business"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 text-white font-bold text-sm shadow-lg hover:scale-102 transition-all"
              >
                <span>Enter Business Portal to Build an RFP</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
