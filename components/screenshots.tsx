"use client";

import { useRef, useState } from "react";
import ImageZoom from "@/components/image-zoom";
import type { Project } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { BASE_PATH } from "@/lib/site";
import { ui } from "@/lib/ui-text";

const imageUrl = (project: Project, index: number, suffix = "") => `${BASE_PATH}/proyek/${project.id}-${index + 1}${suffix}.webp`;

/* eslint-disable @next/next/no-img-element -- situs statis, semua gambar sudah diperkecil dan berformat WebP */

/** Gambar aplikasi dalam bingkai browser, dengan gambar kecil untuk berpindah dan tampilan penuh saat diklik. */
export default function Screenshots({ project }: { project: Project }) {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const zoom = useRef<HTMLDialogElement>(null);
  const address = (project.demo ?? project.code).replace("https://", "").replace(/\/$/, "");

  return (
    <div className="project-shots">
      <figure>
        <button type="button" onClick={() => zoom.current?.showModal()} aria-label={`${t(ui.zoomImage)}: ${t(project.shots[active])}`} className="browser">
          <span className="browser-bar">{address}</span>
          <span className="browser-view">
            {project.shots.map((shot, index) => (
              <img
                key={shot.id}
                src={imageUrl(project, index)}
                alt={index === active ? `${project.name}. ${t(shot)}` : ""}
                aria-hidden={index !== active}
                width={1440}
                height={900}
                loading="lazy"
                data-active={index === active}
              />
            ))}
          </span>
        </button>
        <figcaption aria-live="polite" className="mt-4 font-semibold">{t(project.shots[active])}</figcaption>
      </figure>

      <ul className="mt-3 flex flex-wrap gap-2 md:gap-2.5">
        {project.shots.map((shot, index) => (
          <li key={shot.id}>
            <button type="button" onClick={() => setActive(index)} aria-pressed={index === active} aria-label={t(shot)} className="thumb">
              <img src={imageUrl(project, index, "-kecil")} alt="" width={320} height={200} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      <ImageZoom ref={zoom} src={imageUrl(project, active)} label={`${project.name}. ${t(project.shots[active])}`} />
    </div>
  );
}
