"use client";

/**
 * @file Illustrated Kaizen Guide Character
 * @module src/components/character/KaizenCharacter
 * @description Interactive SVG mascot component used in Student Portal guides and PreloaderModal.
 */

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export type CharacterPose = "wave" | "point" | "code" | "celebrate" | "think";

interface KaizenCharacterProps {
  pose?: CharacterPose;
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  speechText?: string;
  className?: string;
  interactive?: boolean;
  onCharacterClick?: () => void;
}

export const KaizenCharacter: React.FC<KaizenCharacterProps> = ({
  pose = "wave",
  size = "md",
  speechText,
  className,
  interactive = true,
  onCharacterClick,
}) => {
  const [isWinking, setIsWinking] = useState(false);
  const [bounce, setBounce] = useState(false);

  const sizeClasses = {
    sm: "w-24 h-28",
    md: "w-36 h-44",
    lg: "w-52 h-64",
    xl: "w-72 h-84",
    hero: "w-80 h-96 sm:w-96 sm:h-[420px]",
  };

  const handlePoke = () => {
    if (!interactive) return;
    setIsWinking(true);
    setBounce(true);
    setTimeout(() => setIsWinking(false), 900);
    setTimeout(() => setBounce(false), 600);
    if (onCharacterClick) onCharacterClick();
  };

  return (
    <div className={cn("relative inline-flex flex-col items-center select-none group", className)}>
      {/* Speech Bubble (Optional) */}
      {speechText && (
        <div className="mb-3 max-w-xs animate-bounce-subtle z-20">
          <div className="relative bg-white dark:bg-slate-900 border-2 border-kgs-blue-500/80 rounded-2xl px-4 py-2.5 shadow-xl shadow-kgs-blue-500/10 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium leading-relaxed text-center">
            {speechText}
            {/* Bubble arrow pointing down */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-slate-900 border-r-2 border-b-2 border-kgs-blue-500/80 rotate-45" />
          </div>
        </div>
      )}

      {/* SVG Character */}
      <div
        onClick={handlePoke}
        className={cn(
          "relative transition-transform duration-300 cursor-pointer",
          sizeClasses[size],
          bounce ? "-translate-y-3 scale-105" : "hover:-translate-y-1.5 hover:scale-102",
          "animate-float"
        )}
        title={interactive ? "Click Kaizen to interact!" : undefined}
      >
        {/* Glow ambient behind character */}
        <div className="absolute inset-0 bg-gradient-to-tr from-kgs-blue-500/25 via-kgs-cyan-500/20 to-kgs-green-glow/20 rounded-full blur-2xl -z-10 group-hover:blur-3xl transition-all duration-500" />

        <svg
          viewBox="0 0 200 240"
          className="w-full h-full drop-shadow-2xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="bodyGrad" x1="50" y1="90" x2="150" y2="210" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1266BE" />
              <stop offset="0.6" stopColor="#0B4B96" />
              <stop offset="1" stopColor="#0A2C5C" />
            </linearGradient>

            <linearGradient id="visorGrad" x1="60" y1="40" x2="140" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0F172A" />
              <stop offset="0.7" stopColor="#1E293B" />
              <stop offset="1" stopColor="#0EA5E9" />
            </linearGradient>

            <linearGradient id="glowG" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#22C55E" />
              <stop offset="1" stopColor="#00E5FF" />
            </linearGradient>

            <linearGradient id="orangeAccent" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#F97316" />
              <stop offset="1" stopColor="#EA580C" />
            </linearGradient>

            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* === SHADOW === */}
          <ellipse cx="100" cy="228" rx="48" ry="8" fill="rgba(0,0,0,0.25)" className="animate-pulse-slow" />

          {/* === FEET / BOOTS === */}
          <g id="feet">
            {/* Left Boot */}
            <path
              d="M72 195 L65 220 Q65 224 75 224 L90 224 Q95 224 93 218 L88 195 Z"
              fill="#0F172A"
              stroke="#0284C7"
              strokeWidth="2"
            />
            <path d="M68 221 L90 221" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" />

            {/* Right Boot */}
            <path
              d="M112 195 L107 218 Q105 224 110 224 L125 224 Q135 224 135 220 L128 195 Z"
              fill="#0F172A"
              stroke="#0284C7"
              strokeWidth="2"
            />
            <path d="M110 221 L132 221" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* === BODY / TORSO === */}
          <g id="torso">
            {/* Tech Hoodie / Jacket */}
            <path
              d="M62 108 C62 95, 138 95, 138 108 L142 192 C142 198, 58 198, 58 192 Z"
              fill="url(#bodyGrad)"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />

            {/* Orange Side Racing Stripes */}
            <path d="M66 116 L63 186" stroke="url(#orangeAccent)" strokeWidth="4" strokeLinecap="round" />
            <path d="M134 116 L137 186" stroke="url(#orangeAccent)" strokeWidth="4" strokeLinecap="round" />

            {/* Tech Chest Armor Plate */}
            <path
              d="M78 116 L122 116 L118 152 L82 152 Z"
              fill="#0B132B"
              stroke="#1D4ED8"
              strokeWidth="2"
              rx="4"
            />

            {/* KGS Infinity Loop Chest Badge */}
            <path
              d="M90 134 C85 128, 80 134, 85 140 C92 148, 108 126, 115 134 C120 140, 115 146, 110 140"
              stroke="#00E5FF"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#neonGlow)"
            />
            {/* Green Arrow Accent on Loop */}
            <path d="M114 130 L118 126 L120 132" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* === ARMS & POSES === */}
          {pose === "wave" && (
            <g id="arms-wave">
              {/* Left Arm Resting / Balanced */}
              <path
                d="M62 115 Q45 145 52 170"
                stroke="#1266BE"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="52" cy="172" r="7" fill="#F8FAFC" stroke="#0EA5E9" strokeWidth="2" />

              {/* Right Arm Waving Up */}
              <path
                d="M138 115 Q165 95 165 65"
                stroke="#1266BE"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
                className="animate-pulse"
              />
              {/* Waving Hand with Glow */}
              <circle cx="165" cy="62" r="9" fill="#F8FAFC" stroke="#00E5FF" strokeWidth="2" />
              {/* Holographic wave ripples */}
              <path d="M176 52 Q182 62 176 72" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
              <path d="M182 46 Q190 62 182 78" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
            </g>
          )}

          {pose === "point" && (
            <g id="arms-point">
              {/* Left Arm on Hip */}
              <path
                d="M62 118 Q42 140 56 160"
                stroke="#1266BE"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="56" cy="162" r="7" fill="#F8FAFC" stroke="#0EA5E9" strokeWidth="2" />

              {/* Right Arm Pointing Forward/Right */}
              <path
                d="M138 118 L180 120"
                stroke="#1266BE"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="182" cy="120" r="8" fill="#F8FAFC" stroke="#F97316" strokeWidth="2" />
              {/* Energy Beam / Guidance Arrow */}
              <path d="M188 120 L200 120 M195 115 L200 120 L195 125" stroke="#F97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}

          {pose === "code" && (
            <g id="arms-code">
              {/* Arms holding floating holographic code tablet */}
              <path d="M62 118 Q68 152 82 155" stroke="#1266BE" strokeWidth="12" strokeLinecap="round" fill="none" />
              <path d="M138 118 Q132 152 118 155" stroke="#1266BE" strokeWidth="12" strokeLinecap="round" fill="none" />

              {/* Floating Hologram Code Window */}
              <rect x="75" y="145" width="50" height="32" rx="4" fill="rgba(15, 23, 42, 0.9)" stroke="#00E5FF" strokeWidth="1.5" filter="url(#neonGlow)" />
              <line x1="80" y1="152" x2="110" y2="152" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
              <line x1="80" y1="158" x2="118" y2="158" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
              <line x1="80" y1="164" x2="102" y2="164" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
              <line x1="80" y1="170" x2="94" y2="170" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {pose === "celebrate" && (
            <g id="arms-celebrate">
              {/* Both Arms Raised High */}
              <path d="M62 115 Q35 85 45 55" stroke="#1266BE" strokeWidth="12" strokeLinecap="round" fill="none" />
              <circle cx="45" cy="52" r="8" fill="#F8FAFC" stroke="#22C55E" strokeWidth="2" />

              <path d="M138 115 Q165 85 155 55" stroke="#1266BE" strokeWidth="12" strokeLinecap="round" fill="none" />
              <circle cx="155" cy="52" r="8" fill="#F8FAFC" stroke="#22C55E" strokeWidth="2" />

              {/* Victory Sparkles / Confetti */}
              <polygon points="30,35 34,42 42,42 35,47 38,54 30,50 22,54 25,47 18,42 26,42" fill="#FACC15" />
              <polygon points="170,35 174,42 182,42 175,47 178,54 170,50 162,54 165,47 158,42 166,42" fill="#FACC15" />
            </g>
          )}

          {pose === "think" && (
            <g id="arms-think">
              {/* Left Arm crossed */}
              <path d="M62 120 Q80 150 100 150" stroke="#1266BE" strokeWidth="11" strokeLinecap="round" fill="none" />
              {/* Right Arm to chin */}
              <path d="M138 120 Q130 110 114 92" stroke="#1266BE" strokeWidth="11" strokeLinecap="round" fill="none" />
              <circle cx="112" cy="90" r="7" fill="#F8FAFC" stroke="#00E5FF" strokeWidth="2" />

              {/* Idea Hologram Bulb */}
              <g transform="translate(145, 30)">
                <circle cx="12" cy="12" r="10" fill="rgba(250, 204, 21, 0.2)" stroke="#FACC15" strokeWidth="2" />
                <path d="M12 7 L12 17 M7 12 L17 12" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
              </g>
            </g>
          )}

          {/* === HEAD & HELMET === */}
          <g id="head">
            {/* White/Silver Tech Helmet */}
            <circle cx="100" cy="58" r="44" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

            {/* Helmet Earphone Sensors (Left & Right) */}
            <rect x="52" y="46" width="8" height="24" rx="4" fill="#0B132B" stroke="#0EA5E9" strokeWidth="1.5" />
            <rect x="140" y="46" width="8" height="24" rx="4" fill="#0B132B" stroke="#0EA5E9" strokeWidth="1.5" />

            {/* Glowing Headset Mic */}
            <path d="M54 64 Q50 82 72 84" stroke="#0B132B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="74" cy="84" r="3.5" fill="#22C55E" filter="url(#neonGlow)" />

            {/* Curved Visor Screen */}
            <rect x="65" y="36" width="70" height="44" rx="14" fill="url(#visorGrad)" stroke="#38BDF8" strokeWidth="1.5" />

            {/* Expressive Visor Eyes */}
            {isWinking ? (
              // Winking playful expression
              <g id="eyes-wink">
                <path d="M78 58 Q85 50 92 58" stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" fill="none" />
                <circle cx="116" cy="56" r="6" fill="#00E5FF" filter="url(#neonGlow)" />
                <circle cx="118" cy="54" r="2" fill="#FFFFFF" />
              </g>
            ) : pose === "celebrate" ? (
              // Happy squinting star eyes
              <g id="eyes-happy">
                <path d="M76 56 Q84 48 92 56" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" fill="none" filter="url(#neonGlow)" />
                <path d="M108 56 Q116 48 124 56" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" fill="none" filter="url(#neonGlow)" />
              </g>
            ) : (
              // Standard wide, curious anime-tech eyes
              <g id="eyes-normal">
                {/* Left Eye */}
                <ellipse cx="84" cy="56" rx="6" ry="8" fill="#00E5FF" filter="url(#neonGlow)" />
                <circle cx="86" cy="53" r="2.5" fill="#FFFFFF" />

                {/* Right Eye */}
                <ellipse cx="116" cy="56" rx="6" ry="8" fill="#00E5FF" filter="url(#neonGlow)" />
                <circle cx="118" cy="53" r="2.5" fill="#FFFFFF" />

                {/* Friendly Smile line on visor */}
                <path d="M96 68 Q100 72 104 68" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </g>
            )}

            {/* Visor Glare Reflex */}
            <path d="M72 40 L92 40 Q78 48 70 56 Z" fill="rgba(255,255,255,0.18)" />
          </g>
        </svg>
      </div>

      {/* Role Badge under mascot */}
      <div className="mt-2 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-kgs-blue-500/10 text-kgs-blue-600 dark:text-kgs-cyan-light border border-kgs-blue-500/20 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-kgs-green animate-ping" />
          KAIZEN • KGS MENTOR BOT
        </span>
      </div>
    </div>
  );
};
