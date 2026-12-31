"use client";

import SectionTitle from "@/components/section-title";
import Lanyard from "@/components/lanyard";
import ProjectSymbol, { type SymbolName } from "@/components/symbols";
import { order, useReveal } from "@/hooks/use-reveal";
import type { Text } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { site } from "@/lib/site";
import { ui } from "@/lib/ui-text";

const facts: { label: Text; value: Text }[] = [
  { label: ui.factStudy, value: ui.factStudyValue },
  { label: ui.factBase, value: ui.factBaseValue },
  { label: ui.factOpen, value: ui.factOpenValue },
];

const strengths: { symbol: SymbolName; title: Text; text: Text; href: string; link: Text }[] = [
  { symbol: "bumi", title: ui.strengthClear, text: ui.strengthClearText, href: "#bumi", link: ui.strengthClearLink },
  { symbol: "jurusanku", title: ui.strengthNumbers, text: ui.strengthNumbersText, href: "#jurusanku", link: ui.strengthNumbersLink },
  { symbol: "flow", title: ui.strengthBackend, text: ui.strengthBackendText, href: "#experience", link: ui.strengthBackendLink },
];

export default function About({ photo }: { photo: string | null }) {
  const { t } = useLang();
  const strengthList = useReveal<HTMLUListElement>();
  return (
    <section id="about" aria-labelledby="about-title" className="wrap about">
      <Lanyard>
          <div className="lanyard-photo">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element -- situs statis, tanpa pengolah gambar
              <img src={photo} alt={`${t(ui.photoOf)} ${site.name}`} draggable={false} width={800} height={1000} />
            ) : (
              <>
                <span aria-hidden="true" className="signature text-[150px] leading-none">Z</span>
                <span className="font-semibold">{t(ui.photoSoon)}</span>
              </>
            )}
          </div>
          <p className="mt-4 text-2xl font-extrabold leading-7">Zacky Farel M.</p>
          <p>{t(ui.role)}</p>
          <dl className="lanyard-facts">
            {facts.map((fact) => (
              <div key={fact.label.id}>
                <dt>{t(fact.label)}</dt>
                <dd>{t(fact.value)}</dd>
              </div>
            ))}
          </dl>
      </Lanyard>
      <div>
        <SectionTitle id="about-title" text={t(ui.aboutTitle)} />
        <p className="mt-6 text-xl leading-9">{t(ui.aboutText)}</p>
        <p className="mt-5">{t(ui.aboutWork)}</p>
        <p className="mt-4">{t(ui.aboutMethod)}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="#projects" className="button button-primary">{t(ui.seeProjects)}</a>
          {site.github && <a href={site.github} className="plain-link font-semibold">GitHub</a>}
          {site.linkedin && <a href={site.linkedin} className="plain-link font-semibold">LinkedIn</a>}
        </div>
      </div>
      <ul ref={strengthList} className="strengths">
        {strengths.map((strength, index) => (
          <li key={strength.href} className="reveal-wipe" style={order(index)}>
            <span className={`symbol-tile world world-${strength.symbol === "flow" ? "yieldpulse" : strength.symbol}`}><ProjectSymbol name={strength.symbol} /></span>
            <h3 className="mt-4 text-xl font-bold leading-7">{t(strength.title)}</h3>
            <p className="mt-1">{t(strength.text)}</p>
            <a href={strength.href} className="plain-link font-semibold">{t(strength.link)}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
