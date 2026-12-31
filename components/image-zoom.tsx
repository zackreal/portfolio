"use client";

import type { RefObject } from "react";
import { X } from "lucide-react";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

/** Tampilan gambar penuh. Dibuka dengan `ref.current.showModal()`, ditutup dengan klik atau Escape. */
export default function ImageZoom({ ref, src, label }: { ref: RefObject<HTMLDialogElement | null>; src: string; label: string }) {
  const { t } = useLang();
  return (
    <dialog ref={ref} aria-label={label} onClick={() => ref.current?.close()} className="zoom">
      {/* eslint-disable-next-line @next/next/no-img-element -- situs statis, tanpa pengolah gambar */}
      <img src={src} alt={label} width={1440} height={900} loading="lazy" />
      <button type="button" aria-label={t(ui.close)} className="zoom-close"><X aria-hidden="true" className="size-6" /></button>
    </dialog>
  );
}
