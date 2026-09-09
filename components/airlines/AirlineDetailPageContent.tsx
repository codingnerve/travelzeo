"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { FlightSearch } from "@/components/flights/FlightSearch";
import { formatPrice } from "@/lib/utils";
import type { Airline } from "@/lib/mock/airlines";
import { getRouteSlugFromText } from "@/lib/mock/routes";

export function AirlineDetailPageContent({ airline }: { airline: Airline }) {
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
                <Link href="/airlines" className="hover:text-primary transition-colors">
                  Airlines
                </Link>
              </li>
              <li>&rarr;</li>
              <li className="text-primary font-bold">{airline.name}</li>
            </ol>
          </nav>
        </Container>
      </section>

      {/* Hero Banner */}
      <section>
        <Container>
          <div className="rounded-card border border-border bg-surface p-6 sm:p-10 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span className="flex size-16 items-center justify-center rounded-card bg-primary text-white text-xl font-extrabold shadow-card shrink-0">
                  {airline.code}
                </span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge tone={airline.type === "Full Service" ? "brand" : "accent"}>
                      {airline.type}
                    </Badge>
                    <span className="text-xs font-semibold uppercase text-muted tracking-wider">
                      {airline.country}
                    </span>
                  </div>
                  <h1 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl tracking-tight">
                    {airline.name} Flights
                  </h1>
                </div>
              </div>

              <div className="rounded-card bg-primary-soft p-5 text-right border border-border shrink-0">
                <span className="text-xs uppercase tracking-wider text-muted block font-semibold">
                  Starting up to
                </span>
                <span className="text-3xl font-extrabold text-primary block mt-0.5">
                  {formatPrice(airline.startingFareEstimate)}
                </span>
                <span className="text-xs text-muted block mt-0.5">
                  US & Mexico flights
                </span>
              </div>
            </div>

            {/* Hubs & Popular Routes Quick Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6 text-xs font-semibold">
              <div className="flex items-center gap-2 text-text">
                <Icon name="mapPin" size={16} className="text-secondary" />
                <span>Main Hubs:</span>
                <div className="flex flex-wrap gap-1.5 ml-1">
                  {airline.hubs.map((hub) => (
                    <span key={hub} className="rounded bg-surface-muted px-2.5 py-1 text-xs font-bold text-primary">
                      {hub}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Flight Search Widget for this Airline */}
      <section id="flight-search" className="scroll-mt-24">
        <Container>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-primary">Search & Request {airline.name} Flights</h2>
            <p className="mt-1 text-sm text-muted">
              Select your travel dates, cabin class, and passenger details to request live availability.
            </p>
          </div>
          <FlightSearch />
        </Container>
      </section>

      {/* Humanized Editorial Overview & Cabin Guide */}
      <section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Detailed Overview Card */}
              <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">
                  Flying with {airline.name}
                </h2>
                <p className="text-base text-text leading-relaxed">
                  {airline.description}
                </p>

                {/* Baggage Policy Highlight Box */}
                <div className="mt-6 rounded-field border border-secondary/30 bg-secondary-soft p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-white mt-0.5">
                      <Icon name="tag" size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-primary">Baggage & Allowance Policy</h3>
                      <p className="mt-1 text-xs text-text leading-relaxed">
                        {airline.baggagePolicy}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cabins & Inflight Perks */}
              <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                <h3 className="text-xl font-bold text-primary mb-4">
                  Cabin Options & Inflight Amenities
                </h3>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Available Cabins
                    </h4>
                    <ul className="space-y-2 text-sm text-text">
                      {airline.cabins.map((cab) => (
                        <li key={cab} className="flex items-center gap-2 font-semibold">
                          <Icon name="seat" size={16} className="text-secondary" />
                          <span>{cab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Inflight Perks & Facilities
                    </h4>
                    <ul className="space-y-2 text-sm text-text">
                      {airline.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2 font-semibold">
                          <Icon name="check" size={16} className="text-success" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sample Flight Timings Table */}
              {airline.sampleSchedules && airline.sampleSchedules.length > 0 && (
                <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                  <h3 className="text-xl font-bold text-primary mb-2">
                    Sample Flight Timings for {airline.name}
                  </h3>
                  <p className="text-xs text-muted mb-6">
                    Representative daily flight schedules operated by {airline.name} on popular US-Mexico routes.
                  </p>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-border text-xs uppercase tracking-wider text-muted font-bold">
                          <th className="pb-3 pr-4">Route</th>
                          <th className="pb-3 pr-4">Flight #</th>
                          <th className="pb-3 pr-4">Departure</th>
                          <th className="pb-3 pr-4">Arrival</th>
                          <th className="pb-3">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {airline.sampleSchedules.map((slot) => {
                          const routeSlug = getRouteSlugFromText(slot.route);
                          return (
                            <tr key={slot.flightNo} className="hover:bg-surface-muted/50 transition-colors">
                              <td className="py-3.5 pr-4 font-bold text-primary">
                                <Link href={`/flights/${routeSlug}`} className="hover:text-secondary hover:underline transition-colors">
                                  {slot.route}
                                </Link>
                              </td>
                              <td className="py-3.5 pr-4 text-xs font-semibold text-muted">{slot.flightNo}</td>
                              <td className="py-3.5 pr-4 font-semibold text-text">{slot.departure}</td>
                              <td className="py-3.5 pr-4 font-semibold text-text">{slot.arrival}</td>
                              <td className="py-3.5 text-xs text-muted font-medium">{slot.duration}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Carrier FAQs */}
              {airline.airlineFaqs && airline.airlineFaqs.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-primary">
                    Frequently Asked Questions about {airline.name}
                  </h3>
                  <Accordion items={airline.airlineFaqs} name="airline-faqs" />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Popular Routes Operated */}
              <div className="rounded-card border border-border bg-surface p-6 shadow-card">
                <h3 className="text-lg font-bold text-primary mb-3">Popular Routes Served</h3>
                <ul className="space-y-2.5 text-xs font-semibold text-text">
                  {airline.popularRoutes.map((rt) => {
                    const routeSlug = getRouteSlugFromText(rt);
                    return (
                      <li key={rt}>
                        <Link
                          href={`/flights/${routeSlug}`}
                          className="flex items-center gap-2 text-primary hover:text-secondary transition-colors"
                        >
                          <Icon name="arrowRight" size={14} className="text-secondary shrink-0" />
                          <span>{rt}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 border-t border-border pt-4">
                  <Link
                    href="/flights"
                    className="text-xs font-bold text-secondary uppercase tracking-wider hover:underline flex items-center gap-1"
                  >
                    View All US & Mexico Routes &rarr;
                  </Link>
                </div>
              </div>

              {/* Zero Upfront Charge Card */}
              <div className="rounded-card border border-border bg-surface-muted p-6">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary mb-3">
                  <Icon name="shield" size={20} />
                </div>
                <h4 className="text-sm font-bold text-primary">Zero Risk Booking Request</h4>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  Submitting a request for {airline.name} incurs no online charge. A Travelzeo representative confirms real-time seat availability and final fare prices before ticket issuance.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
