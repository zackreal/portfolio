"use client";

import { useState, useCallback } from "react";

interface TiltState {
  tiltStyle: { transform: string };
  handleMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  handleMouseLeave: () => void;
}

/**
 * 3D perspective tilt effect that responds to mouse position.
 * Creates a subtle rotateX/rotateY transform based on cursor position
 * relative to the element center.
 *
 * @param intensity - Rotation intensity in degrees (default: 10)
 */
export function useTilt(intensity: number = 10): TiltState {
  const [tiltStyle, setTiltStyle] = useState({
    transform: "rotateY(0deg) rotateX(0deg)",
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTiltStyle({
        transform: `rotateY(${px * intensity}deg) rotateX(${-py * intensity}deg) translateZ(0)`,
      });
    },
    [intensity]
  );

  const handleMouseLeave = useCallback(() => {
    setTiltStyle({ transform: "rotateY(0deg) rotateX(0deg)" });
  }, []);

  return { tiltStyle, handleMouseMove, handleMouseLeave };
}
