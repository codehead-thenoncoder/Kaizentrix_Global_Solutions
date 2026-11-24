"use client";

import React from "react";
import { SvayamControllers } from "@/components/business/SvayamControllers";
import { SvayamPhoneStage } from "@/components/business/SvayamPhoneStage";
import { SvayamStoriesDeck } from "@/components/business/SvayamStoriesDeck";
import { SvayamWorkSection } from "@/components/business/SvayamWorkSection";
import { SvayamCtaFooter } from "@/components/business/SvayamCtaFooter";

export default function BusinessEnterpriseHomepage() {
  return (
    <>
      <SvayamControllers enableThemeMorph />
      <div className="svayam-shell">
        <main>
          <SvayamPhoneStage />
          <SvayamStoriesDeck />
          <SvayamWorkSection />
          <SvayamCtaFooter />
        </main>
      </div>
    </>
  );
}
