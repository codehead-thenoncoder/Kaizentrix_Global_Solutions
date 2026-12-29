"use client";

/**
 * @file Business Portal Proprietary Products (/business/products)
 * @module src/app/business/products/page
 * @description Detailed specifications for Ware Hub 360, Kaizen Care, Kaizen Defense, and AI Gateway.
 */

import React from "react";
import Link from "next/link";
import { KGS_PRODUCTS } from "@/lib/kgsData";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

export default function BusinessProductsPage() {
  return (
    <div className="space-y-0">
      {/* 60% Warm Cream Header Band */}
      <section className="bg-[#F7F5F0] py-12 sm:py-16 border-b border-[#DCD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <span className="text-xs font-mono uppercase tracking-widest text-[#3D6C8B] font-bold">
              PROPRIETARY PLATFORMS &amp; SYSTEMS
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#162038] tracking-tight">
              Enterprise Product Showcases
            </h1>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
              Explore our purpose-built platforms across warehouse automation, cloud threat visibility, multi-cloud readiness, and governed enterprise AI gateways.
            </p>
          </div>

          <Link
            href="/business/contact"
            className="px-6 py-3 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs uppercase tracking-wider shadow-sm transition-all self-start sm:self-auto shrink-0 flex items-center gap-2"
          >
            <span>Request Product Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Brochure Platform Showcases (60% Soft Ivory Sand Band) */}
      <section className="bg-[#F2EFE8] py-14 sm:py-16 border-b border-[#DCD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-[#1266BE]" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#162038]">
                Featured Platform Showcases (Brochure Systems)
              </h2>
            </div>
            <Link
              href="/business/services"
              className="text-xs font-semibold text-[#1266BE] hover:text-[#0E54A0] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>View Technology Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {KGS_PRODUCTS.map((prod) => (
              <div
                key={prod.id}
                id={prod.id}
                className="p-6 sm:p-8 rounded-3xl bg-white border border-[#DCD7CD] hover:border-[#1266BE]/40 transition-all shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E9F0F7] text-[#3D6C8B] border border-[#C7DCEB] font-semibold">
                      {prod.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#162038]">{prod.name}</h3>
                  <p className="text-xs font-medium text-[#525B68]">{prod.tagline}</p>
                  <p className="text-xs sm:text-sm text-[#162038]/85 mt-3 leading-relaxed">
                    {prod.description}
                  </p>

                  <div className="mt-4 space-y-2">
                    {prod.features.slice(0, 4).map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#525B68]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E8A18] flex-shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EAE7DF] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-[#525B68]">
                    Built for: {prod.builtFor.join(" · ")}
                  </span>
                  <Link
                    href="/business/contact"
                    className="px-4 py-2 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <span>Request Walkthrough</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
