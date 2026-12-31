"use client";

import { useRef } from "react";
import ImageZoom from "@/components/image-zoom";
import ProjectSymbol from "@/components/symbols";
import { certificates } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

function Certificate({ certificate, image }: { certificate: (typeof certificates)[number]; image: string | null }) {
  const { t } = useLang();
  const zoom = useRef<HTMLDialogElement>(null);
  const label = `${t(ui.certificate)} ${certificate.title}`;
  return (
    <li>
      {image ? (
        <>
          <button type="button" onClick={() => zoom.current?.showModal()} aria-label={`${t(ui.zoomImage)}: ${label}`} className="certificate">
            {/* eslint-disable-next-line @next/next/no-img-element -- situs statis, tanpa pengolah gambar */}
            <img src={image} alt={label} width={1414} height={1000} loading="lazy" />
          </button>
          <ImageZoom ref={zoom} src={image} label={label} />
        </>
      ) : (
        <div className="certificate certificate-empty">
          <ProjectSymbol name="medal" className="size-14" />
          <span className="font-semibold">{t(ui.certificateSoon)}</span>
        </div>
      )}
      <h3 className="mt-5 text-xl font-bold leading-7">{certificate.title}</h3>
      <p className="text-[var(--ink-soft)]">{certificate.issuer}, {certificate.year}</p>
    </li>
  );
}

export default function Certificates({ images }: { images: (string | null)[] }) {
  const { t } = useLang();
  return (
    <section id="certificates" aria-labelledby="certificates-title" className="wrap pt-28">
      <h2 id="certificates-title" className="section-title">{t(ui.certificateTitle)}</h2>
      <ul className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {certificates.map((certificate, index) => <Certificate key={certificate.id} certificate={certificate} image={images[index]} />)}
      </ul>
    </section>
  );
}
