"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { KGS_SVAYAM_DATA } from "./svayamBusinessData";
import { lockScroll } from "./SvayamControllers";
import { FileText, MessageCircle, Linkedin } from "lucide-react";

export function SvayamContactSheet() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleTriggerClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-contact]")) {
        e.preventDefault();
        if (!dialog.open) {
          dialog.showModal();
          lockScroll(true);
        }
      }
    };

    const handleClose = () => lockScroll(false);

    const handleBackdropClick = (e: MouseEvent) => {
      if (e.target === dialog) {
        dialog.close();
      }
    };

    document.addEventListener("click", handleTriggerClick);
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleBackdropClick);

    return () => {
      document.removeEventListener("click", handleTriggerClick);
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, []);

  return (
    <dialog
      className="sheet"
      ref={dialogRef}
      aria-labelledby="sheet-title"
    >
      <div className="sheet__panel">
        <button
          type="button"
          className="sheet__close"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <p className="sheet__eyebrow">Enterprise Advisory Desk</p>
        <h2 className="sheet__title" id="sheet-title">
          Request a <strong>Project Proposal</strong>.
        </h2>
        <p className="sheet__sub">
          We’ll review your software, cloud posture, cybersecurity, AI Gateway, or staffing scope and follow up promptly.
        </p>

        <div className="sheet__options">
          <Link
            href="/business/contact"
            className="sheet__opt"
            onClick={() => dialogRef.current?.close()}
          >
            <span className="sheet__icon sheet__icon--sow">
              <FileText className="w-5 h-5" />
            </span>
            <span className="sheet__text">
              <strong>Build RFP / SOW Online</strong>
              <span>Submit technical brief & timeline</span>
            </span>
            <span className="sheet__arrow" aria-hidden="true" />
          </Link>

          <a
            className="sheet__opt"
            href={KGS_SVAYAM_DATA.brand.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sheet__icon sheet__icon--wa">
              <MessageCircle className="w-5 h-5" />
            </span>
            <span className="sheet__text">
              <strong>WhatsApp Solutions Desk</strong>
              <span>{KGS_SVAYAM_DATA.brand.whatsapp.display}</span>
            </span>
            <span className="sheet__arrow" aria-hidden="true" />
          </a>

          <a
            className="sheet__opt"
            href={KGS_SVAYAM_DATA.brand.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sheet__icon sheet__icon--li">
              <Linkedin className="w-5 h-5" />
            </span>
            <span className="sheet__text">
              <strong>Connect on LinkedIn</strong>
              <span>@{KGS_SVAYAM_DATA.brand.linkedin.handle}</span>
            </span>
            <span className="sheet__arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </dialog>
  );
}
