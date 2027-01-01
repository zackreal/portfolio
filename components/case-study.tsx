"use client";

import Footer from "@/components/layout/footer";
import PageBar from "@/components/layout/page-bar";
import OrderRun from "@/components/order-run";
import SectionTitle from "@/components/section-title";
import { caseText, decisions, facts, openPoints } from "@/lib/case-text";
import { useLang } from "@/lib/preferences";
import { BASE_PATH } from "@/lib/site";
import { ui } from "@/lib/ui-text";

const DEMO = "https://zackreal.github.io/SystemLacak/";
const CODE = "https://github.com/zackreal/SystemLacak";

export default function CaseStudy() {
  const { t } = useLang();

  return (
    <>
      <PageBar backTo="/#bumi" />

      <main id="main" className="case">
        <section aria-labelledby="case-title" className="wrap case-head">
          <div>
            <p className="font-bold">Bumi Charcoal</p>
            <SectionTitle as="h1" id="case-title" text={t(caseText.title)} />
            <p className="mt-6 text-xl leading-9">{t(caseText.lead)}</p>
            <p className="mt-4">{t(caseText.leadCode)}</p>
          </div>
          <dl className="facts">
            {facts.map((fact) => (
              <div key={fact.value}>
                <dt>{t(fact.label)}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="run-title" className="case-run">
          <div className="wrap">
            <h2 id="run-title" className="case-title">{t(caseText.runTitle)}</h2>
            <p className="mt-3 max-w-[42em]">{t(caseText.runText)}</p>
            <OrderRun />
          </div>
        </section>

        <section aria-labelledby="decisions-title" className="wrap pt-24">
          <h2 id="decisions-title" className="case-title">{t(caseText.decisionsTitle)}</h2>
          <ol className="decisions">
            {decisions.map((decision) => (
              <li key={decision.file}>
                <div>
                  <h3 className="text-2xl font-extrabold leading-8 text-balance">{t(decision.title)}</h3>
                  <p className="mt-3">{t(decision.why)}</p>
                </div>
                <div className="min-w-0">
                  <pre tabIndex={0} aria-label={decision.file} className="code"><code>{decision.code}</code></pre>
                  <p className="mt-4">{t(decision.how)}</p>
                  <a href={decision.url} className="plain-link font-semibold">{t(caseText.seeFile)}<span className="sr-only">: {decision.file}</span></a>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="open-title" className="wrap pt-20">
          <h2 id="open-title" className="case-title">{t(caseText.openTitle)}</h2>
          <ul className="mt-5 grid max-w-[46em] list-disc gap-2 pl-5">
            {openPoints.map((point) => <li key={point.en}>{t(point)}</li>)}
          </ul>
        </section>

        <section aria-labelledby="end-title" className="wrap case-end">
          <div>
            <h2 id="end-title" className="case-title">{t(caseText.endTitle)}</h2>
            <p className="mt-3">{t(caseText.endText)}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={DEMO} className="button button-primary">{t(ui.openDemo)}</a>
              <a href={CODE} className="button button-outline">{t(ui.viewCode)}</a>
              <a href={`${BASE_PATH}/#contact`} className="plain-link ml-2 font-semibold">{t(caseText.contact)}</a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- situs statis, gambarnya sudah kecil dan berformat WebP */}
          <img src={`${BASE_PATH}/proyek/bumi-2.webp`} alt="" width={1440} height={900} loading="lazy" className="case-shot" />
        </section>
      </main>
      <Footer />
    </>
  );
}
