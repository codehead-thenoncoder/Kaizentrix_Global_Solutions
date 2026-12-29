/**
 * @file Business Portal Alternate Layout (/business/home-2)
 * @module src/app/business/home-2/layout
 * @description Font and route metadata layout for the alternate Home 2 experience.
 */

import React from "react";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-h2-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-h2-mono",
  display: "swap",
});

export default function Home2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      {children}
    </div>
  );
}
