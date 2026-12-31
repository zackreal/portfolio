"use client";

import { useEffect, useRef, useState } from "react";
import HeroName from "@/components/hero-name";
import ProjectSymbol, { type SymbolName } from "@/components/symbols";
import type { Text } from "@/lib/content";
import type { PaperStorm } from "@/lib/paper-storm";
import { useLang, useTheme } from "@/lib/preferences";
import { site } from "@/lib/site";
import { ui } from "@/lib/ui-text";
import { REDUCED_MOTION } from "@/lib/use-media";

const piles: { id: SymbolName; name: string; kind: Text }[] = [
  { id: "bumi", name: "Bumi Charcoal", kind: ui.kindBumi },
  { id: "cleankilo", name: "CleanKilo", kind: ui.kindCleankilo },
  { id: "yieldpulse", name: "YieldPulse", kind: ui.kindYieldpulse },
  { id: "jurusanku", name: "JurusanKu", kind: ui.kindJurusanku },
];

/** Tumpukan dianggap selesai sedikit sebelum akhir guliran, supaya sempat dilihat. */
const SORTED_AT = 0.72;

/** `isOpen` bernilai true setelah layar sapaan pergi. */
export default function Hero({ isOpen }: { isOpen: boolean }) {
  const { t } = useLang();
  const { theme } = useTheme();
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const storm = useRef<PaperStorm | null>(null);
  const [phase, setPhase] = useState<"storm" | "sorting" | "sorted">("storm");

  useEffect(() => {
    const element = section.current;
    const target = canvas.current;
    if (!element || !target) return;
    let isGone = false;
    let cleanUp = () => {};

    async function load() {
      const [{ PaperStorm: Storm }] = await Promise.all([import("@/lib/paper-storm"), document.fonts.ready]);
      if (isGone) return;
      let scene: PaperStorm;
      try {
        scene = new Storm(target!, matchMedia(REDUCED_MOTION).matches, innerWidth < 768);
      } catch {
        // Tanpa WebGL, nama tetap tampil sebagai teks biasa.
        return;
      }
      storm.current = scene;

      const readScroll = () => {
        const travel = element!.offsetHeight - innerHeight;
        const progress = Math.max(0, Math.min(1, -element!.getBoundingClientRect().top / travel / SORTED_AT));
        scene.targetProgress = progress;
        element!.style.setProperty("--leave", Math.min(1, progress * 2.2).toFixed(3));
        setPhase(progress < 0.12 ? "storm" : progress < 0.85 ? "sorting" : "sorted");
        if (matchMedia(REDUCED_MOTION).matches) scene.renderOnce();
      };
      const move = (event: PointerEvent) => scene.movePointer(event.clientX, event.clientY);
      const blow = (event: PointerEvent) => {
        if ((event.target as Element).closest("a, button")) return;
        scene.movePointer(event.clientX, event.clientY);
        scene.blow();
      };
      const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? scene.start() : scene.stop()));
      // Kertas diberi tahu letak nama supaya terbang mengelilinginya.
      const measure = () => {
        scene.resize();
        const heading = name.current;
        // offsetLeft dan offsetTop menunjuk titik tengahnya, karena judul digeser -50% lewat CSS.
        if (heading) scene.setClearing(heading.offsetLeft, heading.offsetTop, heading.offsetWidth, heading.offsetHeight);
      };
      const sizes = new ResizeObserver(measure);
      visibility.observe(element!);
      sizes.observe(target!);
      if (name.current) sizes.observe(name.current);
      addEventListener("scroll", readScroll, { passive: true });
      element!.addEventListener("pointermove", move);
      element!.addEventListener("pointerdown", blow);
      readScroll();
      cleanUp = () => {
        visibility.disconnect();
        sizes.disconnect();
        removeEventListener("scroll", readScroll);
        element!.removeEventListener("pointermove", move);
        element!.removeEventListener("pointerdown", blow);
        scene.dispose();
        storm.current = null;
      };
    }

    load();
    return () => {
      isGone = true;
      cleanUp();
    };
  }, []);

  useEffect(() => {
    storm.current?.setTheme();
  }, [theme]);

  function tidyUp() {
    const element = section.current!;
    scrollTo({ top: element.offsetTop + (element.offsetHeight - innerHeight) * SORTED_AT, behavior: "smooth" });
  }

  return (
    <section id="home" ref={section} className="storm" data-phase={phase}>
      <div className="storm-view">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        <HeroName ref={name} isWriting={isOpen} />

        <div className="storm-intro wrap">
          <p className="max-w-[27em] text-lg leading-7 sm:text-xl sm:leading-8">{t(ui.heroText)}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <button type="button" onClick={tidyUp} className="button button-primary">{t(ui.tidyDesk)}</button>
            <a href="#contact" className="button button-outline">{t(ui.contactMe)}</a>
            <a href={site.resume} download className="plain-link">{t(ui.downloadCv)}</a>
          </div>
        </div>

        <div className="storm-piles" inert={phase !== "sorted"}>
          <p className="storm-done">{t(ui.deskDone)}</p>
          <ul>
            {piles.map((pile) => (
              <li key={pile.id}>
                <a href={`#${pile.id}`}>
                  <span className={`symbol-tile world world-${pile.id}`}><ProjectSymbol name={pile.id} /></span>
                  <span className="text-xl font-extrabold leading-6">{pile.name}<span className="block text-sm font-medium leading-5">{t(pile.kind)}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
