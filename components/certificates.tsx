"use client";

import SectionTitle from "@/components/section-title";
import { useRef } from "react";
import ImageZoom, { type ZoomHandle } from "@/components/image-zoom";
import ProjectSymbol from "@/components/symbols";
import { order, useReveal } from "@/hooks/use-reveal";
import { certificates } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

function Certificate({ certificate, image, index }: { certificate: (typeof certificates)[number]; image: string | null; index: number }) {
  const { t } = useLang();
  const zoom = useRef<ZoomHandle>(null);
  const label = `${t(ui.certificate)} ${certificate.title}`;
  return (
    <li className="reveal-unroll" style={order(index % 2)}>
      {image ? (
        <>
          <button type="button" onClick={(event) => zoom.current?.open(event.currentTarget.querySelector("img"))} aria-label={`${t(ui.zoomImage)}: ${label}`} className="certificate">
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
  const list = useReveal<HTMLUListElement>();
  return (
    <section id="certificates" aria-labelledby="certificates-title" className="wrap pt-28">
      <SectionTitle id="certificates-title" text={t(ui.certificateTitle)} />
      <ul ref={list} className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {certificates.map((certificate, index) => <Certificate key={certificate.id} certificate={certificate} image={images[index]} index={index} />)}
      </ul>
    </section>
  );
}
