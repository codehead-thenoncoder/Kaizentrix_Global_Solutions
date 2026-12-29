"use client";

/**
 * @file Corporate Root Navigation Bar
 * @module src/components/layout/Navbar
 * @description Primary corporate navigation bar with PreloaderModal portal switcher trigger.
 */

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Sparkles,
  GraduationCap,
  Building2,
} from "lucide-react";
import { PreloaderModal } from "@/components/preloader/PreloaderModal";

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showPreloader, setShowPreloader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services & Products", href: "/services" },
    { label: "Learning (CWDP)", href: "/learning" },
    { label: "Talent & Placement", href: "/talent" },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg py-2.5"
            : "bg-slate-950/60 backdrop-blur-sm border-b border-slate-800/40 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-36 sm:w-44 h-10 sm:h-12 transition-transform duration-200 group-hover:scale-102">
              <Image
                src="/images/kgs_logo_transparent.png"
                alt="Kaizentrix Global Solutions"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all ${
                    isActive
                      ? "text-kgs-cyan bg-slate-900 border border-kgs-cyan/30 shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-slate-900/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons: Choose Portal & Portals Menu */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Signature Preloader / Portal Launcher Trigger */}
            <button
              onClick={() => setShowPreloader(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-kgs-blue-600 to-kgs-cyan hover:from-kgs-blue-500 hover:to-kgs-cyan-light text-white shadow-md shadow-kgs-blue-500/25 transition-all hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin [animation-duration:8s]" />
              <span>Enter Portals</span>
            </button>

            {/* Direct Link to Student */}
            <Link
              href="/student"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student</span>
            </Link>

            {/* Direct Link to Business */}
            <Link
              href="/business"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 transition-colors"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Business</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setShowPreloader(true)}
              className="p-1.5 rounded-lg bg-kgs-blue-600 text-white text-xs font-bold"
              aria-label="Portals"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-fade-in">
            <div className="grid grid-cols-2 gap-2 pb-3 mb-2 border-b border-slate-800">
              <Link
                href="/student"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Student Portal</span>
              </Link>
              <Link
                href="/business"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-semibold"
              >
                <Building2 className="w-4 h-4" />
                <span>Business Portal</span>
              </Link>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                  pathname === link.href
                    ? "bg-slate-900 text-kgs-cyan font-bold"
                    : "text-slate-300 hover:bg-slate-900/60"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setShowPreloader(true);
              }}
              className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-kgs-blue-600 to-kgs-cyan text-white text-sm font-semibold shadow-md"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Launch Animated Portal Selection</span>
            </button>
          </div>
        )}
      </header>

      {/* Signature Preloader & Portal Selection Modal */}
      <PreloaderModal
        isOpen={showPreloader}
        onClose={() => setShowPreloader(false)}
        initialScene={3}
      />
    </>
  );
};
