"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import Slider from "@/components/slider";
import ProjectSymbol, { type SymbolName } from "@/components/symbols";
import { order, useReveal } from "@/hooks/use-reveal";
import type { Text } from "@/lib/content";
import { PROGRAMME_COUNT, rankProgrammes, type Student } from "@/lib/matching";
import { orderRisk, type Issue, type RiskLevel } from "@/lib/order-risk";
import { useLang } from "@/lib/preferences";
import { NORMAL_PRICE, planPrices } from "@/lib/pricing";
import { formatRupiah, pricing, proof, ui } from "@/lib/ui-text";

const issues: { id: Issue; label: Text }[] = [
  { id: "none", label: proof.issueNone },
  { id: "medium", label: proof.issueMedium },
  { id: "high", label: proof.issueHigh },
];
const statuses: Record<RiskLevel, { label: Text; text: Text }> = {
  green: { label: proof.green, text: proof.greenText },
  yellow: { label: proof.yellow, text: proof.yellowText },
  red: { label: proof.red, text: proof.redText },
};

const MOST_DAYS_LATE = 12;
const SHELF_LIFE = 7;
const countTo = (length: number) => Array.from({ length }, (_, index) => index);

interface CardProps {
  index: number;
  symbol: SymbolName;
  project: string;
  question: string;
  code: string;
  controls: ReactNode;
  result: ReactNode;
}

function Card({ index, symbol, project, question, code, controls, result }: CardProps) {
  const { t } = useLang();
  return (
    <li className="proof-card world reveal-wipe" style={order(index)}>
      <p className="flex items-center gap-3 font-semibold"><span className="symbol-tile"><ProjectSymbol name={symbol} className="size-6" /></span>{project}</p>
      <h3 className="text-2xl font-extrabold leading-8 text-balance">{question}</h3>
      <div className="grid content-start gap-3">{controls}</div>
      <div aria-live="polite" className="proof-result">{result}</div>
      <a href={code} className="plain-link font-semibold">{t(proof.seeCode)}<span className="sr-only">: {project}</span></a>
    </li>
  );
}

function OrderRisk() {
  const { t } = useLang();
  const [days, setDays] = useState(5);
  const [issue, setIssue] = useState<Issue>("none");
  const level = orderRisk(days, issue);
  return (
    <Card
      index={0}
      symbol="bumi"
      project="Bumi Charcoal"
      question={t(proof.riskQuestion)}
      code="https://github.com/zackreal/SystemLacak/blob/main/lib/domain/risk.ts"
      controls={
        <>
          <Slider label={t(proof.late)} value={days} text={`${days} ${t(days === 1 ? pricing.dayUnit : pricing.daysUnit)}`} min={0} max={MOST_DAYS_LATE} onChange={setDays} />
          <fieldset>
            <legend className="mb-2 font-semibold">{t(proof.issue)}</legend>
            <div className="topics">
              {issues.map((item) => (
                <label key={item.id}>
                  <input type="radio" name="issue" checked={issue === item.id} onChange={() => setIssue(item.id)} className="sr-only" />
                  {t(item.label)}
                </label>
              ))}
            </div>
          </fieldset>
          <div aria-hidden="true" className="mt-3">
            <p className="text-base leading-6 text-[var(--ink-soft)]">{t(proof.scale)}</p>
            <div className="risk-scale">
              {countTo(MOST_DAYS_LATE + 1).map((day) => <i key={day} data-level={orderRisk(day, issue)} data-now={day === days}>{day}</i>)}
            </div>
          </div>
        </>
      }
      result={
        <div className="risk" data-level={level}>
          <strong className="text-3xl leading-9">{t(statuses[level].label)}</strong>
          <p className="mt-1">{t(statuses[level].text)}</p>
        </div>
      }
    />
  );
}

