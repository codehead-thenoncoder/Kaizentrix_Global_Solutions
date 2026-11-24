"use client";

import React from "react";
import {
  Wifi,
  Battery,
  ShieldCheck,
  CheckCircle2,
  Server,
  Zap,
  Bot,
  Activity,
  ArrowRight,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Cpu,
  Database,
  Lock,
  Globe2,
} from "lucide-react";

interface SvayamPhoneMockupProps {
  activeBeatIndex: number;
}

export function SvayamPhoneMockup({ activeBeatIndex }: SvayamPhoneMockupProps) {
  // Compute subtle 3D tilt angles based on active beat index
  const tiltStyles = [
    { rotateY: -8, rotateX: 6, rotateZ: -1 },
    { rotateY: 6, rotateX: 4, rotateZ: 1 },
    { rotateY: -6, rotateX: 8, rotateZ: -1 },
    { rotateY: 8, rotateX: 5, rotateZ: 1 },
    { rotateY: 0, rotateX: 4, rotateZ: 0 },
  ];

  const currentTilt = tiltStyles[activeBeatIndex] || tiltStyles[0];

  return (
    <div className="relative w-full h-full select-none flex items-center justify-center">
      <div
        className="ph-mover"
        style={{
          transform: `rotateY(${currentTilt.rotateY}deg) rotateX(${currentTilt.rotateX}deg) rotateZ(${currentTilt.rotateZ}deg)`,
        }}
      >
        {/* Ambient Radial Glow */}
        <div className="ph-glow" />

        {/* Outer Titanium Frame */}
        <div className="ph__frame">
          {/* Dynamic Island Notch */}
          <div className="ph__island">
            <span className="ph__island-cam" />
          </div>

          {/* Glass Glare Highlight */}
          <div className="ph__glare" />

          {/* Screen Inset */}
          <div className="ph__screen text-white">
            {/* Status Bar */}
            <div className="h-10 px-5 pt-2 flex items-center justify-between text-[11px] font-semibold text-slate-300 z-20 relative">
              <span>9:41</span>
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="text-[10px] font-mono">5G</span>
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* SCREEN 0: PRODUCT ENGINEERING (NEXUS PORTAL) */}
            <div
              className={`scr-wrap px-4 py-2 transition-all duration-500 ${
                activeBeatIndex === 0
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 pointer-events-none translate-y-4"
              }`}
            >
              {/* App Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#0052CC] flex items-center justify-center font-bold text-xs text-white">
                    K
                  </div>
                  <span className="text-xs font-bold tracking-tight">KGS Nexus Platform</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#72C02C]/20 text-[#72C02C] text-[10px] font-bold border border-[#72C02C]/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#72C02C] animate-pulse" />
                  Live
                </span>
              </div>

              {/* Hero Banner */}
              <div className="mt-3 p-3.5 rounded-2xl bg-gradient-to-br from-blue-900/60 via-slate-900 to-slate-950 border border-blue-500/30">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400 block">
                  Enterprise Core
                </span>
                <h4 className="text-sm font-bold text-white mt-0.5">
                  Microservices Architecture
                </h4>
                <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                  12 pods active · 99.99% uptime SLA · 40k TPS throughput
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="px-2 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold">
                    Deploy Sprint
                  </span>
                  <span className="px-2 py-1 rounded-lg bg-white/10 text-slate-200 text-[10px] font-semibold">
                    API Docs
                  </span>
                </div>
              </div>

              {/* Active Services */}
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-4 mb-2">
                Active Architecture
              </p>
              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <Zap className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-slate-100">Distributed Backend</span>
                      <span className="text-[10px] text-slate-400">Golang &bull; React &bull; Node</span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-slate-100">Zero-Trust Mesh</span>
                      <span className="text-[10px] text-slate-400">SOC2 &bull; HIPAA Compliant</span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-slate-100">AI Pipelines</span>
                      <span className="text-[10px] text-slate-400">LLM Inference Mesh</span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </div>
              </div>

              {/* Review Strip */}
              <div className="mt-4 p-2.5 rounded-xl bg-[#72C02C]/10 border border-[#72C02C]/20 flex items-center gap-2">
                <span className="text-[#72C02C] text-xs">★★★★★</span>
                <span className="text-[10.5px] text-slate-200 font-medium">
                  "Delivered 4 months ahead of schedule"
                </span>
              </div>
            </div>

            {/* SCREEN 1: CLIENT ADMIN CONSOLE */}
            <div
              className={`scr-wrap px-4 py-2 transition-all duration-500 ${
                activeBeatIndex === 1
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 pointer-events-none translate-y-4"
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-bold text-slate-100">Admin Telemetry</span>
                <span className="text-[10px] font-mono text-slate-400">Sprint #14</span>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-400 block font-medium">Dedicated Engineers</span>
                  <span className="text-lg font-bold text-white mt-0.5 block">24 Pros</span>
                  <span className="text-[9px] text-[#72C02C] font-semibold">&bull; 100% Allocated</span>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-400 block font-medium">Sprint Velocity</span>
                  <span className="text-lg font-bold text-sky-400 mt-0.5 block">94 pts</span>
                  <span className="text-[9px] text-sky-300 font-semibold">&uarr; +18% QoQ</span>
                </div>
              </div>

              {/* Active Squad Status */}
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-4 mb-2">
                Live Squad Feed
              </p>
              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">Squad Alpha &bull; Core API</span>
                    <span className="text-[10px] text-emerald-400 font-bold">PR Merged</span>
                  </div>
                  <p className="text-[10.5px] text-slate-400 mt-1">
                    #482: Redis cache invalidation layer deployed.
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">Squad Beta &bull; Mobile App</span>
                    <span className="text-[10px] text-sky-400 font-bold">QA Testing</span>
                  </div>
                  <p className="text-[10.5px] text-slate-400 mt-1">
                    v3.4.0 iOS TestFlight build approved.
                  </p>
                </div>
              </div>

              {/* Cloud Budget Metric */}
              <div className="mt-4 p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-300 font-bold">Cloud Cost Savings</span>
                  <span className="text-emerald-400 font-mono font-bold">-38%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 mt-2 overflow-hidden">
                  <div className="h-full bg-[#72C02C] rounded-full w-[62%]" />
                </div>
              </div>
            </div>

            {/* SCREEN 2: AI AGENT COPILOT CHAT */}
            <div
              className={`scr-wrap px-4 py-2 transition-all duration-500 ${
                activeBeatIndex === 2
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 pointer-events-none translate-y-4"
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#72C02C] flex items-center justify-center text-slate-950 font-bold text-[10px]">
                    AI
                  </div>
                  <span className="text-xs font-bold">Kaizen AI Sentinel</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#72C02C] animate-ping" />
              </div>

              {/* Chat Thread */}
              <div className="mt-3 space-y-3">
                {/* User Message */}
                <div className="ml-6 p-2.5 rounded-2xl rounded-tr-xs bg-blue-600 text-white text-[11px] leading-snug">
                  Analyze our Kubernetes compute clusters for idle resources.
                </div>

                {/* AI Response */}
                <div className="mr-4 p-3 rounded-2xl rounded-tl-xs bg-slate-900 border border-slate-800 text-slate-200 text-[11px] leading-snug space-y-1.5">
                  <p className="text-[#72C02C] font-bold text-[10px] uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Audit Complete
                  </p>
                  <p>
                    Scanned 28 nodes across AWS & Azure. Found <strong>$14,200/mo</strong> idle compute during off-peak windows.
                  </p>
                  <div className="p-2 rounded-lg bg-black/40 text-[10px] font-mono text-emerald-400">
                    &bull; Autopilot downscaling enabled (0ms latency impact).
                  </div>
                </div>

                {/* Second User Message */}
                <div className="ml-6 p-2.5 rounded-2xl rounded-tr-xs bg-blue-600 text-white text-[11px] leading-snug">
                  Deploy security canary patch to us-east-1.
                </div>

                {/* Second AI Response */}
                <div className="mr-4 p-2.5 rounded-2xl rounded-tl-xs bg-slate-900 border border-slate-800 text-slate-200 text-[11px]">
                  <span className="text-sky-400 font-bold">✓ Patch Verified:</span> All 142 canary health checks passed. Zero dropped connections.
                </div>
              </div>
            </div>

            {/* SCREEN 3: CLOUD & DEVOPS TELEMETRY */}
            <div
              className={`scr-wrap px-4 py-2 transition-all duration-500 ${
                activeBeatIndex === 3
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 pointer-events-none translate-y-4"
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-bold text-slate-100">Multi-Cloud Mesh</span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">99.99% Uptime</span>
              </div>

              {/* Regional Latency */}
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-3 mb-2">
                Region Health Telemetry
              </p>
              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-semibold text-slate-100">AWS us-east-1</span>
                  </div>
                  <span className="font-mono text-slate-300">18ms &bull; OK</span>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-semibold text-slate-100">Azure West Europe</span>
                  </div>
                  <span className="font-mono text-slate-300">24ms &bull; OK</span>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-semibold text-slate-100">GCP Mumbai</span>
                  </div>
                  <span className="font-mono text-slate-300">8ms &bull; OK</span>
                </div>
              </div>

              {/* Cluster Meters */}
              <div className="mt-4 p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
                <div>
                  <div className="flex justify-between text-[10.5px] font-medium text-slate-300 mb-1">
                    <span>Cluster CPU Load</span>
                    <span className="font-mono text-sky-400">28% (Healthy)</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-sky-500 rounded-full w-[28%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10.5px] font-medium text-slate-300 mb-1">
                    <span>Memory Allocation</span>
                    <span className="font-mono text-emerald-400">42% (Optimal)</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-[42%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* SCREEN 4: ENTERPRISE ROI & RESULTS */}
            <div
              className={`scr-wrap px-4 py-2 transition-all duration-500 ${
                activeBeatIndex === 4
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 pointer-events-none translate-y-4"
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-bold text-slate-100">Executive ROI Dashboard</span>
                <span className="text-[10px] font-mono text-[#72C02C] font-bold">Verified</span>
              </div>

              {/* Key Impact Stats */}
              <div className="mt-3 space-y-2.5">
                <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-500/30">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                    Speed to Market
                  </span>
                  <div className="flex items-baseline justify-between mt-0.5">
                    <span className="text-2xl font-black text-white">+62%</span>
                    <span className="text-[10px] font-semibold text-sky-400">Faster Sprints</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/30">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                    Operational Overhead
                  </span>
                  <div className="flex items-baseline justify-between mt-0.5">
                    <span className="text-2xl font-black text-[#72C02C]">-45%</span>
                    <span className="text-[10px] font-semibold text-emerald-300">Cost Reduction</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-950/40 to-slate-900 border border-purple-500/30">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                    Enterprise Deliveries
                  </span>
                  <div className="flex items-baseline justify-between mt-0.5">
                    <span className="text-2xl font-black text-purple-300">896+</span>
                    <span className="text-[10px] font-semibold text-purple-400">Zero Failures</span>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <span className="w-full py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md">
                  <span>Schedule Executive Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Bottom Indicator */}
            <div className="absolute inset-x-0 bottom-2 flex justify-center pointer-events-none z-30">
              <div className="w-28 h-1 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
