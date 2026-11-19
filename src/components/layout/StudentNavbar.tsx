"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  LayoutDashboard,
  User,
  BookOpen,
  FileCheck,
  Award,
  LogOut,
  Sparkles,
  Menu,
  X,
  Building2,
  Globe2,
} from "lucide-react";
import { getStudentProfile, StudentProfile } from "@/lib/mockStorage";

export const StudentNavbar = () => {
  const pathname = usePathname();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setProfile(getStudentProfile());
  }, []);

  const links = [
    { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
    { label: "Programmes", href: "/student/programmes", icon: BookOpen },
    { label: "My Applications", href: "/student/applications", icon: FileCheck },
    { label: "My Profile", href: "/student/profile", icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-orange-500/30 shadow-md">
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
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/40 text-orange-400 text-xs font-bold">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>CAMPUS PORTAL</span>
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
                    ? "bg-orange-500/20 text-orange-400 border border-orange-500/40 font-semibold shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-slate-900"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Status / XP Counter / Quick Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {profile && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span className="font-bold text-white">{profile.xpPoints} XP</span>
              <span className="text-slate-500">&bull;</span>
              <span className="text-orange-400 font-medium">Stage {profile.currentStage}/6</span>
            </div>
          )}

          {/* Switch to Business */}
          <Link
            href="/business"
            title="Switch to Business Portal"
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-sky-400 border border-slate-800 transition-colors"
          >
            <Building2 className="w-4 h-4" />
          </Link>

          {/* Return to Corporate */}
          <Link
            href="/"
            title="Return to Corporate Website"
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
          >
            <Globe2 className="w-4 h-4" />
          </Link>

          {/* Student Avatar */}
          <Link
            href="/student/profile"
            className="flex items-center gap-2 pl-2 border-l border-slate-800 group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 p-0.5">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-orange-400 text-xs font-bold group-hover:scale-105 transition-transform">
                {profile ? profile.name.charAt(0) : "S"}
              </div>
            </div>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          {profile && (
            <span className="text-xs px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 font-bold">
              {profile.xpPoints} XP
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
        <div className="md:hidden bg-slate-950 border-b border-orange-500/30 px-4 py-4 space-y-2">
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
                    ? "bg-orange-500/20 text-orange-400 font-bold"
                    : "text-slate-300 hover:bg-slate-900"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <Link href="/business" className="flex items-center gap-1 text-sky-400">
              <Building2 className="w-3.5 h-3.5" />
              <span>Business Portal</span>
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
