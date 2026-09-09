import type { Metadata } from "next";
import { FlightsPageContent } from "@/components/flights/FlightsPageContent";

export const metadata: Metadata = {
  title: "Flight Search",
  description:
    "Search flights across our most requested routes, compare timings and stops, then send a booking request. Our team confirms availability and the final fare with you.",
  alternates: { canonical: "/flights" },
};

export default function FlightsPage() {
  return <FlightsPageContent />;
}
