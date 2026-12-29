"use client";

/**
 * @file 3D Tilt Interactive Card Wrapper
 * @module src/components/interactive/InteractiveCard3D
 * @description Pointer-reactive 3D perspective wrapper for product and corporate showcase cards.
 */

import React, { useState, useRef, MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface InteractiveCard3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "blue" | "green" | "orange" | "cyan";
  depth?: number;
}

export const InteractiveCard3D: React.FC<InteractiveCard3DProps> = ({
  children,
  className,
  glowColor = "blue",
  depth = 12,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = ((y - centerY) / centerY) * -depth;
    const rotY = ((x - centerX) / centerX) * depth;

    setRotateX(rotX);
    setRotateY(rotY);

    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.22,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
  };

  const glowStyles = {
    blue: "hover:border-kgs-blue-500/50 hover:shadow-glow-blue",
    green: "hover:border-kgs-green/50 hover:shadow-glow-green",
    orange: "hover:border-kgs-orange/50 hover:shadow-glow-orange",
    cyan: "hover:border-kgs-cyan/50 hover:shadow-glow-cyan",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
      }}
      className="relative transition-all duration-200 ease-out"
    >
      <div
        style={{
          transform: isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`
            : "rotateX(0deg) rotateY(0deg) translateZ(0px)",
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative rounded-2xl bg-slate-900/90 border border-slate-800 transition-all duration-300 backdrop-blur-md overflow-hidden",
          glowStyles[glowColor],
          className
        )}
      >
        {/* ThreeUI-style Glare Reflection Overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: glarePosition.opacity,
            background: `radial-gradient(circle 320px at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 255, 255, 0.35), transparent 70%)`,
          }}
        />

        {/* Card Content with 3D depth */}
        <div style={{ transform: "translateZ(20px)" }} className="relative z-20">
          {children}
        </div>
      </div>
    </div>
  );
};
