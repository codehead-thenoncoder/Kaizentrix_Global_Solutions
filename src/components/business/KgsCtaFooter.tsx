"use client";

/**
 * @file Business Portal CTA Banner & Footer
 * @module src/components/business/KgsCtaFooter
 * @description Closing enterprise call-to-action paired with sitemap links and InteractiveGiantWordmark.
 */

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Globe, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { KGS_BUSINESS_DATA } from "./kgsBusinessData";
import { InteractiveGiantWordmark } from "@/components/layout/InteractiveGiantWordmark";

export function BusinessFooter() {
  const { brand } = KGS_BUSINESS_DATA;
  const pathname = usePathname();
  const isHome = pathname === "/business";

  const logoBadge = (
    <Image
      src="/images/kgs-logo-mark.png"
      alt="Kaizentrix Global Solutions"
      width={140}
      height={80}
      className="h-14 sm:h-16 w-auto object-contain"
    />
  );

  const logoWrapClass =
    "inline-flex items-center rounded-2xl bg-white px-5 py-2.5 shadow-[0_12px_30px_-6px_rgba(255,255,255,0.22)] ring-1 ring-white/40 transition-transform duration-300 hover:scale-[1.03]";

  return (
    <footer className="footer" aria-label="Kaizentrix Global Solutions footer">
      <div className="footer__frame">
        <div className="footer__top">
          <div className="footer__brand">
            {isHome ? (
              <a
                href="#top"
                className={logoWrapClass}
                aria-label="Kaizentrix Global Solutions Business"
              >
                {logoBadge}
              </a>
            ) : (
              <Link
                href="/business"
                className={logoWrapClass}
                aria-label="Kaizentrix Global Solutions Business"
              >
                {logoBadge}
              </Link>
            )}
            <p>
              <span className="footer__tagline">{brand.tagline}</span>
              <span className="footer__brand-description">
                Product engineering, cloud, security, AI &amp; data systems, and
                industry-ready technology talent from Bengaluru.
              </span>
            </p>
          </div>

          <div className="footer__col">
            <p className="footer__h">Enterprise Portal</p>
            <Link href={isHome ? "#how" : "/business#how"}>Core &amp; Other Competencies</Link>
            <Link href={isHome ? "#work" : "/business#work"}>Software Platforms</Link>
            <Link href="/business/services">Technology Services</Link>
            <Link href="/business/products">Product Showcases</Link>
            <Link href="/business/industries">Industries</Link>
            <Link href="/business/about">About KGS</Link>
          </div>

          <div className="footer__col">
            <p className="footer__h">Contact Bengaluru HQ</p>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <a href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}>
              {brand.phone}
              <span>Tel: {brand.landline}</span>
            </a>
            <p>{brand.hours}</p>
            <button
              type="button"
              className="footer__cta cursor-pointer"
              data-contact="true"
            >
              Discuss Requirements
            </button>
          </div>

          <div className="flex flex-col items-start gap-3">
            <p className="footer__h">Connect &amp; Social</p>
            <div className="flex flex-col gap-2.5 pt-0.5">
              <a
                href={brand.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[13px] text-[rgba(247,245,240,0.82)] hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#1266BE] flex items-center justify-center transition-colors shrink-0">
                  <Linkedin className="w-4 h-4 text-white" />
                </span>
                <span className="group-hover:underline">LinkedIn</span>
              </a>

              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[13px] text-[rgba(247,245,240,0.82)] hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#1266BE] flex items-center justify-center transition-colors shrink-0">
                  <Instagram className="w-4 h-4 text-white" />
                </span>
                <span className="group-hover:underline">Instagram</span>
              </a>

              <a
                href={brand.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[13px] text-[rgba(247,245,240,0.82)] hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#4E8A18] flex items-center justify-center transition-colors shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" />
                </span>
                <span className="group-hover:underline">WhatsApp</span>
              </a>

              <a
                href={`https://${brand.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[13px] text-[rgba(247,245,240,0.82)] hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#1266BE] flex items-center justify-center transition-colors shrink-0">
                  <Globe className="w-4 h-4 text-white" />
                </span>
                <span className="group-hover:underline">{brand.domain}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer__legal pb-6">
          <p>{brand.name} Private Limited · {brand.address}</p>
          <p>{brand.domain}</p>
        </div>
      </div>

      <InteractiveGiantWordmark />
    </footer>
  );
}

export function KgsCtaFooter() {
  const { finalCta } = KGS_BUSINESS_DATA;

  return (
    <section
      id="contact"
      className="cta"
      data-theme="deep"
      aria-labelledby="cta-title"
    >
      {/* SECTION 05 - FINAL CTA */}
      <div className="cta__main">
        <div className="cta__light" aria-hidden="true" />
        <div className="cta__orbit cta__orbit--outer" aria-hidden="true" />
        <div className="cta__orbit cta__orbit--inner" aria-hidden="true" />
        <div className="wrap cta__inner">
          <p className="t-eyebrow" data-reveal="">
            {finalCta.eyebrow}
          </p>

          <h2 className="t-hero cta__title" id="cta-title" data-reveal="">
            <span className="cta__line">
              <span>{finalCta.title[0]}</span>
            </span>
            <span className="cta__line">
              <span className="cta__tagline-accent">{finalCta.title[1]}</span>
            </span>
          </h2>

          <div className="cta__pillars" data-reveal="" aria-label="Core and supporting competencies">
            <span>Software &amp; Products</span>
            <span>Data &amp; AI / ML</span>
            <span>Cloud &amp; DevOps</span>
            <span>Cybersecurity</span>
            <span>IT Infrastructure &amp; Consulting</span>
          </div>

          <p className="t-intro cta__lede" data-reveal="">
            {finalCta.sub}
          </p>

          <div className="cta__actions" data-reveal="">
            <button type="button" className="btn btn--lg" data-contact="true">
              <span>{finalCta.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <Link href={finalCta.secondaryCta.href} className="btn btn--lg btn--glass">
              {finalCta.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      {/* EDITORIAL FOOTER */}
      <BusinessFooter />
    </section>
  );
}
