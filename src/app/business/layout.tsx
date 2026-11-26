"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { BusinessNavbar } from "@/components/layout/BusinessNavbar";
import { SvayamContactSheet } from "@/components/business/SvayamContactSheet";
import "@/styles/svayam-portal.css";

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isBusinessHome = pathname === "/business";

  return (
    <div
      className={
        isBusinessHome
          ? "min-h-screen selection:bg-[#0071e3]/30"
          : "flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500 selection:text-white"
      }
    >
      <BusinessNavbar />
      <div className={isBusinessHome ? "" : "flex-1 pt-20"}>{children}</div>

      {!isBusinessHome && (
        <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>Kaizentrix Global Solutions Private Limited &bull; Products · People · Technology</span>
            <span>enquiry@kaizentrixglobal.com &bull; 080-23143355 / +91 91879 80031</span>
          </div>
        </footer>
      )}

      <SvayamContactSheet />
    </div>
  );
}
