"use client";

import { useLang } from "@/lib/preferences";
import { NORMAL_PRICE } from "@/lib/pricing";
import { formatRupiah, pricing } from "@/lib/ui-text";

export interface ShelfState {
  left: number;
  income: number;
  price: number;
  /** Terjual pada hari terakhir yang berjalan. */
  sold: number;
}

interface StoreShelfProps {
  title: string;
  stock: number;
  shelf: ShelfState;
  tag: number;
  isDone: boolean;
  result: string | null;
}

const PER_ROW = 15;

function Bottle({ state }: { state: "ready" | "sold" | "spoiled" }) {
  return (
    <svg viewBox="0 0 24 50" className="bottle" data-state={state}>
      <rect x="7" y="1" width="10" height="7" rx="2" className="bottle-cap" />
      <path d="M8 9h8v6c0 4 6 5 6 11v19a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V26c0-6 6-7 6-11z" className="bottle-glass" />
      <rect x="2" y="28" width="20" height="11" className="bottle-label" />
    </svg>
  );
}

export default function StoreShelf({ title, stock, shelf, tag, isDone, result }: StoreShelfProps) {
  const { lang, t } = useLang();
  const rows = Array.from({ length: Math.ceil(stock / PER_ROW) }, (_, row) => Math.min(PER_ROW, stock - row * PER_ROW));
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="text-2xl font-extrabold">{title}</h2>
        <p className={result ? "text-2xl font-extrabold" : "font-semibold"}>{result ?? `${shelf.left} ${t(pricing.leftOnShelf)}`}</p>
      </div>
      <div aria-hidden="true" className="mt-3">
        {rows.map((count, row) => (
          <div key={row} className="shelf-row">
            {Array.from({ length: count }, (_, slot) => {
              const isLeft = row * PER_ROW + slot < shelf.left;
              return <Bottle key={slot} state={!isLeft ? "sold" : isDone ? "spoiled" : "ready"} />;
            })}
          </div>
        ))}
      </div>
      <p className="shelf-tag">
        {shelf.left > 0 && tag < NORMAL_PRICE && <s>{formatRupiah(NORMAL_PRICE, lang)}</s>}
        {shelf.left > 0 ? <strong key={tag}>{formatRupiah(tag, lang)}</strong> : <strong>{t(pricing.soldOut)}</strong>}
      </p>
      {isDone && (
        <p className="mt-2">
          {stock - shelf.left} {t(pricing.soldShort)}, {shelf.left} {t(pricing.wastedShort)}
        </p>
      )}
    </div>
  );
}
