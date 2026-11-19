"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Building2,
  LayoutDashboard,
  Briefcase,
  FileSpreadsheet,
  Users,
  Settings,
  GraduationCap,
  Globe2,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import { getBusinessProfile, BusinessProfile } from "@/lib/mockStorage";

export const BusinessNavbar = () => {
  const pathname = usePathname();
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setProfile(getBusinessProfile());
  }, []);

  const links = [
    { label: "Dashboard", href: "/business/dashboard", icon: LayoutDashboard },
    { label: "Services & RFP", href: "/business/services", icon: Briefcase },
    { label: "Service Requests", href: "/business/requests", icon: FileSpreadsheet },
    { label: "Organisation Profile", href: "/business/profile", icon: Building2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-sky-500/30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Portal Badge */}
        <div className="flex items-center gap-3">
          <Link href="/" className="relative w-32 sm:w-40 h-9">
            <Image
              src="/images/kgs_logo_transparent.png"
              alt="KGS Logo"
              fill
              className="object-contain"
            />
          </Link>
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-500/40 text-sky-400 text-xs font-bold">
            <Building2 className="w-3.5 h-3.5" />
            <span>ENTERPRISE SUITE</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? "bg-sky-500/20 text-sky-400 border border-sky-500/40 font-semibold shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-slate-900"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Enterprise Status & Quick Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {profile && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-kgs-green" />
              <span className="font-semibold text-white">{profile.companyName}</span>
              <span className="text-slate-500">&bull;</span>
              <span className="text-sky-400">{profile.activeContractorsCount} Active Engineers</span>
            </div>
          )}

          {/* Switch to Student */}
          <Link
            href="/student"
            title="Switch to Student Campus"
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-orange-400 border border-slate-800 transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
          </Link>

          {/* Return to Corporate */}
          <Link
            href="/"
            title="Return to Corporate Website"
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
          >
            <Globe2 className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          {profile && (
            <span className="text-xs px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 font-bold truncate max-w-[120px]">
              {profile.companyName}
            </span>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-sky-500/30 px-4 py-4 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive
                    ? "bg-sky-500/20 text-sky-400 font-bold"
                    : "text-slate-300 hover:bg-slate-900"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <Link href="/student" className="flex items-center gap-1 text-orange-400">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student Portal</span>
            </Link>
            <Link href="/" className="flex items-center gap-1 text-slate-300">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Corporate Website</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
