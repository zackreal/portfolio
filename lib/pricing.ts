/**
 * Perhitungan harga YieldPulse, diambil dari `src/lib/bellman.ts` di repo yield-pulse
 * dan disederhanakan untuk demo: tanpa database dan tanpa penggabungan stok di atas 100.
 */

export interface PriceInput {
  stock: number;
  days: number;
  /** Harga modal, sekaligus batas harga terendah. */
  cost: number;
  /** Kepekaan pembeli terhadap harga. Makin besar, makin banyak yang datang saat diskon. */
  sensitivity: number;
}

export const NORMAL_PRICE = 20_000;
export const DAILY_BUYERS = 2;
export const WASTE_COST = 2_000;
const HOLDING_COST = 100;
export const PRICES = [0, 0.1, 0.2, 0.3, 0.4, 0.5].map((discount) => NORMAL_PRICE * (1 - discount));

export function expectedBuyers(price: number, sensitivity: number) {
  return DAILY_BUYERS * Math.pow(price / NORMAL_PRICE, -sensitivity);
}

/** Peluang tepat 0, 1, 2, ... pembeli datang (Poisson). */
function buyerChances(mean: number, count: number) {
  const chances = [Math.exp(-mean)];
  for (let k = 1; k < count; k++) chances.push((chances[k - 1] * mean) / k);
  return chances;
}

export interface PricePlan {
  /** Harga yang disarankan untuk sisa hari dan stok tertentu, sudah dijaga agar tidak di bawah modal. */
  priceFor: (daysLeft: number, stock: number) => number;
  /** Harga terbaik menurut rumus, sebelum batas modal diterapkan. */
  rawPriceFor: (daysLeft: number, stock: number) => number;
  /** Nilai tiap pilihan harga untuk sisa hari dan stok tertentu, urutannya sama dengan PRICES. */
  valuesFor: (daysLeft: number, stock: number) => number[];
}

/** Menghitung mundur dari hari basi: harga terbaik hari ini bergantung pada harga terbaik besok. */
export function planPrices({ stock: maxStock, days, cost, sensitivity }: PriceInput): PricePlan {
  const values: number[][][] = [];
  let tomorrow = Array.from({ length: maxStock + 1 }, (_, stock) => -stock * WASTE_COST);

  for (let daysLeft = 1; daysLeft <= days; daysLeft++) {
    values[daysLeft] = Array.from({ length: maxStock + 1 }, (_, stock) =>
      PRICES.map((price) => {
        if (stock === 0) return 0;
        const mean = expectedBuyers(price, sensitivity);
        const limit = Math.min(stock, Math.ceil(mean + 4 * Math.sqrt(mean)));
        const chances = buyerChances(mean, limit);
        const future = chances.reduce((sum, chance, sold) => sum + chance * tomorrow[stock - sold], 0);
        const restChance = Math.max(0, 1 - chances.reduce((sum, chance) => sum + chance, 0));
        return Math.min(stock, mean) * price - stock * HOLDING_COST + future + restChance * tomorrow[stock - limit];
      }),
    );
    tomorrow = values[daysLeft].map((options) => Math.max(...options));
  }

  const valuesFor = (daysLeft: number, stock: number) => values[daysLeft][stock];
  const rawPriceFor = (daysLeft: number, stock: number) => {
    const options = valuesFor(daysLeft, stock);
    return PRICES[options.indexOf(Math.max(...options))];
  };
  return { valuesFor, rawPriceFor, priceFor: (daysLeft, stock) => Math.max(cost, rawPriceFor(daysLeft, stock)) };
}

export interface Outcome {
  sold: number;
  wasted: number;
  profit: number;
}

/** Hasil rata-rata kalau harga mengikuti `priceFor` dari hari ini sampai barangnya basi. */
export function averageOutcome({ stock, days, cost, sensitivity }: PriceInput, priceFor: PricePlan["priceFor"]): Outcome {
  let stockChances: number[] = Array.from({ length: stock + 1 }, (_, left) => (left === stock ? 1 : 0));
  let income = 0;
  for (let daysLeft = days; daysLeft >= 1; daysLeft--) {
    const next = new Array<number>(stock + 1).fill(0);
    stockChances.forEach((chance, left) => {
      if (chance === 0 || left === 0) {
        next[left] += chance;
        return;
      }
      const price = priceFor(daysLeft, left);
      let soldOut = 1;
      buyerChances(expectedBuyers(price, sensitivity), left).forEach((buyers, sold) => {
        soldOut -= buyers;
        next[left - sold] += chance * buyers;
        income += chance * buyers * sold * price;
      });
      next[0] += chance * Math.max(0, soldOut);
      income += chance * Math.max(0, soldOut) * left * price;
    });
    stockChances = next;
  }
  const wasted = stockChances.reduce((sum, chance, left) => sum + chance * left, 0);
  return { sold: stock - wasted, wasted, profit: income - stock * cost - wasted * WASTE_COST };
}

/** Jumlah pembeli dari satu angka acak 0 sampai 1. Angka yang sama dipakai kedua rak supaya adil. */
export function drawBuyers(luck: number, price: number, sensitivity: number) {
  const mean = expectedBuyers(price, sensitivity);
  let chance = Math.exp(-mean);
  let total = chance;
  let buyers = 0;
  while (luck > total && buyers < 100) {
    buyers++;
    chance *= mean / buyers;
    total += chance;
  }
  return buyers;
}
