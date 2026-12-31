"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import ImageZoom, { type ZoomHandle } from "@/components/image-zoom";
import type { Project } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { BASE_PATH } from "@/lib/site";
import { ui } from "@/lib/ui-text";

const imageUrl = (project: Project, index: number, suffix = "") => `${BASE_PATH}/proyek/${project.id}-${index + 1}${suffix}.webp`;
const SWIPE_DISTANCE = 50;
const MAX_TILT = 7;

/* eslint-disable @next/next/no-img-element -- situs statis, semua gambar sudah diperkecil dan berformat WebP */

/** Gambar aplikasi dalam bingkai browser. Bisa digeser, dimiringkan kursor, dan dibuka penuh saat diklik. */
export default function Screenshots({ project }: { project: Project }) {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const zoom = useRef<ZoomHandle>(null);
  const frame = useRef<HTMLButtonElement>(null);
  const swipe = useRef({ start: 0, isDown: false, hasMoved: false });
  const address = (project.demo ?? project.code).replace("https://", "").replace(/\/$/, "");
  const show = (index: number) => setActive(Math.max(0, Math.min(project.shots.length - 1, index)));

  function follow(event: PointerEvent<HTMLButtonElement>) {
    const { style } = event.currentTarget;
    if (swipe.current.isDown) {
      const moved = event.clientX - swipe.current.start;
      if (Math.abs(moved) > 6) swipe.current.hasMoved = true;
      if (swipe.current.hasMoved) {
        const isAtEnd = (moved > 0 && active === 0) || (moved < 0 && active === project.shots.length - 1);
        style.setProperty("--drag", `${isAtEnd ? moved * 0.25 : moved}px`);
      }
    }
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    style.setProperty("--tilt-x", `${(0.5 - y) * MAX_TILT}deg`);
    style.setProperty("--tilt-y", `${(x - 0.5) * MAX_TILT}deg`);
    style.setProperty("--cursor-x", `${x * 100}%`);
    style.setProperty("--cursor-y", `${y * 100}%`);
  }

  function hold(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    swipe.current = { start: event.clientX, isDown: true, hasMoved: false };
    event.currentTarget.dataset.held = "true";
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    const { style, dataset } = event.currentTarget;
    delete dataset.held;
    style.removeProperty("--drag");
    if (event.type === "pointerleave") {
      style.removeProperty("--tilt-x");
      style.removeProperty("--tilt-y");
    }
    if (!swipe.current.isDown) return;
    swipe.current.isDown = false;
    const moved = event.clientX - swipe.current.start;
    if (event.type !== "pointercancel" && Math.abs(moved) > SWIPE_DISTANCE) show(active + (moved < 0 ? 1 : -1));
  }

  function openZoom() {
    // Klik yang muncul setelah menggeser tidak dihitung sebagai klik.
    if (swipe.current.hasMoved) swipe.current.hasMoved = false;
    else zoom.current?.open(frame.current!.querySelector<HTMLElement>('[data-active="true"]'));
  }

  function handleKey(event: KeyboardEvent) {
    if (event.key === "ArrowRight") show(active + 1);
    else if (event.key === "ArrowLeft") show(active - 1);
    else {
      swipe.current.hasMoved = false;
      return;
    }
    event.preventDefault();
  }

  return (
    <div className="project-shots">
      <figure>
        <button
          ref={frame}
          type="button"
          onClick={openZoom}
          onKeyDown={handleKey}
          onPointerDown={hold}
          onPointerMove={follow}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
          aria-label={`${t(ui.zoomImage)}: ${t(project.shots[active])}`}
          className="browser"
        >
          <span className="browser-bar">{address}</span>
          <span className="browser-view">
            {project.shots.map((shot, index) => (
              <img
                key={shot.id}
                src={imageUrl(project, index)}
                alt={index === active ? `${project.name}. ${t(shot)}` : ""}
                aria-hidden={index !== active}
                draggable={false}
                width={1440}
                height={900}
                loading="lazy"
                data-active={index === active}
                style={{ "--side": index - active } as CSSProperties}
              />
            ))}
            <span aria-hidden="true" className="zoom-hint">{t(ui.zoomHint)}</span>
          </span>
        </button>
        <figcaption aria-live="polite" className="mt-4 font-semibold">{t(project.shots[active])}</figcaption>
      </figure>

      <ul className="mt-3 flex flex-wrap gap-2 md:gap-2.5">
        {project.shots.map((shot, index) => (
          <li key={shot.id}>
            <button type="button" onClick={() => show(index)} aria-pressed={index === active} aria-label={t(shot)} className="thumb">
              <img src={imageUrl(project, index, "-kecil")} alt="" width={320} height={200} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      <ImageZoom ref={zoom} src={imageUrl(project, active)} label={`${project.name}. ${t(project.shots[active])}`} />
    </div>
  );
}
