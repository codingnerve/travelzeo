import type { Metadata } from "next";
import { DestinationsPageContent } from "@/components/destinations/DestinationsPageContent";

export const metadata: Metadata = {
  title: "Explore Destinations & Flight Hubs",
  description:
    "Discover top international travel destinations, airport codes, highlights and flight options. Request flight tickets to any global city with Travelzeo.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return <DestinationsPageContent />;
}
