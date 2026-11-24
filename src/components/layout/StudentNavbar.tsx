"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

export const StudentNavbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // KGS Student Navigation Links (Clean, No Clutter!)
  const navLinks = [
    { label: "HOME", href: "/student" },
    { label: "PROGRAMS", href: "/student/programmes" },
    { label: "ABOUT US", href: "/about" },
    { label: "STUDENT PORTAL", href: "/student/dashboard" },
    { label: "ONLINE-LEARNING", href: "/learning" },
    { label: "SUCCESS STORIES", href: "/talent" },
    { label: "NEW BATCHES", href: "/student/programmes#batches" },
    { label: "NEWS & INSIGHTS", href: "/about#insights" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Left: KGS Logo */}
        <div className="flex items-center gap-3">
          <Link href="/student" className="relative w-40 sm:w-48 h-10">
            <Image
              src="/images/kgs_logo_transparent.png"
              alt="KGS Kaizentrix Global Solutions"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation Links (Clean, Uncluttered KGS Style) */}
        <nav className="hidden xl:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[12px] font-bold tracking-wider transition-colors uppercase ${
                  isActive
                    ? "text-[#72C02C]"
                    : "text-slate-700 hover:text-[#72C02C]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Brand Green Pill Button (Matching KGS Logo Arrow Green) */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/student/programmes"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#72C02C] hover:bg-[#60a823] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#72C02C]/30 transition-all hover:scale-105"
          >
            <span>ENROLL NOW</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex xl:hidden items-center gap-2">
          <Link
            href="/student/programmes"
            className="px-3 py-1.5 rounded-full bg-[#72C02C] text-white font-bold text-[11px] shadow-sm"
          >
            ENROLL
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#72C02C]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100">
            <Link
              href="/student/programmes"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full bg-[#72C02C] hover:bg-[#60a823] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-[#72C02C]/25"
            >
              <span>ENROLL IN NEXT BATCH</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
