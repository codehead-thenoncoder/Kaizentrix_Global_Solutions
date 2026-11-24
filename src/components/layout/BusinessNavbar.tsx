"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Building2,
  Briefcase,
  Layers,
  FileText,
  PhoneCall,
  GraduationCap,
  Globe2,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const BusinessNavbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { label: "Overview", href: "/business" },
    { label: "Services", href: "/business/services" },
    { label: "Talent & Squads", href: "/business/talent" },
    { label: "Industries", href: "/business/industries" },
    { label: "Case Studies", href: "/business/case-studies" },
    { label: "Contact & RFP", href: "/business/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand & Portal Badge */}
        <div className="flex items-center gap-3">
          <Link href="/business" className="relative w-36 sm:w-44 h-10">
            <Image
              src="/images/kgs_logo_transparent.png"
              alt="KGS Logo"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#72C02C] text-[11px] font-bold font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#72C02C] animate-pulse" />
            <span>ENTERPRISE SUITE</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-white text-slate-950 font-bold shadow-md shadow-white/20"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Enterprise Status & Quick Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/business/contact"
            className="px-5 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs tracking-wider uppercase shadow-md shadow-blue-500/20 transition-all hover:scale-105 active:scale-95"
          >
            Request SOW Proposal
          </Link>

          {/* Switch to Student Campus */}
          <Link
            href="/student"
            title="Switch to Student Technology Academy"
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-[#72C02C] border border-white/10 transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black border-b border-white/10 px-4 py-5 space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive
                    ? "bg-white text-slate-950 font-bold"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                <span>{link.label}</span>
              </Link>
            );
          })}
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <Link
              href="/business/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full bg-[#0071e3] text-white text-center font-bold text-xs uppercase"
            >
              Request SOW Proposal
            </Link>
            <Link
              href="/student"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 py-2 text-xs text-[#72C02C]"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Switch to Student Technology Academy</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
