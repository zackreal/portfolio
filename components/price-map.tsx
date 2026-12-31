"use client";

import { useLang } from "@/lib/preferences";
import { NORMAL_PRICE, type PricePlan } from "@/lib/pricing";
import { formatRupiah, pricing } from "@/lib/ui-text";

const stocks = [5, 10, 15, 20, 25, 30];
const dayRows = [7, 6, 5, 4, 3, 2, 1];

/** Harga yang disarankan untuk banyak keadaan sekaligus. Kotaknya bisa ditekan untuk mencoba keadaan itu. */
export default function PriceMap({ plan, stock, days, onPick }: { plan: PricePlan; stock: number; days: number; onPick: (days: number, stock: number) => void }) {
  const { lang, t } = useLang();
  return (
    <section aria-labelledby="map-title" className="panel world world-bumi">
      <h2 id="map-title" className="text-3xl font-extrabold leading-9">{t(pricing.mapTitle)}</h2>
      <p className="mt-3">{t(pricing.mapLead)}</p>
      <table className="price-map">
        <thead>
          <tr>
            <th scope="col">{t(pricing.mapDays)}</th>
            {stocks.map((column) => <th key={column} scope="col"><span className="sr-only">{t(pricing.stock)} </span>{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {dayRows.map((row) => (
            <tr key={row}>
              <th scope="row">{row}</th>
              {stocks.map((column) => {
                const price = plan.priceFor(row, column);
                return (
                  <td key={column}>
                    <button
                      type="button"
                      onClick={() => onPick(row, column)}
                      aria-pressed={row === days && column === stock}
                      aria-label={`${row} ${t(pricing.daysUnit)}, ${column} ${t(pricing.bottles)}: ${formatRupiah(price, lang)}`}
                      data-step={Math.round((1 - price / NORMAL_PRICE) * 10)}
                    >
                      {price / 1000}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-base">{t(pricing.mapUnit)}</p>
    </section>
  );
}
