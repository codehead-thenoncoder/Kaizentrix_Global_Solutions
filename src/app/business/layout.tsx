"use client";

import React from "react";
import { BusinessNavbar } from "@/components/layout/BusinessNavbar";

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500 selection:text-white">
      <BusinessNavbar />
      <div className="flex-1">{children}</div>
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>KGS Enterprise Business Suite &bull; Digital & Technology Solutions</span>
          <span>Enterprise Support Desk: enquiry@kaizentrixglobal.com &bull; +91 9187980031</span>
        </div>
      </footer>
    </div>
  );
}
