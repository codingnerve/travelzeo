import type { Metadata } from "next";
import { TrainsPageContent } from "@/components/trains/TrainsPageContent";

export const metadata: Metadata = {
  title: "Train Tickets & Rail Booking Guides",
  description:
    "Browse rail operator guides, compare popular train corridors and send a rail booking request. The Travelzeo team confirms schedules and fares with you.",
  alternates: { canonical: "/trains" },
};

export default function TrainsPage() {
  return <TrainsPageContent />;
}
