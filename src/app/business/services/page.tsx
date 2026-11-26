"use client";

import React from "react";
import Link from "next/link";
import {
  KGS_OFFICIAL_SERVICES,
  KGS_OFFICIAL_PRODUCTS,
  KGS_PRODUCTS,
  KGS_TALENT_MODELS,
} from "@/lib/kgsData";
import {
  Users,
  ShieldCheck,
  Server,
  Cloud,
  Brain,
  Code2,
  Briefcase,
  Activity,
  ArrowRight,
  CheckCircle2,
  Layers,
} from "lucide-react";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  cloud: Cloud,
  security: ShieldCheck,
  "data-ai": Brain,
  managed: Activity,
  consulting: Briefcase,
  "product-engineering": Code2,
};

export default function BusinessServicesPage() {
  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
            TECHNOLOGY SERVICES &amp; PRODUCTS
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Cloud, Security, Data &amp; Product Engineering
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We help businesses develop software products, manage multi-cloud infrastructure, strengthen cybersecurity and apply Agentic AI and AIOps workflows.
          </p>
        </div>

        <Link
          href="/business/contact"
          className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs uppercase tracking-wider shadow-lg transition-all self-start sm:self-auto shrink-0 flex items-center gap-2"
        >
          <span>Discuss Requirements</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 1. Official Technology Services */}
      <section id="services" className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            CORE SERVICES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Our Technology Services
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Support for the infrastructure, security, data and software systems your business relies on.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {KGS_OFFICIAL_SERVICES.map((svc) => {
            const Icon = SERVICE_ICONS[svc.id] ?? Server;
            return (
              <div
                key={svc.id}
                className="p-6 rounded-2xl bg-slate-900/90 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{svc.title}</h3>
                  <p className="text-xs text-sky-300 font-medium mt-1">{svc.short}</p>
                  <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                    {svc.details}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {svc.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Official Products Lineup */}
      <section id="products" className="space-y-6 pt-8 border-t border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#72C02C] font-bold">
            PLATFORM &amp; AI CAPABILITIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Software, Cloud, Security &amp; AI Products
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Focused tools and platforms supporting customer interaction, multi-cloud visibility, security posture and IT operations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {KGS_OFFICIAL_PRODUCTS.map((item) => (
            <div
              key={item.name}
              className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-2.5"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20 inline-block">
                {item.category}
              </span>
              <h3 className="text-base font-bold text-white">{item.name}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Active Brochure Product Showcases */}
      <section className="space-y-6 pt-8 border-t border-white/10">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-sky-400" />
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Featured Platform Showcases (Brochure Systems)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {KGS_PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-white/10 hover:border-sky-500/40 transition-all shadow-xl space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20 font-semibold">
                    {prod.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{prod.name}</h3>
                <p className="text-xs font-medium text-slate-400">{prod.tagline}</p>
                <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                  {prod.description}
                </p>

                <div className="mt-4 space-y-2">
                  {prod.features.slice(0, 4).map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C] flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400">
                  Built for: {prod.builtFor.join(" · ")}
                </span>
                <Link
                  href="/business/contact"
                  className="px-4 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <span>Request Walkthrough</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Staffing Engagement Models */}
      <section className="space-y-6 pt-8 border-t border-white/10">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#72C02C]" />
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Talent-as-a-Service Engagement Models
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {KGS_TALENT_MODELS.map((model) => (
            <div
              key={model.id}
              className="p-6 rounded-2xl bg-slate-900 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-white">{model.title}</h3>
                <p className="text-xs font-semibold text-sky-400 mt-1">{model.tagline}</p>
                <p className="text-xs text-slate-300 mt-3 leading-relaxed">{model.description}</p>

                <div className="mt-4 space-y-1.5">
                  {model.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#72C02C] flex-shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  href="/business/talent"
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sky-300 font-semibold text-xs flex items-center justify-center gap-1 transition-colors border border-white/10"
                >
                  <span>Explore Talent &amp; Internships</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
