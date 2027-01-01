/** Aturan status order, sama dengan lib/domain/risk.ts di repo SystemLacak. */
export type RiskLevel = "green" | "yellow" | "red";
export type Issue = "none" | "medium" | "high";

const YELLOW_AFTER = 3;
const RED_AFTER = 7;

export function orderRisk(daysLate: number, issue: Issue): RiskLevel {
  if (issue === "high" || daysLate > RED_AFTER) return "red";
  if (issue === "medium" || daysLate > YELLOW_AFTER) return "yellow";
  return "green";
}
