import type { Metadata } from "next";
import { DealsPageContent } from "@/components/deals/DealsPageContent";

export const metadata: Metadata = {
  title: "Flight Deals & Special Offers",
  description:
    "Explore handpicked flight deals and promotional rates on popular international routes. Submit a request to confirm live availability and final fares.",
  alternates: { canonical: "/deals" },
};

export default function DealsPage() {
  return <DealsPageContent />;
}
