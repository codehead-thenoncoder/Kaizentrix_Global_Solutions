"use client";

/**
 * @file Business Portal Sticky Navigation Bar
 * @module src/components/layout/BusinessNavbar
 * @description Adaptive light/dark pill navigation bar for /business/* routes.
 */

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { GraduationCap, Menu, X } from "lucide-react";

export const BusinessNavbar = () => {
  const pathname = usePathname();
  const isHome = pathname === "/business" || pathname === "/business/home-2";
  const headerRef = useRef<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    if (!isHome) {
      el.classList.add("is-ready");
      return;
    }
    el.classList.remove("is-ready");
    const timer = window.setTimeout(() => {
      el.classList.add("is-ready");
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isHome]);

  const links = [
    ...(isHome ? [] : [{ label: "Overview", href: "/business" }]),
    { label: "Services", href: "/business/services" },
    { label: "Products", href: "/business/products" },
    { label: "Industries", href: "/business/industries" },
    { label: "About", href: "/business/about" },
  ];

  return (
    <header className="kgs-biz-nav" ref={headerRef}>
      <div className="w-full max-w-[1024px] mx-auto flex flex-col gap-2">
        <div className="kgs-biz-nav__bar">
          {/* Brand */}
          <Link
            href={isHome ? "#top" : "/business"}
            className="kgs-biz-nav__brand"
            aria-label="Kaizentrix Global Solutions, Business Overview"
          >
            <Image
              src="/images/kgs-logo-mark.png"
              alt="Kaizentrix Global Solutions"
              width={70}
              height={40}
              className="kgs-biz-nav__logo"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="kgs-biz-nav__links" aria-label="Business sections">
            {links.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active ? "true" : "false"}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Student Portal Switcher */}
          <Link
            href="/student"
            title="Switch to Student Academy"
            className="kgs-biz-nav__student"
            aria-label="Switch to Student Academy"
          >
            <GraduationCap className="w-4 h-4" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="kgs-biz-nav__mobile-btn"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          {/* Primary Pill CTA -> Opens Consultation Modal */}
          <button
            type="button"
            className="kgs-biz-nav__cta"
            data-contact="true"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Floating Drawer */}
        {mobileOpen && (
          <div
            className="pointer-events-auto rounded-2xl p-3 flex flex-col gap-1 border shadow-2xl"
            style={{
              background: "rgba(255, 255, 255, 0.97)",
              borderColor: "rgba(22, 32, 56, 0.1)",
              backdropFilter: "saturate(180%) blur(20px)",
              WebkitBackdropFilter: "saturate(180%) blur(20px)",
              color: "#162038",
            }}
          >
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-black/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/business/contact"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#1266BE] hover:bg-[#1266BE]/10 transition-colors"
            >
              Discuss Requirements &rarr;
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
