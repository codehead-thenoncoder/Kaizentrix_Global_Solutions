"use client";

import React from "react";
import Link from "next/link";
import { KGS_SVAYAM_DATA } from "./svayamBusinessData";

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" width="9" height="9" fill="currentColor" aria-hidden="true">
      <path d="M5 7V5a3 3 0 0 1 6 0v2h.5A1.5 1.5 0 0 1 13 8.5v4a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 12.5v-4A1.5 1.5 0 0 1 4.5 7H5zm1.5 0h3V5a1.5 1.5 0 0 0-3 0v2z" />
    </svg>
  );
}

function VisitArrow() {
  return (
    <svg
      className="wk__arrow"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5.5 10.5 10.5 5.5M6 5.5h4.5V10" />
    </svg>
  );
}

// High-craft tall miniature web app preview that smoothly pans on hover
function FeaturedWmsDesktopPage() {
  return (
    <div
      className="wk__page bg-white text-[#1d1d1f] p-[5%]"
      style={{ fontFamily: "inherit" }}
    >
      <div className="flex items-center justify-between pb-[3%] border-b border-black/10">
        <span className="text-[11px] font-bold tracking-tight flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#0052cc] inline-block" />
          WMS Application · Inventory & Dispatch
        </span>
        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-[#72C02C]/20 text-[#36690b]">
          Every Item Tracked · Every Move Connected
        </span>
      </div>

      <div className="mt-[4%] rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-[5%]">
        <p className="text-[8px] uppercase tracking-widest text-sky-400 font-bold">
          Warehouse Management System
        </p>
        <h4 className="text-[15px] font-bold mt-1 leading-tight">
          Every Item Tracked, Every Move Connected
        </h4>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="bg-white/10 rounded-lg p-2">
            <span className="text-[8px] text-slate-300 block">Inventory</span>
            <strong className="text-[12px] font-bold">Visibility</strong>
          </div>
          <div className="bg-white/10 rounded-lg p-2">
            <span className="text-[8px] text-slate-300 block">Workflow</span>
            <strong className="text-[12px] font-bold text-[#72C02C]">Control</strong>
          </div>
          <div className="bg-white/10 rounded-lg p-2">
            <span className="text-[8px] text-slate-300 block">Fulfillment</span>
            <strong className="text-[12px] font-bold">Smarter Dispatch</strong>
          </div>
        </div>
      </div>

      <div className="mt-[4%] border border-black/10 rounded-xl overflow-hidden">
        <div className="bg-slate-50 px-3 py-1.5 text-[8px] font-bold uppercase text-slate-500 grid grid-cols-3 border-b border-black/5">
          <span>Stage</span>
          <span>Capability</span>
          <span className="text-right">Status</span>
        </div>
        {[
          ["INBOUND", "Barcode & Receiving Sync", "Verified"],
          ["INVENTORY", "Live Bin & Lot Tracking", "Active"],
          ["WORKFLOW", "Putaway & Pick Routing", "Controlled"],
          ["DISPATCH", "Carrier & Load Staging", "Ready"],
        ].map(([stage, cap, status]) => (
          <div key={stage} className="px-3 py-2 text-[9px] grid grid-cols-3 border-b border-black/5 last:border-0">
            <span className="font-mono font-bold text-slate-800">{stage}</span>
            <span className="text-slate-600 truncate">{cap}</span>
            <span className="text-right font-semibold text-[#36690b]">{status}</span>
          </div>
        ))}
      </div>

      <div className="mt-[4%] rounded-xl bg-slate-50 p-3 border border-black/5 flex items-center justify-between">
        <div>
          <p className="text-[9px] font-bold text-slate-800">KGS Software / Product Development</p>
          <p className="text-[8px] text-slate-500">Inventory visibility · Workflow control · Smarter dispatch</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#0071e3] text-white text-[8px] font-semibold">
          Explore WMS
        </span>
      </div>
    </div>
  );
}

function FeaturedWmsMobilePage() {
  return (
    <div className="wk__page bg-slate-950 text-white p-[9%] space-y-2.5">
      <div className="text-center border-b border-white/10 pb-2">
        <span className="text-[8px] font-mono text-[#72C02C] font-bold block">WMS MOBILE</span>
        <strong className="text-[11px] font-bold">Inventory Visibility</strong>
      </div>
      <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
        <span className="text-[7px] text-slate-300 block">ACTIVE WORKFLOW</span>
        <strong className="text-[11px] text-sky-400 font-bold">Dispatch Control</strong>
        <p className="text-[8px] text-slate-300 mt-1">Every Move Connected</p>
      </div>
      <div className="p-2 rounded-xl bg-[#0071e3] text-center text-[9px] font-bold">
        Smarter Dispatch
      </div>
      <div className="space-y-1.5 pt-2 border-t border-white/10">
        <div className="p-2 rounded-lg bg-white/5 text-[8px] flex justify-between">
          <span>Receiving</span>
          <span className="text-[#72C02C]">Connected</span>
        </div>
        <div className="p-2 rounded-lg bg-white/5 text-[8px] flex justify-between">
          <span>Pick Queue</span>
          <span className="text-sky-400">Active</span>
        </div>
        <div className="p-2 rounded-lg bg-white/5 text-[8px] flex justify-between">
          <span>Stock Audit</span>
          <span className="text-[#72C02C]">Tracked</span>
        </div>
        <div className="p-2 rounded-lg bg-white/5 text-[8px] flex justify-between">
          <span>Manifest</span>
          <span className="text-emerald-300">Ready</span>
        </div>
      </div>
    </div>
  );
}

export function SvayamWorkSection() {
  const { featuredWork, workGrid } = KGS_SVAYAM_DATA;

  return (
    <section
      id="work"
      className="work section"
      data-theme="light"
      aria-labelledby="work-title"
    >
      <div className="work__frame">
        <header className="work__head">
          <div>
            <p className="t-eyebrow" data-reveal="true">
              Products &amp; Capabilities
            </p>
            <h2 className="t-headline work__title" id="work-title" data-split="true">
              Technology in practice.
            </h2>
          </div>
          <p className="work__lede" data-reveal="true">
            Explore active product platforms and core delivery practices.{" "}
            <strong>Select any offering</strong> to review details.
          </p>
        </header>

        {/* FEATURED DUAL-DEVICE CARD (MACOS BROWSER + OVERLAPPING IPHONE) */}
        <Link
          className="wk wk--featured"
          href={featuredWork.href}
          aria-label={`${featuredWork.name}: explore product overview`}
          data-reveal="true"
        >
          <div
            className="wk__stage"
            style={{ "--tint": featuredWork.tint } as React.CSSProperties}
          >
            <div className="wk__win">
              <div className="wk__bar">
                <span className="wk__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="wk__url">
                  <LockIcon />
                  {featuredWork.url}
                </span>
              </div>
              <div className="wk__view" style={{ "--tr": 1.35 } as React.CSSProperties}>
                <FeaturedWmsDesktopPage />
              </div>
            </div>

            <div className="wk__phone" aria-hidden="true">
              <div className="wk__view" style={{ "--tr": 2.4 } as React.CSSProperties}>
                <FeaturedWmsMobilePage />
              </div>
              <i className="wk__island" />
            </div>
          </div>

          <div className="wk__meta">
            <div className="wk__text">
              <h3 className="wk__name">{featuredWork.name}</h3>
              <p className="wk__kind">{featuredWork.kind}</p>
            </div>
            <span className="wk__visit wk__visit--btn">
              Explore Capabilities
              <VisitArrow />
            </span>
          </div>
        </Link>

        {/* 2-COLUMN PORTFOLIO GRID */}
        <div className="work__grid">
          {workGrid.map((item) => (
            <Link
              key={item.id}
              className="wk"
              href={item.href}
              aria-label={`${item.name}: explore enterprise architecture`}
              data-reveal="true"
            >
              <div
                className="wk__stage"
                style={{ "--tint": item.tint } as React.CSSProperties}
              >
                <div className="wk__win">
                  <div className="wk__bar">
                    <span className="wk__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="wk__url">
                      <LockIcon />
                      {item.url}
                    </span>
                  </div>
                  <div className="wk__view" style={{ "--tr": 1.65 } as React.CSSProperties}>
                    <div className="wk__page bg-white text-[#1d1d1f] p-[6%] space-y-3">
                      <div className="flex items-center justify-between border-b border-black/10 pb-2">
                        <span className="text-[10px] font-bold">{item.name}</span>
                        <span
                          className="text-[8.5px] font-mono font-bold px-2 py-0.5 rounded-full text-white"
                          style={{ backgroundColor: item.accent }}
                        >
                          {item.metric}
                        </span>
                      </div>
                      <div className="rounded-xl p-[6%] text-white bg-gradient-to-br from-slate-900 to-slate-800">
                        <p className="text-[8px] uppercase tracking-wider text-sky-400 font-bold">
                          Capability Focus
                        </p>
                        <h4 className="text-[14px] font-bold mt-1 leading-tight">
                          {item.subtitle}
                        </h4>
                        <div className="mt-3 flex gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-white text-slate-950 text-[8px] font-bold">
                            Review Scope
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-white/15 text-white text-[8px]">
                            The Kaizentrix Way
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-black/5">
                          <span className="text-[8px] text-slate-500 block">Environments</span>
                          <strong className="text-[12px] font-bold text-slate-900">AWS · Azure · GCP</strong>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-black/5">
                          <span className="text-[8px] text-slate-500 block">Standards</span>
                          <strong className="text-[12px] font-bold text-[#36690b]">Security by Design</strong>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 border border-black/5 space-y-1.5">
                        <div className="h-1.5 w-3/4 bg-slate-200 rounded" />
                        <div className="h-1.5 w-full bg-slate-100 rounded" />
                        <div className="h-1.5 w-5/6 bg-slate-100 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="wk__meta">
                <div className="wk__text">
                  <h3 className="wk__name">{item.name}</h3>
                  <p className="wk__kind">{item.kind}</p>
                </div>
                <span className="wk__visit">
                  Explore
                  <VisitArrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
