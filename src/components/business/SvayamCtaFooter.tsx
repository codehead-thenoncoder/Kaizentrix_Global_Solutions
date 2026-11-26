"use client";

import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { KGS_SVAYAM_DATA } from "./svayamBusinessData";
import { ensureGsapPlugins } from "./SvayamControllers";
import { FileText, MessageCircle } from "lucide-react";

export function SvayamCtaFooter() {
  const secRef = useRef<HTMLElement | null>(null);
  const { brand, hero } = KGS_SVAYAM_DATA;

  useLayoutEffect(() => {
    ensureGsapPlugins();
    const sec = secRef.current;
    if (!sec) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(sec.querySelectorAll(".cta__line > span"), {
        yPercent: 118,
        duration: 1.3,
        ease: "expo",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sec.querySelector(".cta__title")!,
          start: "top 84%",
          once: true,
        },
      });
      gsap.fromTo(
        sec.querySelector(".cta__light")!,
        { scale: 0.75, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top 80%",
            end: "top 10%",
            scrub: true,
          },
        }
      );
    }, sec);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="cta" data-theme="dark" ref={secRef}>
      <div className="cta__main">
        <div className="cta__light" aria-hidden="true" />
        <div className="wrap cta__inner">
          <p className="t-eyebrow" data-reveal="true">
            Discuss Your Needs
          </p>
          <h2 className="cta__title t-hero">
            <span className="cta__line">
              <span className="t-muted">Technology that moves</span>
            </span>
            <span className="cta__line">
              <span>businesses forward.</span>
            </span>
          </h2>
          <p className="t-intro cta__lede" data-reveal="true">
            Talk to our team about <strong>product development, cloud, security, AI or staffing</strong>. We will help you evaluate the practical next steps.
          </p>
          <div className="cta__actions" data-reveal="true">
            <Link className="btn btn--lg btn--light" href="/business/contact">
              <FileText className="w-5 h-5" />
              Discuss Your Requirements
            </Link>
            <a
              className="btn btn--lg btn--glass"
              href={brand.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Advisory
            </a>
          </div>
        </div>
      </div>

      {/* LIGHT EDITORIAL FOOTER WITH GIANT WATERMARK */}
      <footer className="footer">
        <div className="footer__frame">
          <div className="footer__top">
            <div className="footer__brand">
              <a
                href="#top"
                className="footer__mark"
                aria-label="Kaizentrix Global Solutions, back to top"
              >
                {brand.name}
                <span>{brand.subName}</span>
              </a>
              <p>
                {hero.title[0]}
                <br />
                {hero.title[1]}
              </p>
            </div>

            <nav className="footer__col" aria-label="Enterprise Suite">
              <p className="footer__h">Capabilities</p>
              <Link href="/business/services">Services &amp; Products</Link>
              <Link href="/business/talent">Talent &amp; Internships</Link>
              <Link href="/business/industries">Industries</Link>
              <Link href="/business/case-studies">Capability Briefs</Link>
              <Link href="/business/about">About KGS</Link>
            </nav>

            <div className="footer__col">
              <p className="footer__h">Connect</p>
              <a href={`mailto:${brand.email}`}>
                Email<span>{brand.email}</span>
              </a>
              <a
                href={brand.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp<span>{brand.whatsapp.display}</span>
              </a>
              <a href="tel:08023143355">
                Telephone<span>{brand.tel}</span>
              </a>
            </div>

            <div className="footer__col">
              <p className="footer__h">Bengaluru Office</p>
              <p>{brand.address}</p>
              <button
                type="button"
                className="footer__cta"
                data-contact="true"
              >
                Book Consultation
              </button>
            </div>
          </div>

          <div className="footer__legal">
            <span>© 2026 {brand.fullName}. All rights reserved.</span>
            <span>Products · People · Technology</span>
          </div>
        </div>

        <p className="footer__giant" aria-hidden="true">
          Kaizentrix
        </p>
      </footer>
    </section>
  );
}
