"use client";

/**
 * @file Business Home-2 CTA Footer
 * @module src/components/business/home-2/Home2CtaFooter
 * @description Reserved alternate closing CTA and footer.
 */

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { KGS_BUSINESS_DATA } from "../kgsBusinessData";
import { HOME2_FINAL_CTA } from "./home2Data";

function Home2Footer() {
  const { brand } = KGS_BUSINESS_DATA;

  return (
    <footer
      className="footer h2-footer"
      aria-label="Kaizentrix Global Solutions footer"
    >
      <div className="footer__frame">
        <div className="footer__top h2-footer__top">
          <div className="footer__brand min-w-0">
            <a
              href="#top"
              className="inline-flex items-center rounded-[14px] bg-white px-4 py-2 ring-1 ring-white/30 transition-transform duration-200 hover:scale-[1.02]"
              aria-label="Kaizentrix Global Solutions Home 2 Top"
            >
              <Image
                src="/images/kgs-logo-mark.png"
                alt="Kaizentrix Global Solutions"
                width={120}
                height={68}
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="text-[#CBD5E1]">
              {brand.tagline} Product engineering, cloud, security, AI &amp; data
              systems, and industry-ready technology talent from Bengaluru.
            </p>
          </div>

          <div className="footer__col min-w-0">
            <p className="footer__h">Home 2 Sections</p>
            <a href="#how" className="min-h-[36px] inline-flex items-center">
              Competencies
            </a>
            <a href="#work" className="min-h-[36px] inline-flex items-center">
              Active Products
            </a>
            <a href="#stories" className="min-h-[36px] inline-flex items-center">
              About &amp; Ecosystem
            </a>
            <Link
              href="/business/services"
              className="min-h-[36px] inline-flex items-center"
            >
              Technology Services
            </Link>
            <Link
              href="/business/talent"
              className="min-h-[36px] inline-flex items-center"
            >
              Talent &amp; Internships
            </Link>
            <Link
              href="/business/industries"
              className="min-h-[36px] inline-flex items-center"
            >
              Industries
            </Link>
          </div>

          <div className="footer__col min-w-0">
            <p className="footer__h">Contact Bengaluru HQ</p>
            <a
              href={`mailto:${brand.email}`}
              className="break-all min-h-[36px] inline-flex items-center"
            >
              {brand.email}
            </a>
            <a
              href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}
              className="min-h-[36px] inline-flex flex-col items-start justify-center"
            >
              <span>{brand.phone}</span>
              <span>Tel: {brand.landline}</span>
            </a>
            <p>{brand.hours}</p>
            <button
              type="button"
              className="footer__cta cursor-pointer min-h-[44px] whitespace-nowrap"
              data-contact="true"
            >
              Book Consultation
            </button>
          </div>

          <div className="flex flex-col items-start gap-2.5 min-w-0">
            <p className="footer__h">Connect &amp; Social</p>
            <div className="flex flex-col gap-2 pt-0.5 w-full">
              <a
                href={brand.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[40px] inline-flex items-center gap-3 text-[13px] text-[#E2E8F0] hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#1266BE] flex items-center justify-center transition-colors shrink-0">
                  <Linkedin className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="group-hover:underline">LinkedIn</span>
              </a>

              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[40px] inline-flex items-center gap-3 text-[13px] text-[#E2E8F0] hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#1266BE] flex items-center justify-center transition-colors shrink-0">
                  <Instagram className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="group-hover:underline">Instagram</span>
              </a>

              <a
                href={brand.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[40px] inline-flex items-center gap-3 text-[13px] text-[#E2E8F0] hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#1266BE] flex items-center justify-center transition-colors shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="group-hover:underline">WhatsApp</span>
              </a>

              <a
                href={`https://${brand.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[40px] inline-flex items-center gap-3 text-[13px] text-[#E2E8F0] hover:text-white transition-colors min-w-0"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#1266BE] flex items-center justify-center transition-colors shrink-0">
                  <Globe className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="group-hover:underline sm:whitespace-nowrap break-words">{brand.domain}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer__legal h2-footer__legal">
          <p>{brand.name} Private Limited · {brand.address}</p>
          <p>{brand.domain}</p>
        </div>
      </div>

      <p className="footer__giant h2-footer__giant" aria-hidden="true">
        KAIZENTRIX
      </p>
    </footer>
  );
}

export function Home2CtaFooter() {
  return (
    <section
      id="contact"
      className="cta h2-cta-section"
      data-theme="deep"
      aria-labelledby="h2-cta-title"
    >
      <div className="cta__main">
        <div className="cta__light" aria-hidden="true" />
        <div className="wrap cta__inner">
          <p className="t-eyebrow">{HOME2_FINAL_CTA.eyebrow}</p>

          <h2 className="t-hero cta__title h2-visible-heading" id="h2-cta-title">
            <span className="cta__line">
              <span>{HOME2_FINAL_CTA.title[0]}</span>
            </span>
            <span className="cta__line">
              <span className="t-muted">{HOME2_FINAL_CTA.title[1]}</span>
            </span>
          </h2>

          <p className="t-intro cta__lede h2-cta-lede">{HOME2_FINAL_CTA.sub}</p>

          <div className="cta__actions">
            <button
              type="button"
              className="btn btn--lg min-h-[44px] whitespace-nowrap"
              data-contact="true"
            >
              <span>{HOME2_FINAL_CTA.primaryCta.label}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            <Link
              href={HOME2_FINAL_CTA.secondaryCta.href}
              className="btn btn--lg btn--glass min-h-[44px] whitespace-nowrap"
            >
              {HOME2_FINAL_CTA.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      <Home2Footer />
    </section>
  );
}
