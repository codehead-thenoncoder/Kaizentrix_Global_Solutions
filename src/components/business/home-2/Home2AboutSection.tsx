"use client";

/**
 * @file Business Home-2 About Section
 * @module src/components/business/home-2/Home2AboutSection
 * @description Reserved alternate homepage about block.
 */

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { HOME2_ABOUT } from "./home2Data";

export function Home2AboutSection() {
  return (
    <section
      id="stories"
      className="h2-about-section"
      data-theme="ivory"
      aria-labelledby="h2-about-heading"
    >
      <div className="wrap">
        {/* Editorial Asymmetric Lead + Visual Feature (Distinct from Hero & Core Studio) */}
        <div className="h2-about-lead">
          <div className="h2-about-lead__copy">
            <h2
              id="h2-about-heading"
              className="t-section h2-visible-heading"
            >
              {HOME2_ABOUT.title}
            </h2>
            <p className="h2-about-lead__summary">{HOME2_ABOUT.summary}</p>
            <div className="h2-about-lead__actions">
              <Link
                href="/business/about"
                className="btn btn--outline min-h-[44px] whitespace-nowrap"
              >
                <span>About Kaizentrix</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/business/talent"
                className="h2-about-lead__link min-h-[44px] whitespace-nowrap"
              >
                <span>Hire, Train &amp; Deploy Model</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="h2-about-photo">
            <Image
              src="/images/services/engineering-pod.jpg"
              alt="Kaizentrix software engineering team collaborating in Bengaluru"
              fill
              sizes="(max-width: 960px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>

        {/* 4 Key Anchored Company Metrics */}
        <div className="h2-about-stats">
          {HOME2_ABOUT.highlights.map((item) => (
            <div key={item.value} className="h2-about-stat">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Our Group of Companies Ecosystem */}
        <div className="h2-about-eco">
          <div className="kgs-about__eco-head">
            <h3>Our Group of Companies</h3>
            <p>
              A diversified business ecosystem operating alongside specialized IT services, global delivery, and power infrastructure entities.
            </p>
          </div>

          <div className="kgs-group-grid">
            {HOME2_ABOUT.groupCompanies.map((company) => (
              <div
                key={company.name}
                className={`kgs-group-card h2-group-card ${
                  company.isHub ? "kgs-group-card--hub" : ""
                }`}
              >
                <div className="kgs-group-card__top">
                  <span className="kgs-group-card__region">
                    <MapPin
                      className="w-3.5 h-3.5 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {company.region}
                  </span>
                  <span className="kgs-group-card__pill">{company.badge}</span>
                </div>
                <h4 className="kgs-group-card__name">{company.name}</h4>
                <p className="kgs-group-card__role">{company.role}</p>
                <p className="kgs-group-card__desc">{company.description}</p>
              </div>
            ))}
          </div>

          {/* Region-Grouped Global Presence */}
          <div className="h2-presence-box">
            <div className="h2-presence-head">
              <Globe2
                className="w-4 h-4 text-[#1266BE] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Global Presence Across Four Regions</span>
            </div>
            <div className="h2-presence-grid">
              {HOME2_ABOUT.globalRegions.map((group) => (
                <div key={group.region} className="h2-presence-col">
                  <strong>{group.region}</strong>
                  <p>{group.markets.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Uniform Optical-Scale Client Logo Wall (Logo-Only Rule) */}
        <div className="h2-clients-wrap">
          <div className="h2-clients-head">
            <h3>Enterprise &amp; Industry Partners</h3>
            <p>
              Selected organizations across banking, telecom, healthcare, energy, and technology ecosystems.
            </p>
          </div>
          <ul className="h2-clients-grid" aria-label="Client and partner logos">
            {HOME2_ABOUT.clientLogos.map((client) => (
              <li key={client.name} className="h2-clients-cell">
                <div className="h2-clients-frame">
                  <Image
                    src={client.src}
                    alt={client.name}
                    width={116}
                    height={30}
                    className="h2-clients-logo"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
