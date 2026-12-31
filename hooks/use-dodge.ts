"use client";

import { useRef, type PointerEvent, type RefObject } from "react";

const REACH = 130;

/** Huruf berkelas `letter` di dalam `root` menghindar saat kursor mendekat. */
export function useDodge(root: RefObject<HTMLElement | null>) {
  const letters = useRef<{ element: HTMLElement; x: number; y: number }[]>([]);
  return {
    onPointerEnter() {
      letters.current = [...root.current!.querySelectorAll<HTMLElement>(".letter")].map((element) => {
        const box = element.getBoundingClientRect();
        return { element, x: box.left + box.width / 2, y: box.top + box.height / 2 };
      });
    },
    onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      letters.current.forEach(({ element, x, y }) => {
        const distance = Math.hypot(event.clientX - x, event.clientY - y);
        element.style.setProperty("--near", Math.max(0, 1 - distance / REACH).toFixed(2));
      });
    },
    onPointerLeave() {
      letters.current.forEach(({ element }) => element.style.removeProperty("--near"));
    },
  };
}
