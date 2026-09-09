import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { businessAddress, contactEmail, salesPhone } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Travelzeo protects and handles your personal data, booking preferences, passenger information, and communication security.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <div className="py-6 space-y-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden w-full bg-gradient-to-r from-[#072436] via-[#0b3a53] to-[#08283c] py-12 text-white shadow-xl border-b border-primary-hover">
        <Container>
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge tone="accent" className="px-3.5 py-1 text-xs font-bold">
              DATA PRIVACY & SECURITY
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-blue-100/90 font-medium max-w-xl mx-auto leading-relaxed">
              Travelzeo is committed to safeguarding your privacy and ensuring your personal information is protected.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-8 rounded-3xl border border-border bg-surface p-6 sm:p-10 shadow-card text-xs sm:text-sm text-muted leading-relaxed">
            <div>
              <h2 className="text-xl font-black text-primary mb-2">1. Information We Collect</h2>
              <p>
                When you submit a flight search request, subscribe to price drop alerts, or contact our customer support team, <strong className="text-primary font-bold">Travelzeo</strong> collects essential information required to service your request. This includes your name, email address, phone number, travel dates, departure/destination airports, and passenger preferences.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">2. How We Use Your Information</h2>
              <p>
                Your information is used strictly to process flight booking requests, verify seat availability with partner airlines, provide live phone assistance, send order status updates, and notify you of promotional airfares when requested. We do not sell or rent your personal information to third-party marketers.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">3. Information Sharing with Airlines & Partners</h2>
              <p>
                To complete flight reservations and issue tickets, passenger details are securely transmitted to operating airlines, Global Distribution Systems (GDS), and authorized ticketing partners. All third-party providers are required to adhere to industry security standards.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">4. Data Security & Storage</h2>
              <p>
                We employ industry-standard encryption, SSL data transfers, and secure server protocols to protect your personal information against unauthorized access, alteration, or disclosure.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">5. Cookies & Analytics</h2>
              <p>
                Travelzeo uses standard cookies and web analytics tools to enhance site navigation, remember your search preferences, and analyze site performance. You can manage or disable cookie preferences through your browser settings.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <h2 className="text-xl font-black text-primary mb-2">6. Your Privacy Rights & Contact</h2>
              <p>
                You have the right to request access to, correction of, or deletion of your personal data held by Travelzeo. To exercise your privacy rights or unsubscribe from fare alerts, please email <strong className="text-primary">{contactEmail}</strong> or call us at <strong className="text-primary">{salesPhone.display}</strong>. Written requests can be sent to Travelzeo, {businessAddress.oneLine}.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
