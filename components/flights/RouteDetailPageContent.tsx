"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { Media } from "@/components/ui/Media";
import { FlightSearch } from "@/components/flights/FlightSearch";
import { formatPrice } from "@/lib/utils";
import type { PopularRoute } from "@/lib/mock/routes";

export function RouteDetailPageContent({ route }: { route: PopularRoute }) {
  return (
    <div className="py-10 space-y-12">
      {/* Breadcrumb Navigation */}
      <section>
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>&rarr;</li>
              <li>
                <Link href="/flights" className="hover:text-primary transition-colors">
                  Flights
                </Link>
              </li>
              <li>&rarr;</li>
              <li className="text-primary font-bold">
                {route.from.city} to {route.to.city}
              </li>
            </ol>
          </nav>
        </Container>
      </section>

      {/* Hero Banner with Route Image */}
      <section>
        <Container>
          <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
            <div className="grid gap-6 lg:grid-cols-12 items-center">
              <div className="p-6 sm:p-10 lg:col-span-7">
                <Badge tone="brand" className="mb-3">
                  Flight Route Overview
                </Badge>
                <h1 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl tracking-tight">
                  {route.from.city} ({route.from.code}) to {route.to.city} ({route.to.code}) Flights
                </h1>
                <p className="mt-2 text-sm text-muted">
                  {route.from.airportName} &rarr; {route.to.airportName}
                </p>

                <div className="mt-6 flex items-center gap-4">
                  <div className="rounded-card bg-primary-soft p-4 border border-border">
                    <span className="text-xs uppercase tracking-wider text-muted block font-semibold">
                      Starting up to
                    </span>
                    <span className="text-2xl font-extrabold text-primary block mt-0.5">
                      {formatPrice(route.indicativeFare, route.currency)}
                    </span>
                    <span className="text-[11px] text-muted block mt-0.5">
                      {route.nonStopAvailable ? "Non-stop typical fare" : "Connecting fare"}
                    </span>
                  </div>
                </div>

                {/* Quick Stats Badges */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
                  <div className="flex items-center gap-2 rounded-field bg-surface-muted px-3 py-2 text-xs font-semibold text-text">
                    <Icon name="clock" size={15} className="text-secondary" />
                    <span>Duration: {route.typicalDuration}</span>
                  </div>

                  <div className="flex items-center gap-2 rounded-field bg-surface-muted px-3 py-2 text-xs font-semibold text-text">
                    <Icon name="plane" size={15} className="text-secondary" />
                    <span>{route.nonStopAvailable ? "Direct Non-Stop Available" : "Connecting Flight"}</span>
                  </div>

                  <div className="flex items-center gap-2 rounded-field bg-surface-muted px-3 py-2 text-xs font-semibold text-text">
                    <Icon name="shield" size={15} className="text-success" />
                    <span>Verified Fares</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 h-full min-h-[260px]">
                <Media
                  image={route.image}
                  label={`${route.from.city} to ${route.to.city}`}
                  className="h-full w-full object-cover rounded-b-card lg:rounded-r-card lg:rounded-bl-none"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Embedded Flight Search Widget */}
      <section id="search-widget" className="scroll-mt-24">
        <Container>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-primary">Search & Request This Flight</h2>
            <p className="mt-1 text-sm text-muted">
              Select your travel dates, cabin class, and number of passengers to send a booking request.
            </p>
          </div>
          <FlightSearch />
        </Container>
      </section>

      {/* Humanized Route Description */}
      <section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Editorial Article */}
            <div className="lg:col-span-2 space-y-8">
              <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">
                  About Flying from {route.from.city} to {route.to.city}
                </h2>
                <p className="text-base text-text leading-relaxed font-normal">
                  {route.description}
                </p>

                {/* Best Time to Fly Advice Box */}
                <div className="mt-6 rounded-field border border-secondary/30 bg-secondary-soft p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-white mt-0.5">
                      <Icon name="sparkles" size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-primary">Travel Specialist Tip</h3>
                      <p className="mt-1 text-xs text-text leading-relaxed">
                        {route.bestTimeToFly}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sample Flight Schedule Table */}
              <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                <h3 className="text-xl font-bold text-primary mb-2">
                  Sample Flight Timings & Departures
                </h3>
                <p className="text-xs text-muted mb-6">
                  Typical daily departures for {route.from.city} ({route.from.code}) to {route.to.city} ({route.to.code}). Schedules fluctuate by season.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase tracking-wider text-muted font-bold">
                        <th className="pb-3 pr-4">Service Type</th>
                        <th className="pb-3 pr-4">Flight #</th>
                        <th className="pb-3 pr-4">Departure</th>
                        <th className="pb-3 pr-4">Arrival</th>
                        <th className="pb-3">Cabin Options</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {route.sampleSchedules.map((slot) => (
                        <tr key={slot.flightNo} className="hover:bg-surface-muted/50 transition-colors">
                          <td className="py-3.5 pr-4 font-bold text-primary">{slot.serviceType}</td>
                          <td className="py-3.5 pr-4 text-xs font-semibold text-muted">{slot.flightNo}</td>
                          <td className="py-3.5 pr-4 font-semibold text-text">{slot.departure}</td>
                          <td className="py-3.5 pr-4 font-semibold text-text">{slot.arrival}</td>
                          <td className="py-3.5 text-xs text-muted font-medium">{slot.cabin}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Helpful Pre-flight Advice */}
              <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                <h3 className="text-xl font-bold text-primary mb-4">
                  Pre-Flight Checklist for {route.to.city}
                </h3>
                <ul className="space-y-3">
                  {route.travelTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-text leading-relaxed">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary text-xs font-extrabold mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Route FAQs */}
              {route.routeFaqs && route.routeFaqs.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-primary">
                    Frequently Asked Questions for {route.from.city} to {route.to.city}
                  </h3>
                  <Accordion items={route.routeFaqs} name="route-faqs" />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Service Types Box */}
              <div className="rounded-card border border-border bg-surface p-6 shadow-card">
                <h3 className="text-lg font-bold text-primary mb-3">Route Service Options</h3>
                <p className="text-xs text-muted mb-4">
                  Available flight connection types on this route:
                </p>
                <div className="flex flex-wrap gap-2">
                  {route.operatingTypes.map((type) => (
                    <span
                      key={type}
                      className="rounded-field border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-primary"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Travelzeo Booking Request Guarantee */}
              <div className="rounded-card border border-border bg-surface-muted p-6">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary mb-3">
                  <Icon name="shield" size={20} />
                </div>
                <h4 className="text-sm font-bold text-primary">Zero Risk Booking Request</h4>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  Submitting a request on this route incurs no payment or credit card charge. A Travelzeo specialist confirms real-time seat availability and final fare prices directly with you.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
