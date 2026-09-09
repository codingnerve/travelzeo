import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { contactEmail, salesPhone } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description:
    "Understand Travelzeo ticket cancellation rules, pre-issuance free cancellations, airline refund guidelines, and refund turnaround timelines.",
  alternates: { canonical: "/cancellation-policy" },
};

export default function CancellationPolicyPage() {
  return (
    <div className="py-6 space-y-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden w-full bg-gradient-to-r from-[#072436] via-[#0b3a53] to-[#08283c] py-12 text-white shadow-xl border-b border-primary-hover">
        <Container>
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge tone="accent" className="px-3.5 py-1 text-xs font-bold">
              REFUND & CANCELLATION GUIDANCE
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Cancellation & Refund Policy
            </h1>
            <p className="text-xs sm:text-sm text-blue-100/90 font-medium max-w-xl mx-auto leading-relaxed">
              Clear rules regarding flight cancellations, pre-ticketing modifications, airline refund guidelines, and processing timelines.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10 shadow-card text-xs sm:text-sm text-muted leading-relaxed">
            <div>
              <h2 className="text-xl font-black text-primary mb-2">1. Pre-Issuance Cancellation (100% Free)</h2>
              <p>
                Submitting a flight booking request on <strong className="text-primary font-bold">Travelzeo</strong> creates a fare inquiry and availability request. If you decide to cancel or modify your request before our agent team confirms live pricing and issues your ticket, <strong className="text-primary">no fee or penalty applies</strong>.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">2. Post-Ticketing Cancellation Rules</h2>
              <p>
                Once a ticket has been confirmed and issued, all cancellations and modifications are governed by the operating airline&apos;s fare rules, penalty fees, and Travelzeo service fees. Refundable tickets will be processed in accordance with airline conditions, while non-refundable tickets may offer airline credit for future travel minus applicable change fees.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">3. 24-Hour Flexible Cancellation Window</h2>
              <p>
                For eligible flights departing more than 7 days from booking, ticket cancellations requested within 24 hours of issuance may qualify for full or partial refunds under applicable Department of Transportation (DOT) and airline 24-hour booking rules.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">4. Refund Processing Timelines</h2>
              <p>
                Approved refunds are credited back to the original form of payment. Processing times vary by airline and financial institution, typically taking <strong className="text-primary font-bold">7 to 14 business days</strong> for card statement reflections.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">5. Involuntary Flight Cancellations & Schedule Changes</h2>
              <p>
                In the event an airline cancels a flight or significantly alters departure times, Travelzeo assists passengers with obtaining rebooking options or eligible involuntary refunds provided by the carrier.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">6. How to Request a Cancellation</h2>
              <p>
                To request a cancellation or ticket modification, please contact our dedicated support desk immediately at <strong className="text-primary">{contactEmail}</strong> or call toll-free at <strong className="text-primary">{salesPhone.display}</strong>. Please have your booking reference number ready.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
