import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { PopularRoutes } from "@/components/home/PopularRoutes";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturedDestinations } from "@/components/home/FeaturedDestinations";
import { TravelCtaBanner } from "@/components/home/TravelCtaBanner";
import { WhyTravelzeo } from "@/components/home/WhyTravelzeo";

export const metadata: Metadata = {
  // `absolute` opts out of the layout's "%s | Travelzeo" template, which would
  // otherwise append the brand a second time.
  title: { absolute: "Travelzeo | Flight Search and Booking Requests" },
  description:
    "Search and compare flight options for your next trip, then send a booking request. A Travelzeo representative confirms availability and the final fare with you.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PopularRoutes />
      <HowItWorks />
      <FeaturedDestinations />
      <TravelCtaBanner />
      <WhyTravelzeo />
    </>
  );
}
