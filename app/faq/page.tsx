import type { Metadata } from "next";
import { FaqPageContent } from "@/components/faq/FaqPageContent";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions regarding flight booking requests, fare calculations, ticket confirmation, cancellations, and customer support.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return <FaqPageContent />;
}
