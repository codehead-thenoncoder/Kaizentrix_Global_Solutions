"use client";

/**
 * @file Business Portal Homepage (/business)
 * @module src/app/business/page
 * @description Primary enterprise landing page: Competency Hero, 7-Step Flow, Products, About & CTA Footer.
 */

import React from "react";
import { KgsMotionControllers } from "@/components/business/KgsMotionControllers";
import { KgsBusinessHero } from "@/components/business/KgsBusinessHero";
import { KgsCompetencyStage } from "@/components/business/KgsCompetencyStage";
import { KgsProductsSection } from "@/components/business/KgsProductsSection";
import { KgsAboutSection } from "@/components/business/KgsAboutSection";
import { KgsCtaFooter } from "@/components/business/KgsCtaFooter";

export default function BusinessEnterpriseHomepage() {
  return (
    <>
      <KgsMotionControllers enableThemeMorph />
      <div className="kgs-biz-shell">
        <main>
          <KgsBusinessHero />
          <KgsCompetencyStage />
          <KgsProductsSection />
          <KgsAboutSection />
          <KgsCtaFooter />
        </main>
      </div>
    </>
  );
}
