import { orderRisk, type RiskLevel } from "@/lib/order-risk";

/**
 * Perubahan tahap order, mengikuti `quickUpdateOrderAction` di app/actions/orders.ts (repo SystemLacak).
 * Di sini tanpa database: fungsinya mengembalikan catatan yang di aplikasi aslinya ditulis dalam satu transaksi.
 */
export const STAGE_CODES = [
  "M01_ORDER_CONFIRMED", "M02_DP_RECEIVED", "M03_QUALITY_CHECK", "M04_PACKING", "M05_CONTAINER_STUFFING",
  "M06_DG_EXPORT_DOCS", "M07_LOADED_AT_PORT", "M08_ON_BOARD_BL", "M09_IN_TRANSIT", "M10_ARRIVED_PORT",
] as const;

const ON_BOARD = 8;
const ARRIVED = STAGE_CODES.length;

export type ChangeKind = "next" | "stay" | "skip" | "back" | "correction";

export interface Order {
  /** 1 sampai 10. */
  stage: number;
  /** Selisih hari antara perkiraan tiba sekarang dan yang pertama dijanjikan. */
  daysLate: number;
  hasDeparted: boolean;
}

export interface Change {
  to: number;
  daysLate?: number;
  reason?: string;
  isVisibleToBuyer: boolean;
}

export interface Entry {
  id: number;
  from: number;
  to: number;
  kind: ChangeKind;
  reason: string | null;
  risk: RiskLevel;
  status: "active" | "arrived";
  hasDeparted: boolean;
  isVisibleToBuyer: boolean;
  isOwnerNotified: boolean;
}

export const newOrder: Order = { stage: 1, daysLate: 0, hasDeparted: false };

/** Maju satu tahap bebas. Melompat, mundur, atau mengoreksi order yang sudah tiba wajib disertai alasan. */
export function needsReason(order: Order, to: number) {
  return to < order.stage || to > order.stage + 1;
}

export function changeOrder(order: Order, change: Change, id: number): { order: Order; entry: Entry } | { error: "REASON_REQUIRED" } {
  const { stage: from } = order;
  const { to } = change;
  const reason = change.reason?.trim() || null;
  const isBack = to < from;
  const isSkip = to > from + 1;
  const isCorrection = from === ARRIVED && to !== from;
  if ((isBack || isSkip || isCorrection) && !reason) return { error: "REASON_REQUIRED" };

  const next: Order = { stage: to, daysLate: change.daysLate ?? order.daysLate, hasDeparted: to >= ON_BOARD };
  return {
    order: next,
    entry: {
      id,
      from,
      to,
      kind: isCorrection ? "correction" : isBack ? "back" : isSkip ? "skip" : to === from ? "stay" : "next",
      reason,
      risk: orderRisk(next.daysLate, "none"),
      status: to === ARRIVED ? "arrived" : "active",
      hasDeparted: next.hasDeparted,
      isVisibleToBuyer: change.isVisibleToBuyer,
      isOwnerNotified: isBack || isCorrection,
    },
  };
}