function MajorMatch() {
  const { lang, t } = useLang();
  const [math, setMath] = useState(5);
  const [logic, setLogic] = useState(4);
  const [creativity, setCreativity] = useState(2);
  const top = useMemo(() => {
    const student: Student = [math, 3, 3, logic, creativity, 3];
    return rankProgrammes(student).slice(0, 3);
  }, [math, logic, creativity]);
  const outOfFive = (value: number) => `${value} / 5`;
  return (
    <Card
      index={1}
      symbol="jurusanku"
      project="JurusanKu"
      question={t(proof.majorQuestion)}
      code="https://github.com/zackreal/spk-jurusanku/blob/main/js/profileMatching.js"
      controls={
        <>
          <Slider label={t(proof.math)} value={math} text={outOfFive(math)} min={1} max={5} onChange={setMath} />
          <Slider label={t(proof.logic)} value={logic} text={outOfFive(logic)} min={1} max={5} onChange={setLogic} />
          <Slider label={t(proof.creativity)} value={creativity} text={outOfFive(creativity)} min={1} max={5} onChange={setCreativity} />
        </>
      }
      result={
        <>
          <ol className="grid gap-2">
            {top.map((programme) => (
              <li key={programme.name} className="match">
                <span lang="id" className="font-bold leading-6">{programme.name}</span>
                <span className="font-bold tabular-nums">{programme.score.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <i aria-hidden="true" style={{ transform: `scaleX(${programme.score / 5})` }} />
              </li>
            ))}
          </ol>
          <p className="mt-3 text-base leading-6 text-[var(--ink-soft)]">{t(proof.majorNoteBefore)} {PROGRAMME_COUNT} {t(proof.majorNoteAfter)}</p>
        </>
      }
    />
  );
}

function FreshPrice() {
  const { lang, t } = useLang();
  const [stock, setStock] = useState(12);
  const [days, setDays] = useState(3);
  const plan = useMemo(() => planPrices({ stock: 30, days: SHELF_LIFE, cost: 10_000, sensitivity: 1.5 }), []);
  const price = plan.priceFor(days, stock);
  return (
    <Card
      index={2}
      symbol="yieldpulse"
      project="YieldPulse"
      question={t(proof.priceQuestion)}
      code="https://github.com/zackreal/yield-pulse/blob/main/src/lib/bellman.ts"
      controls={
        <>
          <Slider label={t(pricing.stock)} value={stock} text={`${stock} ${t(stock === 1 ? pricing.bottle : pricing.bottles)}`} min={1} max={30} onChange={setStock} />
          <Slider label={t(pricing.daysLeft)} value={days} text={`${days} ${t(days === 1 ? pricing.dayUnit : pricing.daysUnit)}`} min={1} max={SHELF_LIFE} onChange={setDays} />
          <div aria-hidden="true" className="mt-3">
            <p className="text-base leading-6 text-[var(--ink-soft)]">{t(proof.priceByDay)}</p>
            <div className="price-steps">
              {countTo(SHELF_LIFE).map((index) => {
                const left = SHELF_LIFE - index;
                const height = plan.priceFor(left, stock) / NORMAL_PRICE;
                return <span key={left} data-now={left === days}><i style={{ transform: `scaleY(${height})` }} />{left}</span>;
              })}
            </div>
          </div>
        </>
      }
      result={
        <>
          <p className="flex flex-wrap items-baseline gap-x-3">
            <strong key={price} className="proof-price">{formatRupiah(price, lang)}</strong>
            {price < NORMAL_PRICE && <s>{formatRupiah(NORMAL_PRICE, lang)}</s>}
          </p>
          <p>{t(price < NORMAL_PRICE ? pricing.reasonDiscount : pricing.reasonNormal)}</p>
          <Link href="/yieldpulse" className="plain-link">{t(ui.tryPricing)}</Link>
        </>
      }
    />
  );
}

/** Bukti yang bisa dicoba: tiga aturan asli dari aplikasinya, lengkap dengan tautan ke kodenya. */
export default function Proof() {
  const { t } = useLang();
  const list = useReveal<HTMLUListElement>();
  return (
    <section aria-labelledby="proof-title" className="pt-24">
      <h2 id="proof-title" className="max-w-[18em] text-4xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl">{t(proof.title)}</h2>
      <p className="mt-4 max-w-[42em]">{t(proof.lead)}</p>
      <ul ref={list} className="proof-list">
        <OrderRisk />
        <MajorMatch />
        <FreshPrice />
      </ul>
    </section>
  );
}
