import type { Metadata } from "next";
import PricingDemo from "@/components/pricing-demo";

export const metadata: Metadata = {
  title: "Try YieldPulse",
  description: "Move the stock and days left, then see the price YieldPulse suggests before the goods spoil.",
};

export default function YieldPulsePage() {
  return <PricingDemo />;
}
