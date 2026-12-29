"use client";

/**
 * @file Business Homepage About Section
 * @module src/components/business/KgsAboutSection
 * @description Concise company summary strip linking to /business/about and /student/talent.
 */

import React from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { KGS_BUSINESS_DATA } from "./kgsBusinessData";

export function KgsAboutSection() {
  const { aboutSection } = KGS_BUSINESS_DATA;

  return (
    <section
      id="stories"
      className="kgs-about section"
      data-theme="ivory"
      aria-labelledby="kgs-about-heading"
    >
      <div className="wrap kgs-about__wrap">
        {/* Clean Editorial Positioning & Verified Company Statistics */}
        <div className="kgs-about__top">
          <div className="kgs-about__narrative" data-reveal="">
            <p className="t-eyebrow">{aboutSection.eyebrow}</p>
            <h2
              id="kgs-about-heading"
              className="t-section kgs-about__title"
              data-split=""
            >
              {aboutSection.title}
            </h2>
            <p className="kgs-about__summary">{aboutSection.summary}</p>

            <div className="kgs-about__links">
              <Link href="/business/about" className="btn btn--outline">
                <span>About Kaizentrix &amp; Principles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/student/talent" className="kgs-about__text-link">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>HTD &amp; Talent Portal</span>
              </Link>
            </div>
          </div>

          <div className="kgs-about__facts" data-reveal="">
            {aboutSection.highlights.map((item) => (
              <div key={item.value} className="kgs-about__fact-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
