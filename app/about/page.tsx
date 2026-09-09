import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { businessAddress, contactEmail, contactEmailHref, salesPhone } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Travelzeo, a travel agency in Sheridan, Wyoming providing flight, rail and car rental search with booking handled by our team.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="py-6 space-y-16">
      {/* Full-Width Stretched Hero Banner */}
      <section className="relative overflow-hidden w-full bg-gradient-to-r from-[#072436] via-[#0b3a53] to-[#08283c] py-12 sm:py-16 text-white shadow-xl border-b border-primary-hover">
        <Container>
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge tone="accent" className="px-3.5 py-1 text-xs font-bold">
              ABOUT TRAVELZEO
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Making Every Journey <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-accent to-amber-200">Fulfilling & Seamless</span>
            </h1>
            <p className="text-xs sm:text-sm text-blue-100/90 font-medium max-w-xl mx-auto leading-relaxed">
              At Travelzeo, we combine intuitive flight search technology with personalized agent care to deliver optimal airfare choices.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission & Story Section */}
      <section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge tone="brand" className="px-3 py-0.5 text-[11px] font-bold">OUR MISSION</Badge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-primary tracking-tight">
                Dedicated to Simplifying US & Mexico Travel
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed font-medium">
                Operating from Sheridan, Wyoming, <strong className="text-primary">Travelzeo</strong> was built on a simple promise: to help travelers find the best non-stop flight connections, transparent fares, and genuine human support without complex online checkout hoops.
              </p>
              <p className="text-xs sm:text-sm text-muted leading-relaxed font-medium">
                Whether you are booking a family beach getaway to Cancún, a cultural exploration in Mexico City, or a corporate flight across North America, our travel specialists ensure your itinerary is verified and tailored to your travel dates.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-card space-y-4">
              <h3 className="text-lg font-extrabold text-primary border-b border-border pb-3">Company Overview</h3>
              <ul className="space-y-3.5 text-xs">
                <li className="flex items-start gap-3">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                    <Icon name="mapPin" size={14} />
                  </span>
                  <div>
                    <span className="block font-bold text-primary">Headquarters</span>
                    <address className="not-italic text-muted">{businessAddress.oneLine}</address>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-accent/20 text-slate-900 shrink-0 mt-0.5 font-bold">
                    <Icon name="phone" size={14} />
                  </span>
                  <div>
                    <span className="block font-bold text-primary">Toll-Free Booking Desk</span>
                    <a href={salesPhone.href} className="text-accent font-black hover:underline">{salesPhone.display}</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-secondary-soft text-secondary shrink-0 mt-0.5">
                    <Icon name="mail" size={14} />
                  </span>
                  <div>
                    <span className="block font-bold text-primary">Customer Email</span>
                    <a href={contactEmailHref} className="text-muted hover:text-secondary transition-colors">{contactEmail}</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 4 Core Pillars */}
      <section className="bg-surface-muted py-12 border-y border-border">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl font-extrabold text-primary">The Travelzeo Difference</h2>
            <p className="text-xs text-muted mt-1">Why travelers choose us for flight search and booking assistance</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-3">
              <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Icon name="search" size={20} />
              </div>
              <h3 className="font-extrabold text-primary text-sm">Straightforward Search</h3>
              <p className="text-xs text-muted leading-relaxed">
                Easily search one-way, round-trip, and multi-city flights with your preferred cabin class.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-3">
              <div className="size-10 rounded-xl bg-accent/20 text-slate-900 flex items-center justify-center font-bold">
                <Icon name="tag" size={20} />
              </div>
              <h3 className="font-extrabold text-primary text-sm">Indicative Fare Quotes</h3>
              <p className="text-xs text-muted leading-relaxed">
                Clear estimated pricing displaying taxes and fees upfront before final agent verification.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-3">
              <div className="size-10 rounded-xl bg-secondary-soft text-secondary flex items-center justify-center">
                <Icon name="request" size={20} />
              </div>
              <h3 className="font-extrabold text-primary text-sm">No Online Charge</h3>
              <p className="text-xs text-muted leading-relaxed">
                Submitting a flight request takes 0 online payment until your ticket details are confirmed with an agent.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-3">
              <div className="size-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
                <Icon name="support" size={20} />
              </div>
              <h3 className="font-extrabold text-primary text-sm">Real Agent Care</h3>
              <p className="text-xs text-muted leading-relaxed">
                Our specialists review every itinerary to ensure non-stop routing and seat availability.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
