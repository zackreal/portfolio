import type { Metadata } from "next";
import CaseStudy from "@/components/case-study";

export const metadata: Metadata = {
  title: "Bumi Charcoal case study",
  description: "Run an export order through 10 stages and see what the buyer, the admin, and the owner see. With the decisions and the code behind it.",
};

export default function BumiCharcoalPage() {
  return <CaseStudy />;
}
