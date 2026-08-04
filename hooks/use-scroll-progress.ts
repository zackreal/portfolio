"use client";

import { useState, useEffect } from "react";

interface ScrollState {
  scrollProgress: number;
  scrolledNav: boolean;
  showToTop: boolean;
  activeNav: string;
}

const SECTIONS = ["home", "about", "experience", "projects", "testimonials", "contact"];

/**
 * Tracks scroll position for:
 * - Top progress bar percentage
 * - Navbar scrolled state (glass effect trigger)
 * - Back-to-top button visibility
 * - Active section detection for nav highlighting
 */
export function useScrollProgress(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrollProgress: 0,
    scrolledNav: false,
    showToTop: false,
    activeNav: "home",
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      // Find active section
      let currentSection = "home";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop - 140;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            currentSection = sec;
            break;
          }
        }
      }

      setState({
        scrollProgress: progress,
        scrolledNav: scrollY > 12,
        showToTop: scrollY > 500,
        activeNav: currentSection,
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return state;
}
