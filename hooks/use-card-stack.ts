"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MOTION } from "@/lib/use-media";

const WIDE_SCREEN = "(min-width: 1024px)";
const TOP = 80;
/** Tepi kartu sebelumnya yang tetap mengintip di atas tumpukan. */
const PEEK = 12;

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/**
 * Kartu proyek menempel saat digulir, lalu kartu berikutnya menumpuk di atasnya.
 * Di layar sempit kartu tidak menumpuk, hanya gambarnya yang ikut tegak saat masuk layar.
 */
export function useCardStack<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const stack = ref.current;
    if (!stack || matchMedia(REDUCED_MOTION).matches) return;
    const cards = [...stack.querySelectorAll<HTMLElement>(".stack-card")];
    const wide = matchMedia(WIDE_SCREEN);
    let frame = 0;

    const paint = () => {
      frame = 0;
      const stackBox = stack.getBoundingClientRect();
      if (stackBox.bottom < -innerHeight || stackBox.top > innerHeight * 2) return;
      // offsetTop tidak terpengaruh kemiringan kartu, jadi hasilnya stabil.
      const boxes = cards.map((card) => ({ top: stackBox.top + card.offsetTop, height: card.offsetHeight }));
      cards.forEach((card, index) => {
        const next = boxes[index + 1];
        const covered = next && wide.matches ? clamp(1 - (next.top - boxes[index].top) / boxes[index].height) : 0;
        card.style.setProperty("--covered", covered.toFixed(3));
        card.style.setProperty("--enter", clamp((innerHeight - boxes[index].top) / (innerHeight * 0.75)).toFixed(3));
      });
    };
    const requestPaint = () => {
      frame ||= requestAnimationFrame(paint);
    };
    const arrange = () => {
      cards.forEach((card) => card.style.removeProperty("min-height"));
      const tallest = Math.max(...cards.map((card) => card.offsetHeight));
      const top = Math.min(TOP, innerHeight - tallest - PEEK * cards.length);
      cards.forEach((card, index) => {
        if (!wide.matches) return card.style.removeProperty("top");
        card.style.minHeight = `${tallest}px`;
        card.style.top = `${top + index * PEEK}px`;
      });
      requestPaint();
    };

    stack.dataset.live = "true";
    arrange();
    let width = stack.offsetWidth;
    const sizes = new ResizeObserver(() => {
      if (stack.offsetWidth === width) return;
      width = stack.offsetWidth;
      arrange();
    });
    sizes.observe(stack);
    addEventListener("resize", arrange);
    addEventListener("scroll", requestPaint, { passive: true });
    return () => {
      sizes.disconnect();
      removeEventListener("resize", arrange);
      removeEventListener("scroll", requestPaint);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}
