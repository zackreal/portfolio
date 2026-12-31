"use client";

import { useImperativeHandle, useRef, type Ref } from "react";
import { X } from "lucide-react";
import { transitionPage } from "@/lib/page-transition";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

export interface ZoomHandle {
  /** `source` adalah gambar di halaman yang akan membesar menjadi tampilan penuh. */
  open: (source: HTMLElement | null) => void;
}

const SHARED_NAME = "zoomed-image";

/** Tampilan gambar penuh, ditutup dengan klik atau Escape. */
export default function ImageZoom({ ref, src, label }: { ref: Ref<ZoomHandle>; src: string; label: string }) {
  const { t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const origin = useRef<HTMLElement | null>(null);

  /** Nama transisi hanya boleh dipakai satu elemen, jadi dipindah dari `from` ke `to`. */
  function morph(from: HTMLElement | null, to: HTMLElement | null, change: () => void) {
    from?.style.setProperty("view-transition-name", SHARED_NAME);
    return transitionPage("zoom", async () => {
      from?.style.removeProperty("view-transition-name");
      change();
      await image.current?.decode().catch(() => {});
      to?.style.setProperty("view-transition-name", SHARED_NAME);
    }).then(() => to?.style.removeProperty("view-transition-name"));
  }

  useImperativeHandle(ref, () => ({
    open(source) {
      if (dialog.current?.open) return;
      origin.current = source;
      morph(source, image.current, () => dialog.current?.showModal());
    },
  }));

  function close() {
    if (dialog.current?.open) morph(image.current, origin.current, () => dialog.current?.close());
  }

  return (
    <dialog ref={dialog} aria-label={label} onClick={close} onCancel={(event) => { event.preventDefault(); close(); }} className="zoom">
      {/* eslint-disable-next-line @next/next/no-img-element -- situs statis, tanpa pengolah gambar */}
      <img ref={image} src={src} alt={label} width={1440} height={900} loading="lazy" />
      <button type="button" aria-label={t(ui.close)} className="zoom-close"><X aria-hidden="true" className="size-6" /></button>
    </dialog>
  );
}
