"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { FlightSearch } from "@/components/flights/FlightSearch";
import { RouteCard } from "@/components/flights/RouteCard";
import { WhyTravelzeo } from "@/components/home/WhyTravelzeo";
import { popularRoutes } from "@/lib/mock/routes";
import { homeFaqs } from "@/lib/mock/content";

const routeCategories = [
  { id: "all", label: "All US & Mexico Routes" },
  { id: "cancun", label: "To Cancún (CUN)" },
  { id: "mexico-city", label: "To Mexico City (MEX)" },
  { id: "cabo", label: "To Cabo San Lucas (SJD)" },
  { id: "short", label: "Under 3 Hours" },
];

export function FlightsPageContent() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredRoutes = popularRoutes.filter((route) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "cancun") return route.to.code === "CUN";
    if (activeCategory === "mexico-city") return route.to.code === "MEX";
    if (activeCategory === "cabo") return route.to.code === "SJD";
    if (activeCategory === "short") return route.typicalDuration.startsWith("1h") || route.typicalDuration.startsWith("2h");
    return true;
  });

  return (
    <div className="py-10 space-y-16">
      {/* Hero Section with Search Form */}
      <section className="relative overflow-hidden">
        <Container>
          <div className="mx-auto max-w-3xl text-center mb-8">
            <Badge tone="brand" className="mb-4">
              Flight Search & Requests
            </Badge>
            <h1 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl tracking-tight">
              Compare & Request Flight Tickets Easily
            </h1>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Search departure cities, travel dates and cabin classes. Submit a booking request to lock in fares with dedicated Travelzeo specialist verification.
            </p>
          </div>

          <FlightSearch />
        </Container>
      </section>

      {/* Popular Routes Section with Filter */}
      <section className="bg-surface-muted py-12 border-y border-border">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <Badge tone="accent" className="mb-2">Featured Itineraries</Badge>
              <h2 className="text-2xl font-bold text-primary sm:text-3xl">Popular Flight Routes</h2>
              <p className="mt-1 text-sm text-muted">Indicative fares for frequently booked international flight routes.</p>
            </div>
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {routeCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeCategory === cat.id
                      ? "bg-primary text-white shadow-card"
                      : "bg-surface text-muted hover:bg-primary-soft hover:text-primary border border-border"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRoutes.map((route) => (
              <RouteCard key={route.slug} route={route} />
            ))}
          </div>

          {filteredRoutes.length === 0 && (
            <div className="rounded-card border border-border bg-surface p-8 text-center">
              <Icon name="info" size={32} className="mx-auto text-muted mb-2" />
              <p className="text-base font-semibold text-primary">No routes found for this filter</p>
              <p className="mt-1 text-sm text-muted">Try selecting another category or use the custom flight search widget above.</p>
            </div>
          )}
        </Container>
      </section>

      {/* Decorative Feature Highlights Section */}
      <WhyTravelzeo />

      {/* Flight Search FAQ Section */}
      <section className="bg-surface py-12 border-t border-border">
        <Container>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Common Questions About Flight Booking Requests"
            description="Have questions about how we handle flight reservations? Find quick answers below."
          />

          <div className="mt-10 mx-auto max-w-3xl">
            <Accordion items={homeFaqs} name="flight-faqs" />
          </div>
        </Container>
      </section>
    </div>
  );
}
