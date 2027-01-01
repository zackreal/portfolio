"use client";

import { useState } from "react";
import { caseText, kindNames, riskNames, stageNames } from "@/lib/case-text";
import { changeOrder, needsReason, newOrder, STAGE_CODES, type Entry, type Order } from "@/lib/order-flow";
import { orderRisk } from "@/lib/order-risk";
import { useLang } from "@/lib/preferences";

/** Tanggal tiba yang pertama dijanjikan untuk order contoh. */
const FIRST_ETA = Date.UTC(2026, 10, 20);
const DAY = 86_400_000;
const LAST_STAGE = STAGE_CODES.length;
const DELAY_STEP = 2;

function Records({ entry, isRejected }: { entry: Entry | null; isRejected: boolean }) {
  const { t } = useLang();
  if (isRejected) {
    return (
      <>
        <p className="font-bold">{t(caseText.rolledBack)}</p>
        <pre className="code"><code>{`{\n  success: false,\n  error: "REASON_REQUIRED"\n}`}</code></pre>
      </>
    );
  }
  if (!entry) return <p>{t(caseText.nothingYet)}</p>;
  const lines = [
    `order.update`,
    `  currentMilestone: "${STAGE_CODES[entry.to - 1]}"`,
    `  status: "${entry.status}"`,
    `  atd: ${entry.hasDeparted ? "eventAt" : "null"}`,
    `orderTrackingLog.create`,
    `  from: "${STAGE_CODES[entry.from - 1]}"`,
    `  to: "${STAGE_CODES[entry.to - 1]}"`,
    `  reason: ${entry.reason ? `"${entry.reason}"` : "null"}`,
    `  visibleToClient: ${entry.isVisibleToBuyer}`,
    `recalcOrderRisk`,
    `  riskLevel: "${entry.risk}"`,
    `auditLog.create`,
    `  action: "UPDATE_MILESTONE"`,
    `  kind: "${entry.kind}"`,
    ...(entry.isVisibleToBuyer ? ["notification.create", '  to: "client"'] : []),
    ...(entry.isOwnerNotified ? ["notifyOwners", '  to: "owner"'] : []),
  ];
  return (
    <>
      <p className="font-bold">{t(caseText.written)}</p>
      <pre className="code" key={entry.id}>
        <code>{lines.map((line, index) => <span key={index} data-call={!line.startsWith(" ")} style={{ animationDelay: `${index * 22}ms` }}>{line}{"\n"}</span>)}</code>
      </pre>
    </>
  );
}

