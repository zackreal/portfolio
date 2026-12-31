import type { Metadata } from "next";
import PricingDemo from "@/components/pricing-demo";

export const metadata: Metadata = {
  title: "Coba YieldPulse",
  description: "Geser sisa stok dan sisa hari, lalu lihat harga jual yang disarankan YieldPulse sebelum barangnya basi.",
};

export default function YieldPulsePage() {
  return <PricingDemo />;
}
