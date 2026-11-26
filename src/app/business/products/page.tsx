"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Layers, ArrowRight } from "lucide-react";

export default function BusinessProductsRedirect() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/business/services#products");
    }, 1500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="py-20 max-w-4xl mx-auto px-4 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center mx-auto">
        <Layers className="w-8 h-8 animate-pulse" />
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
        Opening KGS Services &amp; Product Lineup...
      </h1>

      <p className="text-slate-400 text-sm max-w-md mx-auto">
        View Kaizentrix cloud, security, Data &amp; AI services alongside proprietary product capabilities and staffing models.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <Link
          href="/business/services#products"
          className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2"
        >
          <span>View Services &amp; Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/business/talent"
          className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15"
        >
          Explore Talent &amp; Internships
        </Link>
      </div>
    </div>
  );
}
