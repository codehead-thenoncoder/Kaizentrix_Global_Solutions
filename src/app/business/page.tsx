"use client";

/**
 * @file Business Portal Homepage (/business)
 * @module src/app/business/page
 * @description Primary enterprise landing page: Competency Hero, 7-Step Flow, Products, About & CTA Footer.
 */

import React from "react";
import { SvayamControllers } from "@/components/business/SvayamControllers";
import { KgsBusinessHero } from "@/components/business/KgsBusinessHero";
import { SvayamPhoneStage } from "@/components/business/SvayamPhoneStage";
import { KgsProductsSection } from "@/components/business/KgsProductsSection";
import { KgsAboutSection } from "@/components/business/KgsAboutSection";
import { SvayamCtaFooter } from "@/components/business/SvayamCtaFooter";

export default function BusinessEnterpriseHomepage() {
  return (
    <>
      <SvayamControllers enableThemeMorph />
      <div className="svayam-shell">
        <main>
          <KgsBusinessHero />
          <SvayamPhoneStage />
          <KgsProductsSection />
          <KgsAboutSection />
          <SvayamCtaFooter />
        </main>
      </div>
    </>
  );
}
