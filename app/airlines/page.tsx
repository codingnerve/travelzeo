import type { Metadata } from "next";
import { AirlinesPageContent } from "@/components/airlines/AirlinesPageContent";

export const metadata: Metadata = {
  title: "Partner Airlines & Carriers",
  description:
    "Compare major US and Mexico airline carriers. Explore fleet features, baggage policies, and request flight ticket quotes with Travelzeo.",
  alternates: { canonical: "/airlines" },
};

export default function AirlinesPage() {
  return <AirlinesPageContent />;
}