/** Satu order yang bisa dijalankan pembaca, dengan aturan yang sama seperti di aplikasinya. */
export default function OrderRun() {
  const { lang, t } = useLang();
  const [order, setOrder] = useState<Order>(newOrder);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [isTellingBuyer, setIsTellingBuyer] = useState(true);
  /** Tahap yang dipilih tapi masih menunggu alasan. */
  const [pending, setPending] = useState<number | null>(null);

  const last = entries[entries.length - 1] ?? null;
  const risk = orderRisk(order.daysLate, "none");
  const isArrived = order.stage === LAST_STAGE;
  const name = (stage: number) => t(stageNames[stage - 1]);
  const eta = new Date(FIRST_ETA + order.daysLate * DAY).toLocaleDateString(lang === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  function apply(to: number, options: { reason?: string; daysLate?: number } = {}) {
    const result = changeOrder(order, { to, isVisibleToBuyer: isTellingBuyer, ...options }, entries.length + 1);
    if ("error" in result) {
      setPending(to);
      return;
    }
    setPending(null);
    setOrder(result.order);
    setEntries([...entries, result.entry]);
  }

  function restart() {
    setOrder(newOrder);
    setEntries([]);
    setPending(null);
  }

  const reasons = pending === null ? [] : [pending > order.stage ? caseText.reasonSameDay : caseText.reasonRecheck, caseText.reasonMistake];

  return (
    <div className="run">
      <ol className="stages">
        {stageNames.map((stage, index) => {
          const number = index + 1;
          return (
            <li key={stage.en} data-state={number < order.stage ? "done" : number === order.stage ? "now" : "ahead"} data-pending={pending === number}>
              <button type="button" onClick={() => number !== order.stage && apply(number)} aria-current={number === order.stage ? "step" : undefined}>
                <span className="stage-number">{number}</span>
                <span>{t(stage)}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="run-body">
        <div className="run-controls world">
          <p className="text-base leading-6 text-[var(--ink-soft)]">{t(caseText.sample)}</p>
          <div aria-live="polite">
            <p className="text-3xl font-extrabold leading-9">{name(order.stage)}</p>
            <p className="mt-1">{isArrived ? t(caseText.arrived) : `${t(caseText.arrives)} ${eta}`}</p>
          </div>

          {pending === null ? (
            <div className="grid gap-3">
              {isArrived ? (
                <button type="button" onClick={restart} className="button button-primary">{t(caseText.restart)}</button>
              ) : (
                <button type="button" onClick={() => apply(order.stage + 1)} className="button button-primary">{t(caseText.moveTo)} {name(order.stage + 1)}</button>
              )}
              {!isArrived && <button type="button" onClick={() => apply(order.stage, { daysLate: order.daysLate + DELAY_STEP })} className="button button-outline">{t(caseText.delay)}</button>}
              <label className="choice">
                <input type="checkbox" checked={isTellingBuyer} onChange={(event) => setIsTellingBuyer(event.target.checked)} />
                {t(caseText.tellBuyer)}
              </label>
              {!isArrived && entries.length > 0 && <button type="button" onClick={restart} className="plain-link">{t(caseText.restart)}</button>}
            </div>
          ) : (
            <div role="group" aria-labelledby="reason-title" className="reason">
              <p id="reason-title" className="font-extrabold">{t(caseText.reasonTitle)}: {name(pending).toLowerCase()}</p>
              <p>{t(pending > order.stage ? caseText.reasonSkip : caseText.reasonBack)}</p>
              <div className="mt-3 grid gap-2">
                {reasons.map((reason) => <button key={reason.en} type="button" onClick={() => apply(pending, { reason: t(reason) })} className="button button-primary">{t(reason)}</button>)}
                <button type="button" onClick={() => setPending(null)} className="button button-outline">{t(caseText.cancel)}</button>
              </div>
            </div>
          )}
        </div>

        <ul className="views">
          <li>
            <h3>{t(caseText.buyer)}</h3>
            <p className="text-xl font-bold">{t(caseText.stage)} {order.stage} {t(caseText.of)} {LAST_STAGE}: {name(order.stage)}</p>
            <p>{isArrived ? t(caseText.arrived) : `${t(caseText.arrives)} ${eta}`}.{last && ` ${t(last.isVisibleToBuyer ? caseText.buyerTold : caseText.buyerNotTold)}`}</p>
          </li>
          <li>
            <h3>{t(caseText.admin)}</h3>
            <p className="text-xl font-bold">{isArrived ? t(caseText.adminDone) : `${t(caseText.adminNext)}: ${name(order.stage + 1)}`}</p>
            <p>{entries.length} {t(entries.length === 1 ? caseText.adminHistoryOne : caseText.adminHistory)}.{last && ` ${t(kindNames[last.kind])}${last.reason ? `: ${last.reason}` : ""}.`}</p>
          </li>
          <li>
            <h3>{t(caseText.owner)}</h3>
            <p><span className="risk-pill" data-level={risk}>{t(riskNames[risk])}</span></p>
            <p>{t(caseText.lateBy)}: {order.daysLate} {t(caseText.days)}.{last?.isOwnerNotified && ` ${t(caseText.ownerAlert)}`}</p>
          </li>
        </ul>

        <div className="records">
          <Records entry={last} isRejected={pending !== null && needsReason(order, pending)} />
          <a href="https://github.com/zackreal/SystemLacak/blob/main/app/actions/orders.ts" className="plain-link mt-3 font-semibold">{t(caseText.seeAction)}</a>
        </div>
      </div>
    </div>
  );
}
