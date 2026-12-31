"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/preferences";
import { site } from "@/lib/site";
import { ui } from "@/lib/ui-text";

export default function About({ photo }: { photo: string | null }) {
  const { t } = useLang();
  const isCalm = useReducedMotion();
  return (
    <section id="about" aria-labelledby="about-title" className="wrap about">
      <motion.div
        className="lanyard"
        initial={{ rotate: isCalm ? 0 : -9 }}
        whileInView={{ rotate: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 45, damping: 4 }}
      >
        <div className="lanyard-card">
          <div className="lanyard-photo">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element -- situs statis, tanpa pengolah gambar
              <img src={photo} alt={`${t(ui.photoOf)} ${site.name}`} width={800} height={1000} />
            ) : (
              <>
                <span aria-hidden="true" className="signature text-[150px] leading-none">Z</span>
                <span className="font-semibold">{t(ui.photoSoon)}</span>
              </>
            )}
          </div>
          <p className="mt-4 text-2xl font-extrabold leading-7">Zacky Farel M.</p>
          <p>{t(ui.role)}</p>
        </div>
      </motion.div>
      <div>
        <h2 id="about-title" className="section-title">{t(ui.aboutTitle)}</h2>
        <p className="mt-6 text-xl leading-9">{t(ui.aboutText)}</p>
        <p className="mt-4 text-xl leading-9">{t(ui.aboutFocus)}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="#projects" className="button button-primary">{t(ui.seeProjects)}</a>
          {site.github && <a href={site.github} className="plain-link font-semibold">GitHub</a>}
          {site.linkedin && <a href={site.linkedin} className="plain-link font-semibold">LinkedIn</a>}
        </div>
      </div>
    </section>
  );
}
