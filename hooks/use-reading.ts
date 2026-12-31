"use client";

import { useEffect, useState, type RefObject } from "react";

/** Bagian dianggap sedang dibaca saat tepinya melewati garis ini, dihitung dari atas layar. */
const READING_LINE = 0.42;
const COMPACT_AFTER = 90;

/**
 * Memantau bagian yang sedang dibaca. Kemajuannya ditulis langsung ke `--read` milik `marker`,
 * supaya React tidak perlu menggambar ulang di setiap guliran.
 */
export function useReading(ids: string[], marker: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const key = ids.join();

  useEffect(() => {
    const sections = key.split(",").map((id) => document.getElementById(id));
    let frame = 0;
    const read = () => {
      frame = 0;
      setIsCompact(scrollY > COMPACT_AFTER);
      const line = innerHeight * READING_LINE;
      const tops = sections.map((section) => section?.getBoundingClientRect().top ?? Infinity);
      const index = tops.findLastIndex((top) => top <= line);
      setActive(index === -1 ? null : sections[index]!.id);
      if (index === -1) return;
      const end = tops[index + 1] ?? document.documentElement.getBoundingClientRect().bottom - innerHeight * (1 - READING_LINE);
      const progress = (line - tops[index]) / Math.max(1, end - tops[index]);
      marker.current?.style.setProperty("--read", Math.max(0, Math.min(1, progress)).toFixed(3));
    };
    const request = () => {
      frame ||= requestAnimationFrame(read);
    };
    request();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => {
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, [key, marker]);

  return { active, isCompact };
}
