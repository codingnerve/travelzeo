import type { Metadata } from "next";
import { SupportPageContent } from "@/components/support/SupportPageContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Travelzeo team. Email info@travelzeo.com or call us for flight, rail and car rental inquiries and booking assistance.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <SupportPageContent />;
}
