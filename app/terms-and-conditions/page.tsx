import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { businessAddress, contactEmail, salesPhone } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions for using Travelzeo flight search, booking inquiry services, indicative fare confirmations, and agent assistance.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <div className="py-6 space-y-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden w-full bg-gradient-to-r from-[#072436] via-[#0b3a53] to-[#08283c] py-12 text-white shadow-xl border-b border-primary-hover">
        <Container>
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge tone="accent" className="px-3.5 py-1 text-xs font-bold">
              LEGAL AGREEMENT
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Terms & Conditions
            </h1>
            <p className="text-xs sm:text-sm text-blue-100/90 font-medium max-w-xl mx-auto leading-relaxed">
              Please read these terms carefully before using Travelzeo flight search and booking inquiry services.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10 shadow-card text-xs sm:text-sm text-muted leading-relaxed">
            <div>
              <h2 className="text-xl font-black text-primary mb-2">1. Overview & Service Agreement</h2>
              <p>
                Welcome to <strong className="text-primary font-bold">Travelzeo</strong>. Travelzeo operates as a travel agency and booking request service located at {businessAddress.oneLine}. By accessing our website, submitting flight search requests, or communicating with our travel specialists, you agree to comply with and be bound by the following terms and conditions.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">2. Indicative Fares & Price Confirmations</h2>
              <p>
                All prices and indicative fares displayed on Travelzeo are estimates based on live airline system feeds and recent bookings. Submitting a flight request through Travelzeo does not constitute an instant confirmed airline ticket. Fares are only locked and ticketed after a Travelzeo representative verifies live seat availability and confirms final pricing with you via phone or email.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">3. Booking Inquiries & No Online Charge</h2>
              <p>
                No automatic online payment is charged at the initial step of submitting a flight search or booking request form on this website. Our team checks seat availability and contacts you directly at <strong className="text-primary">{salesPhone.display}</strong> or via your provided email address to finalize payment and ticket issuance.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">4. Cancellations, Changes & Service Fees</h2>
              <p>
                Any changes or cancellations to confirmed tickets are subject to the operating airline&apos;s tariff rules, penalty fees, and Travelzeo post-ticketing service fees. Requests to modify travel dates or passenger details prior to ticket issuance are free of charge. For complete details, please review our <Link href="/cancellation-policy" className="text-accent underline font-bold hover:text-primary">Cancellation & Refund Policy</Link>.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">5. Passports, Visas & Travel Documentation</h2>
              <p>
                Passengers are solely responsible for ensuring they hold valid travel documentation, including valid passports (minimum 6 months validity for international routes such as US to Mexico), visas, tourist cards, and required health certifications. Travelzeo is not liable for entry denial by border control authorities.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">6. Contact & Support Details</h2>
              <p>
                If you have questions regarding these Terms & Conditions or need assistance with your itinerary, please contact our support team at <strong className="text-primary">{contactEmail}</strong> or call toll-free at <strong className="text-primary">{salesPhone.display}</strong>.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
