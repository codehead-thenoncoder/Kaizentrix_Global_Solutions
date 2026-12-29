"use client";

/**
 * @file Business Portal Alternate Homepage (/business/home-2)
 * @module src/app/business/home-2/page
 * @description Reserved alternate editorial layout (Home 2) with Competency Atlas and Products Deck.
 */

import React, { useState } from "react";
import { KgsMotionControllers } from "@/components/business/KgsMotionControllers";
import { Home2BusinessHero } from "@/components/business/home-2/Home2BusinessHero";
import { Home2CompetenciesAtlas } from "@/components/business/home-2/Home2CompetenciesAtlas";
import { Home2ProductsDeck } from "@/components/business/home-2/Home2ProductsDeck";
import { Home2AboutSection } from "@/components/business/home-2/Home2AboutSection";
import { Home2CtaFooter } from "@/components/business/home-2/Home2CtaFooter";
import type {
  Home2CompetencyId,
  Home2ProductId,
} from "@/components/business/home-2/home2Data";
import "@/components/business/home-2/home2.css";

export default function BusinessHome2Page() {
  const [selectedCompetencyId, setSelectedCompetencyId] =
    useState<Home2CompetencyId>("software-product");
  const [selectedProductId, setSelectedProductId] =
    useState<Home2ProductId | null>(null);

  const handleJumpToProduct = (productId: Home2ProductId) => {
    setSelectedProductId(productId);
    const el = document.getElementById("work");
    if (el) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      el.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <KgsMotionControllers enableThemeMorph />
      <div className="kgs-biz-shell h2-kgs">
        <main>
          <Home2BusinessHero onSelectCompetency={setSelectedCompetencyId} />
          <Home2CompetenciesAtlas
            selectedCompetencyId={selectedCompetencyId}
            onSelectCompetency={setSelectedCompetencyId}
            onJumpToProduct={handleJumpToProduct}
          />
          <Home2ProductsDeck externalSelectedId={selectedProductId} />
          <Home2AboutSection />
          <Home2CtaFooter />
        </main>
      </div>
    </>
  );
}
