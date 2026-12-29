/**
 * @file Corporate & Shared Site Footer
 * @module src/components/layout/Footer
 * @description Multi-column corporate footer with Bengaluru HQ contact details and InteractiveGiantWordmark.
 */

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { KGS_COMPANY_INFO } from "@/lib/kgsData";
import { InteractiveGiantWordmark } from "./InteractiveGiantWordmark";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-300 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Banner: Core Triad & Slogan */}
        <div className="rounded-2xl bg-gradient-to-r from-kgs-blue-900/60 via-slate-900 to-kgs-navy p-6 sm:p-8 border border-kgs-blue-500/30 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <div className="flex items-center gap-2 text-kgs-cyan text-xs font-mono uppercase tracking-widest mb-1.5">
              <span className="w-2 h-2 rounded-full bg-kgs-green animate-ping" />
              <span>THE KAIZENTRIX TRIAD</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
              People &bull; Technology &bull; Products
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xl">
              11+ years of technology expertise empowering enterprises globally and launching ambitious engineering careers.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/learning"
              className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-md shadow-orange-500/25 transition-all"
            >
              Explore CWDP & CSAP
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold transition-all"
            >
              Enterprise Consultation
            </Link>
          </div>
        </div>

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: Brand & About */}
          <div className="space-y-4">
            <div className="relative w-48 h-14">
              <Image
                src="/images/kgs_logo_transparent.png"
                alt="Kaizentrix Global Solutions"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Kaizentrix Global Solutions Pvt. Ltd. (KGS) is an ISO-driven technology consulting, digital products, and workforce capability firm headquartered in Bengaluru, India.
            </p>
            <div className="pt-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-kgs-green font-semibold">
                Continuous Innovation, Global Impact
              </span>
            </div>
          </div>

          {/* Col 2: Group Ecosystem */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-kgs-blue-500 pl-2.5">
              Group Companies
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {KGS_COMPANY_INFO.groupEcosystem.map((group, i) => (
                <li key={i} className="flex flex-col">
                  <span className="text-slate-200 font-medium">{group.name}</span>
                  <span className="text-[11px] text-slate-500">{group.role}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-orange-500 pl-2.5">
              Solutions & Portals
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/services" className="hover:text-kgs-cyan transition-colors">
                  &bull; WMS & Product Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-kgs-cyan transition-colors">
                  &bull; Kaizen Defense & AI Gateway
                </Link>
              </li>
              <li>
                <Link href="/learning" className="hover:text-kgs-cyan transition-colors">
                  &bull; CWDP (6 Months Development Track)
                </Link>
              </li>
              <li>
                <Link href="/learning" className="hover:text-kgs-cyan transition-colors">
                  &bull; CSAP (1 Month Career Accelerator)
                </Link>
              </li>
              <li>
                <Link href="/talent" className="hover:text-kgs-cyan transition-colors">
                  &bull; Contract & Contract-to-Hire Staffing
                </Link>
              </li>
              <li>
                <Link href="/student" className="text-orange-400 hover:underline font-semibold flex items-center gap-1 mt-2">
                  <span>Student & Talent Portal</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link href="/business" className="text-sky-400 hover:underline font-semibold flex items-center gap-1">
                  <span>Business & Enterprise Portal</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-kgs-green pl-2.5">
              Headquarters & Contact
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-kgs-blue-400 flex-shrink-0 mt-0.5" />
                <span>
                  100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra Layout, Vijayanagar, Bengaluru, 560040
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-kgs-green flex-shrink-0" />
                <div>
                  <a href="tel:+919187980031" className="hover:text-white block">+91 9187980031</a>
                  <a href="tel:08023143355" className="hover:text-white block text-slate-500">Tel: 080-23143355</a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <a href="mailto:enquiry@kaizentrixglobal.com" className="hover:text-white">
                  enquiry@kaizentrixglobal.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>www.kaizentrixglobal.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Verified Scope */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} Kaizentrix Global Solutions Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-kgs-green" />
              <span>Commercial Production Build</span>
            </span>
            <Link href="/about" className="hover:text-slate-300">
              10 Operating Principles
            </Link>
            <Link href="/contact" className="hover:text-slate-300">
              Privacy & Inquiries
            </Link>
          </div>
        </div>
      </div>

      <InteractiveGiantWordmark />
    </footer>
  );
};
