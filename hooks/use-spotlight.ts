"use client";

import { useRef, useState, useCallback } from "react";

interface SpotlightState {
  containerRef: React.RefObject<HTMLDivElement | null>;
  position: { x: number; y: number };
  opacity: number;
  spotlightProps: {
    onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
  };
}

/**
 * Cursor-tracking spotlight glow effect for cards.
 * Renders a radial gradient that follows the mouse position.
 *
 * Usage:
 * ```tsx
 * const spotlight = useSpotlight();
 * <div ref={spotlight.containerRef} {...spotlight.spotlightProps}>
 *   <div style={{
 *     opacity: spotlight.opacity,
 *     background: `radial-gradient(500px circle at ${spotlight.position.x}px ${spotlight.position.y}px, rgba(255,255,255,0.08), transparent 40%)`
 *   }} />
 *   {children}
 * </div>
 * ```
 */
export function useSpotlight(): SpotlightState {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    },
    []
  );

  const handleMouseEnter = useCallback(() => setOpacity(1), []);
  const handleMouseLeave = useCallback(() => setOpacity(0), []);

  return {
    containerRef,
    position,
    opacity,
    spotlightProps: {
      onMouseMove: handleMouseMove,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
    },
  };
}
