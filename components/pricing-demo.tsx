"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { Moon, Sun } from "lucide-react";
import Footer from "@/components/layout/footer";
import SectionTitle from "@/components/section-title";
import PriceMap from "@/components/price-map";
import StoreShelf, { type ShelfState } from "@/components/store-shelf";
import type { Text } from "@/lib/content";
import { useLang, useTheme } from "@/lib/preferences";
import { averageOutcome, drawBuyers, NORMAL_PRICE, planPrices, PRICES, WASTE_COST } from "@/lib/pricing";
import { formatRupiah, pricing, ui } from "@/lib/ui-text";

const MAX_STOCK = 30;
const MAX_DAYS = 7;
const DAY_DURATION = 1300;

const buyerTypes: { sensitivity: number; label: Text }[] = [
  { sensitivity: 0.8, label: pricing.buyersCalm },
  { sensitivity: 1.5, label: pricing.buyersNormal },
  { sensitivity: 2.5, label: pricing.buyersHunters },
];

interface Run {
  daysLeft: number;
  smart: ShelfState;
  fixed: ShelfState;
}

function Slider({ label, value, text, onChange, ...range }: { label: string; value: number; text: string; onChange: (value: number) => void; min: number; max: number; step?: number }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">{label}</label>
        <output htmlFor={id} className="text-xl font-extrabold tabular-nums">{text}</output>
      </div>
      <input id={id} type="range" value={value} aria-valuetext={text} onChange={(event) => onChange(Number(event.target.value))} className="range" {...range} />
    </div>
  );
}

