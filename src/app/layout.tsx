/**
 * @file Next.js Root App Layout & Metadata
 * @module src/app/layout
 * @description Root document shell, font imports, metadata, and global styles.
 */

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaizentrix Global Solutions (KGS) | Continuous Innovation, Global Impact",
  description:
    "Official digital platform of Kaizentrix Global Solutions Pvt. Ltd. (KGS). Dedicated student learning portal with CWDP & CSAP programs, enterprise business portal, and global IT technology services.",
  keywords: [
    "Kaizentrix Global Solutions",
    "KGS",
    "CWDP",
    "CSAP",
    "Corporate Workforce Development Program",
    "Corporate Skill Accelerator Program",
    "IT Staffing Bengaluru",
    "WMS Warehouse Management",
    "Kaizen Defense",
    "AI Gateway",
    "Cloud Posture Assessment",
  ],
  authors: [{ name: "Kaizentrix Global Solutions" }],
  icons: {
    icon: "/images/kgs_logo_transparent.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
