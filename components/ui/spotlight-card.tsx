"use client";

import React from "react";
import { useSpotlight } from "@/hooks/use-spotlight";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  /** Glow color — defaults to subtle white */
  glowColor?: string;
  /** Glow radius in px — defaults to 500 */
  glowRadius?: number;
}

/**
 * Card wrapper with cursor-following radial gradient glow effect.
 * Based on the SpotlightCard pattern from arsaludin.my.id reference.
 *
 * The glow only appears on hover and smoothly tracks the mouse.
 */
export default function SpotlightCard({
  children,
  className = "",
  glowColor = "rgba(255,255,255,0.08)",
  glowRadius = 500,
}: SpotlightCardProps) {
  const { containerRef, position, opacity, spotlightProps } = useSpotlight();

  return (
    <div
      ref={containerRef}
      {...spotlightProps}
      className={cn("relative", className)}
    >
      {/* Spotlight glow overlay */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 rounded-[28px] overflow-hidden"
        style={{
          opacity,
          background: `radial-gradient(${glowRadius}px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
