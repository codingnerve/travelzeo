import type { Metadata } from "next";
import { CarRentalsPageContent } from "@/components/cars/CarRentalsPageContent";

export const metadata: Metadata = {
  title: "Car Rental Guides & Booking Requests",
  description:
    "Independent guides to well-known car rental companies: what each is good at, what to check before booking, and how to send a rental request to the Travelzeo team.",
  alternates: { canonical: "/car-rental" },
};

export default function CarRentalPage() {
  return <CarRentalsPageContent />;
}