export default function PricingDemo() {
  const { lang, t, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const [stock, setStock] = useState(15);
  const [days, setDays] = useState(4);
  const [cost, setCost] = useState(10_000);
  const [sensitivity, setSensitivity] = useState(1.5);
  const [run, setRun] = useState<Run | null>(null);

  const plan = useMemo(() => planPrices({ stock: MAX_STOCK, days: MAX_DAYS, cost, sensitivity }), [cost, sensitivity]);
  const input = { stock, days, cost, sensitivity };
  const price = plan.priceFor(days, stock);
  const rawPrice = plan.rawPriceFor(days, stock);
  const smartAverage = averageOutcome(input, plan.priceFor);
  const fixedAverage = averageOutcome(input, () => NORMAL_PRICE);
  const isRunning = run !== null && run.daysLeft > 0;
  const isDone = run !== null && run.daysLeft === 0;
  const money = (value: number) => formatRupiah(value, lang);

  useEffect(() => {
    if (!run || run.daysLeft === 0) return;
    const sell = (shelf: ShelfState, dayPrice: number, luck: number): ShelfState => {
      if (shelf.left === 0) return { ...shelf, sold: 0 };
      const sold = Math.min(shelf.left, drawBuyers(luck, dayPrice, sensitivity));
      return { left: shelf.left - sold, income: shelf.income + sold * dayPrice, price: dayPrice, sold };
    };
    const timer = window.setTimeout(() => {
      const luck = Math.random();
      const { daysLeft, smart, fixed } = run;
      setRun({
        daysLeft: daysLeft - 1,
        smart: sell(smart, plan.priceFor(daysLeft, smart.left), luck),
        fixed: sell(fixed, NORMAL_PRICE, luck),
      });
    }, DAY_DURATION);
    return () => window.clearTimeout(timer);
  }, [run, plan, sensitivity]);

  /** Mengubah angka membatalkan hari yang sedang berjalan. */
  const change = <T,>(setValue: (value: T) => void) => (value: T) => {
    setRun(null);
    setValue(value);
  };

  function openStore() {
    const start = { left: stock, income: 0, sold: 0 };
    setRun({ daysLeft: days, smart: { ...start, price }, fixed: { ...start, price: NORMAL_PRICE } });
  }

  const profitOf = (shelf: ShelfState) => shelf.income - stock * cost - shelf.left * WASTE_COST;
  const profitText = (profit: number) => `${t(profit < 0 ? pricing.loss : pricing.profit)} ${money(Math.abs(Math.round(profit / 100) * 100))}`;
  const smart = run?.smart ?? { left: stock, income: 0, price, sold: 0 };
  const fixed = run?.fixed ?? { left: stock, income: 0, price: NORMAL_PRICE, sold: 0 };
  // Harga yang dipasang untuk hari berikutnya, supaya labelnya berganti saat hari berganti.
  const smartTag = isRunning && smart.left > 0 ? plan.priceFor(run.daysLeft, smart.left) : smart.price;

  let status = t(pricing.ready);
  if (isRunning) status = `${t(pricing.day)} ${days - run.daysLeft + 1} ${t(pricing.of)} ${days}`;
  if (isDone) status = profitOf(smart) === profitOf(fixed) ? t(pricing.resultSame) : t(profitOf(smart) > profitOf(fixed) ? pricing.resultSmart : pricing.resultFixed);

  let reason = t(price === NORMAL_PRICE ? pricing.reasonNormal : pricing.reasonDiscount);
  if (rawPrice < price) reason = `${t(pricing.reasonFloorBefore)} ${money(rawPrice)}${t(pricing.reasonFloorAfter)}`;

  const values = plan.valuesFor(days, stock);
  const lowest = Math.min(...values);
  const spread = Math.max(...values) - lowest || 1;

  return (
    <>
      <header className="site-header">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link href="/#yieldpulse" className="inline-flex min-h-11 items-center gap-3 font-bold"><span aria-hidden="true" className="logo-mark">Z</span>{t(pricing.back)}</Link>
          <div className="flex">
            <button type="button" onClick={toggleLang} aria-label={t(ui.switchLang)} className="icon-button">{lang === "id" ? "EN" : "ID"}</button>
            <button type="button" onClick={toggleTheme} aria-label={t(theme === "dark" ? ui.toLight : ui.toDark)} className="icon-button">
              {theme === "dark" ? <Sun aria-hidden="true" className="size-[18px]" /> : <Moon aria-hidden="true" className="size-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="wide pb-20 pt-12">
        <div className="px-2 sm:px-6">
          <SectionTitle as="h1" text={t(pricing.title)} />
          <p className="mt-4 max-w-[42em]">{t(pricing.lead)}</p>
        </div>

        <div className="pricing-top">
          <form onSubmit={(event) => event.preventDefault()} className="panel world world-yieldpulse grid content-start gap-5">
            <Slider label={t(pricing.stock)} value={stock} text={`${stock} ${t(stock === 1 ? pricing.bottle : pricing.bottles)}`} min={1} max={MAX_STOCK} onChange={change(setStock)} />
            <Slider label={t(pricing.daysLeft)} value={days} text={`${days} ${t(days === 1 ? pricing.dayUnit : pricing.daysUnit)}`} min={1} max={MAX_DAYS} onChange={change(setDays)} />
            <Slider label={t(pricing.cost)} value={cost} text={money(cost)} min={10_000} max={18_000} step={2_000} onChange={change(setCost)} />
            <fieldset>
              <legend className="font-semibold">{t(pricing.buyers)}</legend>
              <div className="mt-2 grid gap-2">
                {buyerTypes.map((type) => (
                  <label key={type.sensitivity} className="choice">
                    <input type="radio" name="buyers" checked={sensitivity === type.sensitivity} onChange={() => change(setSensitivity)(type.sensitivity)} />
                    {t(type.label)}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="border-t border-[var(--line)] pt-5">
              <p className="font-semibold">{t(pricing.suggested)}</p>
              <p key={price} className="price-now">{money(price)}</p>
              <p className="mt-2">{reason}</p>
            </div>
          </form>

          <section aria-label={t(pricing.storeLabel)} className="store">
            <StoreShelf title={t(pricing.smartShelf)} stock={stock} shelf={smart} tag={smartTag} isDone={isDone} result={isDone ? profitText(profitOf(smart)) : null} />
            <StoreShelf title={t(pricing.fixedShelf)} stock={stock} shelf={fixed} tag={NORMAL_PRICE} isDone={isDone} result={isDone ? profitText(profitOf(fixed)) : null} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="button" onClick={openStore} disabled={isRunning} className="button store-button">{t(isDone ? pricing.again : pricing.open)}</button>
              <p role="status" className="min-w-0 flex-1 basis-60 font-semibold">{status}</p>
            </div>
          </section>
        </div>

        <section aria-labelledby="average-title" className="px-2 pt-20 sm:px-6">
          <h2 id="average-title" className="text-3xl font-extrabold leading-10 sm:text-4xl">{t(pricing.averageTitle)}</h2>
          <p className="mt-3 max-w-[42em]">{t(pricing.averageLead)}</p>
          <div className="mt-6 overflow-x-auto">
            <table className="average">
              <thead>
                <tr><td /><th scope="col">{t(pricing.smartShelf)}</th><th scope="col">{t(pricing.fixedShelf)}</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">{t(pricing.sold)}</th><td>{smartAverage.sold.toLocaleString(lang, { maximumFractionDigits: 1 })}</td><td>{fixedAverage.sold.toLocaleString(lang, { maximumFractionDigits: 1 })}</td></tr>
                <tr><th scope="row">{t(pricing.wasted)}</th><td>{smartAverage.wasted.toLocaleString(lang, { maximumFractionDigits: 1 })}</td><td>{fixedAverage.wasted.toLocaleString(lang, { maximumFractionDigits: 1 })}</td></tr>
                <tr><th scope="row">{t(pricing.result)}</th><td>{profitText(smartAverage.profit)}</td><td>{profitText(fixedAverage.profit)}</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="pricing-why">
          <section aria-labelledby="why-title" className="panel world world-cleankilo">
            <h2 id="why-title" className="text-3xl font-extrabold leading-9">{t(pricing.whyTitle)} {money(price)}?</h2>
            <p className="mt-3">{t(pricing.whyLead)}</p>
            <ul className="mt-6 grid gap-1">
              {PRICES.map((option, index) => {
                const isBlocked = option < cost;
                return (
                  <li key={option} className="option" data-chosen={option === price} data-blocked={isBlocked}>
                    <span className="font-semibold tabular-nums">{money(option)}</span>
                    <span aria-hidden="true" className="option-track"><i style={{ left: `${((values[index] - lowest) / spread) * 100}%` }} /></span>
                    <span className="text-right tabular-nums">{isBlocked ? t(pricing.belowCost) : money(Math.round(values[index] / 100) * 100)}</span>
                  </li>
                );
              })}
            </ul>
          </section>
          <PriceMap plan={plan} stock={stock} days={days} onPick={(nextDays, nextStock) => { setRun(null); setDays(nextDays); setStock(nextStock); }} />
        </div>

        <section aria-labelledby="how-title" className="grid gap-x-16 gap-y-6 px-2 pt-20 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 id="how-title" className="text-3xl font-extrabold leading-10 sm:text-4xl">{t(pricing.howTitle)}</h2>
            <p className="mt-4">{t(pricing.howText)}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">{t(pricing.assumptionTitle)}</h3>
            <ul className="mt-3 list-disc pl-5">
              {[pricing.assumptionPrice, pricing.assumptionBuyers, pricing.assumptionCosts, pricing.assumptionDiscount].map((text) => <li key={text.id} className="py-0.5">{t(text)}</li>)}
            </ul>
            <a href="https://github.com/zackreal/yield-pulse" className="plain-link mt-3 font-semibold">{t(pricing.code)}</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
