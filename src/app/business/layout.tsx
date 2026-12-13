"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { BusinessNavbar } from "@/components/layout/BusinessNavbar";
import { SvayamContactSheet } from "@/components/business/SvayamContactSheet";
import { BusinessFooter } from "@/components/business/SvayamCtaFooter";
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
          ? "min-h-screen bg-[#F7F5F0] text-[#162038] selection:bg-[#1266BE]/20"
          : "kgs-business-subpage flex flex-col min-h-screen bg-[#F7F5F0] text-[#162038] selection:bg-[#1266BE]/20"
      }
    >
      <BusinessNavbar />
      <div className={isBusinessHome ? "" : "flex-1 pt-20"}>{children}</div>

      {!isBusinessHome && <BusinessFooter />}

      <SvayamContactSheet />
    </div>
  );
}
