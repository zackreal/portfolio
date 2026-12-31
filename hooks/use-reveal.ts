"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { REDUCED_MOTION } from "@/lib/use-media";

/** Urutan muncul, dibaca CSS sebagai jeda. */
export const order = (index: number) => ({ "--i": index }) as CSSProperties;

/**
 * Menandai elemen dengan `data-reveal`: "wait" sebelum terlihat, lalu "show" sekali saat masuk layar.
 * Gerakannya ditentukan kelas `reveal-*` di globals.css. Tanpa JavaScript, isinya langsung tampil.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia(REDUCED_MOTION).matches || element.getBoundingClientRect().top < innerHeight) return;
    element.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.reveal = "show";
        observer.disconnect();
      },
      // Batas atas dibuat sangat jauh, supaya isi yang terlewat saat digulir cepat tetap tampil.
      { rootMargin: "100000px 0px -16% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return ref;
}
