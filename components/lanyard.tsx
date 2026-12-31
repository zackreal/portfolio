"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { REDUCED_MOTION } from "@/lib/use-media";

const GRAVITY = 42;
const FRICTION = 1.5;
const PULL_BACK = 190;
const MAX_ANGLE = 1.2;
const MAX_STRETCH = 80;

/** Kartu di ujung tali. Bisa ditarik dan dilempar, lalu berayun seperti bandul sampai diam. */
export default function Lanyard({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const swing = useRef({ angle: 0, speed: 0, stretch: 0, stretchSpeed: 0, frame: 0, time: 0 });
  const grab = useRef<{ angle: number; distance: number } | null>(null);
  const wake = useRef(() => {});

  useEffect(() => {
    const element = root.current;
    if (!element || matchMedia(REDUCED_MOTION).matches) return;
    const state = swing.current;

    const draw = () => {
      element.style.setProperty("--swing", `${state.angle}rad`);
      element.style.setProperty("--stretch", `${state.stretch}px`);
    };
    const tick = (now: number) => {
      const seconds = Math.min((now - state.time) / 1000, 0.032);
      state.time = now;
      if (!grab.current) {
        state.speed += (-GRAVITY * Math.sin(state.angle) - FRICTION * state.speed) * seconds;
        state.angle += state.speed * seconds;
        state.stretchSpeed += (-PULL_BACK * state.stretch - 9 * state.stretchSpeed) * seconds;
        state.stretch += state.stretchSpeed * seconds;
      }
      const isStill = !grab.current && Math.abs(state.angle) + Math.abs(state.speed) < 0.004 && Math.abs(state.stretch) < 0.2;
      if (isStill) {
        state.angle = state.speed = state.stretch = state.stretchSpeed = state.frame = 0;
        draw();
        return;
      }
      draw();
      state.frame = requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (state.frame) return;
      state.time = performance.now();
      state.frame = requestAnimationFrame(tick);
    };

    let lastScroll = scrollY;
    let isVisible = false;
    let hasEntered = false;
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      lastScroll = scrollY;
      if (!isVisible || hasEntered) return;
      hasEntered = true;
      state.speed = 2.2;
      wake.current();
    }, { threshold: 0.3 });
    const handleScroll = () => {
      const moved = Math.max(-60, Math.min(60, scrollY - lastScroll));
      lastScroll = scrollY;
      if (!isVisible || grab.current) return;
      state.speed += moved * 0.006 * (state.speed < 0 ? -1 : 1);
      state.speed = Math.max(-4, Math.min(4, state.speed));
      wake.current();
    };
    observer.observe(element);
    addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    };
  }, []);

  function locate(event: PointerEvent) {
    const box = root.current!.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - box.top;
    return { angle: Math.atan2(-x, Math.max(y, 40)), distance: Math.hypot(x, y) };
  }

  function hold(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || matchMedia(REDUCED_MOTION).matches) return;
    const point = locate(event);
    const { angle, stretch } = swing.current;
    grab.current = { angle: point.angle - angle, distance: point.distance - stretch };
    event.currentTarget.setPointerCapture(event.pointerId);
    wake.current();
  }

  function pull(event: PointerEvent) {
    if (!grab.current) return;
    const point = locate(event);
    const state = swing.current;
    const angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, point.angle - grab.current.angle));
    state.speed = state.speed * 0.6 + (angle - state.angle) * 60 * 0.4;
    state.angle = angle;
    state.stretch = Math.max(-20, Math.min(MAX_STRETCH, (point.distance - grab.current.distance) * 0.6));
  }

  function release() {
    if (!grab.current) return;
    grab.current = null;
    swing.current.speed = Math.max(-9, Math.min(9, swing.current.speed));
    wake.current();
  }

  return (
    <div ref={root} className="lanyard">
      <div className="lanyard-swing">
        <span aria-hidden="true" className="lanyard-strap" />
        <div onPointerDown={hold} onPointerMove={pull} onPointerUp={release} onPointerCancel={release} className="lanyard-card">{children}</div>
      </div>
    </div>
  );
}
