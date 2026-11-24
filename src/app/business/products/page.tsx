"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Layers,
  ShieldCheck,
  Server,
  Zap,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Users,
} from "lucide-react";

export default function BusinessProductsRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Graceful automatic forward to the Enterprise Services & Solutions catalog
    const timer = setTimeout(() => {
      router.push("/business/services");
    }, 1500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="py-20 max-w-4xl mx-auto px-4 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center mx-auto">
        <Layers className="w-8 h-8 animate-pulse" />
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
        Redirecting to KGS Enterprise Solutions Catalog...
      </h1>

      <p className="text-slate-400 text-sm max-w-md mx-auto">
        KGS provides custom digital technology engineering, enterprise AI systems, and dedicated talent capability squads.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <Link
          href="/business/services"
          className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2"
        >
          <span>Go to Digital Services</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/business/talent"
          className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15"
        >
          Explore Talent Squads
        </Link>
      </div>
    </div>
  );
}
