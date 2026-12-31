"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProjectSymbol from "@/components/symbols";
import { projects } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { BASE_PATH } from "@/lib/site";
import { ui } from "@/lib/ui-text";
import { useMedia } from "@/lib/use-media";

/** Lebar kipas dalam derajat, dan jumlah kartu yang terlihat sekaligus supaya labelnya tidak saling menutupi. */
const SPREAD = 58;
const WIDEST_STEP = 14.5;
const MOST_VISIBLE = 5;
const NARROW_STEP = 17;
const NARROW_VISIBLE = 3;

/**
 * Semua proyek sebagai kipas kartu. Isinya diambil dari `projects`, jadi proyek baru langsung ikut.
 * Kalau kartunya lebih banyak dari yang muat, kipasnya bisa diputar dengan digeser, tombol, atau Tab.
 */
export default function ProjectFan() {
  const { t } = useLang();
  const isNarrow = useMedia("(max-width: 767px)");
  const last = projects.length - 1;
  const [middle, setMiddle] = useState(Math.floor(last / 2));
  const [hovered, setHovered] = useState<number | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const drag = useRef({ start: 0, turn: 0, isDown: false, hasMoved: false });

  const visible = isNarrow ? NARROW_VISIBLE : MOST_VISIBLE;
  const canTurn = projects.length > visible;
  const step = isNarrow ? NARROW_STEP : Math.min(WIDEST_STEP, SPREAD / (Math.min(projects.length, visible) - 1 || 1));
  const center = canTurn ? middle : last / 2;
  const shown = hovered ?? (canTurn ? middle : null);
  const turnTo = (index: number) => setMiddle(Math.max(0, Math.min(last, index)));

  function hold(event: PointerEvent) {
    if (event.button === 0) drag.current = { start: event.clientX, turn: 0, isDown: true, hasMoved: false };
  }

  function pull(event: PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    if (!state.isDown) return;
    const moved = event.clientX - state.start;
    if (!state.hasMoved && Math.abs(moved) < 7) return;
    if (!state.hasMoved) {
      state.hasMoved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.held = "true";
    }
    const cardWidth = event.currentTarget.firstElementChild!.clientWidth;
    state.turn = moved / (cardWidth * (isNarrow ? 0.95 : 0.7));
    event.currentTarget.style.setProperty("--turn", String(canTurn ? state.turn : state.turn * 0.2));
  }

  function release() {
    const state = drag.current;
    if (!state.isDown) return;
    state.isDown = false;
    delete list.current!.dataset.held;
    list.current!.style.setProperty("--turn", "0");
    if (state.hasMoved && canTurn) turnTo(Math.round(middle - state.turn));
  }

  /** Klik yang muncul setelah menggeser tidak membuka proyek. */
  function ignoreAfterDrag(event: MouseEvent) {
    if (!drag.current.hasMoved) return;
    event.preventDefault();
    drag.current.hasMoved = false;
  }

  return (
    <>
      <p className="fan-text">{shown === null ? t(ui.fanHint) : t(projects[shown].tagline)}</p>
      <ul
        ref={list}
        className="fan"
        style={{ "--step": `${step}deg` } as CSSProperties}
        onPointerDown={hold}
        onPointerMove={pull}
        onPointerUp={release}
        onPointerCancel={release}
        onClickCapture={ignoreAfterDrag}
      >
        {projects.map((project, index) => (
          <li
            key={project.id}
            className="fan-card"
            data-hidden={canTurn && Math.abs(index - center) > (visible + 1) / 2}
            style={{ "--n": index - center, "--i": index } as CSSProperties}
          >
            <a
              href={`#${project.id}`}
              draggable={false}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(index)}
              onPointerLeave={() => setHovered(null)}
              onFocus={(event) => {
                if (!event.target.matches(":focus-visible")) return;
                turnTo(index);
                setHovered(index);
              }}
              onBlur={() => setHovered(null)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- situs statis, gambarnya sudah kecil dan berformat WebP */}
              <img src={`${BASE_PATH}/proyek/${project.id}-1.webp`} alt="" draggable={false} width={1440} height={900} loading="lazy" />
              <span className="flex items-center gap-3 px-1.5 pb-1 pt-2.5">
                <span className="symbol-tile"><ProjectSymbol name={project.symbol} className="size-6" /></span>
                <span className="min-w-0 text-lg font-extrabold leading-6">
                  {project.name}
                  <span className="block text-sm font-medium leading-5">{t(project.kind)}</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {canTurn && (
        <div className="fan-buttons">
          <button type="button" onClick={() => turnTo(middle - 1)} disabled={middle === 0} aria-label={t(ui.previousProject)}><ChevronLeft aria-hidden="true" /></button>
          <span className="tabular-nums">{middle + 1} / {projects.length}</span>
          <button type="button" onClick={() => turnTo(middle + 1)} disabled={middle === last} aria-label={t(ui.nextProject)}><ChevronRight aria-hidden="true" /></button>
        </div>
      )}
    </>
  );
}
