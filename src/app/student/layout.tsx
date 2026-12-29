"use client";

/**
 * @file Student Portal Layout Shell (/student/*)
 * @module src/app/student/layout
 * @description Wraps HTD Student Portal routes with StudentNavbar and shared student footer.
 */

import React from "react";
import { StudentNavbar } from "@/components/layout/StudentNavbar";
import Link from "next/link";
import Image from "next/image";
import { GraduationCap, ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 selection:bg-[#72C02C] selection:text-white font-sans">
      <StudentNavbar />
      <div className="flex-1">{children}</div>
      
      {/* Modern, clean white footer matching KGS technology academy standards with KGS Brand Green */}
      <footer className="border-t border-slate-200 bg-slate-50/80 py-10 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-slate-200">
            {/* Col 1 */}
            <div className="space-y-3">
              <div className="relative w-36 h-9">
                <Image
                  src="/images/kgs_logo_transparent.png"
                  alt="KGS Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Kaizentrix Global Solutions Campus: Bridging academia and high-paying engineering careers with customer sprints.
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                <GraduationCap className="w-3.5 h-3.5 text-[#72C02C]" />
                <span>CWDP &bull; CSAP Cohorts</span>
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Training Programs</h4>
              <ul className="space-y-1.5 text-slate-600">
                <li><Link href="/student/programmes" className="hover:text-[#72C02C]">CWDP 6 Months (Customer Sprints)</Link></li>
                <li><Link href="/student/programmes" className="hover:text-[#72C02C]">CSAP 1 Month (Fast-Track Accelerator)</Link></li>
                <li><Link href="/student/programmes" className="hover:text-[#72C02C]">Python Full-Stack & Microservices</Link></li>
                <li><Link href="/student/programmes" className="hover:text-[#72C02C]">AI / ML Transformers & Generative AI</Link></li>
                <li><Link href="/student/programmes" className="hover:text-[#72C02C]">Cloud DevOps & Kubernetes</Link></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Cadet Portals</h4>
              <ul className="space-y-1.5 text-slate-600">
                <li><Link href="/student/dashboard" className="hover:text-[#72C02C] font-medium">Student Dashboard</Link></li>
                <li><Link href="/student/applications" className="hover:text-[#72C02C]">Cohort Applications</Link></li>
                <li><Link href="/student/profile" className="hover:text-[#72C02C]">Student Profile & XP</Link></li>
                <li><Link href="/student/talent" className="hover:text-[#72C02C]">Talent &amp; Placement Desks</Link></li>
                <li><Link href="/business" className="hover:text-sky-600">Enterprise Business Suite &rarr;</Link></li>
              </ul>
            </div>

            {/* Col 4 */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Admissions Desk</h4>
              <p className="flex items-center gap-2 text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-[#72C02C] shrink-0" />
                <span>Bengaluru, Karnataka, India</span>
              </p>
              <p className="flex items-center gap-2 text-slate-600">
                <Mail className="w-3.5 h-3.5 text-[#72C02C] shrink-0" />
                <span>enquiry@kaizentrixglobal.com</span>
              </p>
              <p className="flex items-center gap-2 text-slate-600">
                <Phone className="w-3.5 h-3.5 text-[#72C02C] shrink-0" />
                <span>+91 9187980031</span>
              </p>
              <div className="pt-2">
                <Link
                  href="/student/programmes"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#72C02C] hover:bg-[#60a823] text-white font-bold text-[11px] shadow-sm shadow-[#72C02C]/20 transition-colors"
                >
                  <span>Apply for Admissions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500">
            <span>&copy; {new Date().getFullYear()} Kaizentrix Global Solutions Private Limited. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link href="/about" className="hover:text-slate-800">About KGS</Link>
              <span>&bull;</span>
              <Link href="/services" className="hover:text-slate-800">Enterprise Services</Link>
              <span>&bull;</span>
              <Link href="/" className="hover:text-slate-800">Gateway Preloader</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
