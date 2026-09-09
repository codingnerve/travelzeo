import type { Metadata } from "next";
import { SupportPageContent } from "@/components/support/SupportPageContent";

export const metadata: Metadata = {
  title: "Customer Support & Contact",
  description:
    "Get assistance with flight search, booking requests, ticket modifications and fare inquiries. Contact the Travelzeo support team.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return <SupportPageContent />;
}
