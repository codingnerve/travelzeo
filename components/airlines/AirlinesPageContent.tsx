"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { airlines, type Airline } from "@/lib/mock/airlines";
import { formatPrice } from "@/lib/utils";
import { salesPhone } from "@/lib/site";

const filterOptions = [
  { id: "all", label: "All Airlines" },
  { id: "us", label: "US Carriers" },
  { id: "international", label: "International" },
  { id: "mexico", label: "Mexico Carriers" },
  { id: "full", label: "Full Service" },
  { id: "lowcost", label: "Low-Cost" },
];

const quickRoutes = [
  { from: "New York", to: "Cancún", fare: "$290" },
  { from: "Los Angeles", to: "Mexico City", fare: "$240" },
  { from: "Dallas", to: "Cancún", fare: "$210" },
  { from: "Miami", to: "Cancún", fare: "$195" },
];

function getVisiblePages(current: number, total: number): (number | string)[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) {
    return [1, 2, 3, 4, 5, "...", total];
  }
  if (current >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, "...", current - 1, current, current + 1, "...", total];
}

export function AirlinesPageContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 9;

  const filteredAirlines = airlines.filter((airline) => {
    const matchesSearch =
      airline.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      airline.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      airline.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (airline.aliases && airline.aliases.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "us" && airline.country === "United States") ||
      (selectedFilter === "mexico" && airline.country === "Mexico") ||
      (selectedFilter === "international" && airline.country !== "United States" && airline.country !== "Mexico") ||
      (selectedFilter === "full" && airline.type === "Full Service") ||
      (selectedFilter === "lowcost" && airline.type === "Low Cost");

    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredAirlines.length / ITEMS_PER_PAGE);

  const paginatedAirlines = filteredAirlines.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleFilterChange = (id: string) => {
    setSelectedFilter(id);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="py-8 space-y-16">
      
      {/* 1. Hero Takeoff Banner (Takeoff Airplane Background) */}
      <section className="relative overflow-hidden py-16 lg:py-24 text-white border-b border-primary-hover shadow-panel">
        {/* Real Takeoff Airplane Photography Background */}
        <Image
          src="/images/takeoff_airplane_hero.jpg"
          alt="Passenger airliner taking off into golden sunset sky background"
          fill
          priority
          className="object-cover object-center brightness-[0.75] contrast-[1.05]"
          sizes="100vw"
        />
        {/* Ambient Dark Blue Gradient Overlay for High Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#072436] via-[#072436]/40 to-[#072436]/50" />

        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl tracking-tight leading-tight text-white">
              Ready For Your Next <span className="text-accent font-extrabold">Takeoff?</span>
            </h1>
            <p className="text-sm sm:text-base text-blue-100/90 font-medium max-w-xl mx-auto">
              Explore the best airlines and popular flight routes at the most incredible prices with Travelzeo.
            </p>

            {/* Simple Search Input */}
            <div className="mt-6 mx-auto max-w-xl">
              <div className="relative flex items-center">
                <Icon
                  name="search"
                  size={20}
                  className="absolute left-4 text-blue-200 pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search airline by name or code (e.g. American Airlines, AA, Aeroméxico)..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="h-12 w-full rounded-full border border-white/30 bg-black/40 pl-12 pr-10 text-sm font-semibold text-white placeholder:text-blue-100/70 outline-none focus:border-accent focus:bg-black/60 transition-all backdrop-blur-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => handleSearchChange("")}
                    className="absolute right-4 text-xs font-bold text-accent hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Quick Non-Stop Route Pills */}
            <div className="pt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-accent block mb-3">
                POPULAR NON-STOP FLIGHT ROUTES
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {quickRoutes.map((route, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-full bg-black/50 border border-white/20 px-3.5 py-1.5 text-xs text-white backdrop-blur-sm shadow-sm"
                  >
                    <span className="flex size-5 items-center justify-center rounded-full bg-accent text-slate-900 shrink-0">
                      <Icon name="plane" size={10} />
                    </span>
                    <span className="font-bold">{route.from}</span>
                    <span className="text-accent font-bold">➔</span>
                    <span className="font-bold">{route.to}</span>
                    <span className="ml-1 text-[11px] font-mono font-extrabold text-accent bg-accent/20 px-2 py-0.5 rounded-full">
                      {route.fare}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Partner Carriers Grid (3 Boxes Per Page + Slide Pagination) */}
      <section>
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">Partner Carriers</h2>
                <span className="h-0.5 w-8 bg-accent rounded-full inline-block" />
              </div>
              <p className="mt-1 text-sm text-muted">
                Showing {filteredAirlines.length} verified airline partner{filteredAirlines.length === 1 ? "" : "s"}
              </p>
            </div>

            {/* Filter Tabs Bar */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-surface-muted rounded-full border border-border">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleFilterChange(opt.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                    selectedFilter === opt.id
                      ? "bg-primary text-white shadow-card"
                      : "text-muted hover:text-primary hover:bg-surface"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Redesigned Airline Cards Grid (Showing 3 per page) */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedAirlines.map((airline) => (
              <RedesignedAirlineCard key={airline.id} airline={airline} />
            ))}
          </div>

          {/* Slide Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-6">
              <span className="text-xs font-semibold text-muted">
                Showing <strong className="text-primary">{((currentPage - 1) * ITEMS_PER_PAGE) + 1}</strong> - <strong className="text-primary">{Math.min(currentPage * ITEMS_PER_PAGE, filteredAirlines.length)}</strong> of <strong className="text-primary">{filteredAirlines.length}</strong> Partner Carriers
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-primary cursor-pointer disabled:cursor-not-allowed"
                >
                  <Icon name="arrowLeft" size={14} />
                  <span>Previous</span>
                </button>

                {/* Page Number Pills */}
                <div className="flex items-center gap-1">
                  {getVisiblePages(currentPage, totalPages).map((p, idx) =>
                    typeof p === "number" ? (
                      <button
                        key={p}
                        onClick={() => setCurrentPage(p)}
                        className={`size-8 rounded-full text-xs font-black transition-all cursor-pointer ${
                          currentPage === p
                            ? "bg-primary text-white shadow-card"
                            : "bg-surface-muted text-muted hover:bg-primary-soft hover:text-primary border border-border"
                        }`}
                      >
                        {p}
                      </button>
                    ) : (
                      <span key={`ellipsis-${idx}`} className="px-1 text-xs text-muted font-bold select-none">
                        ...
                      </span>
                    )
                  )}
                </div>

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-primary cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <Icon name="arrowRight" size={14} />
                </button>
              </div>
            </div>
          )}

          {filteredAirlines.length === 0 && (
            <div className="rounded-card border border-border bg-surface p-12 text-center shadow-card">
              <Icon name="plane" size={36} className="mx-auto text-muted mb-3" />
              <h3 className="text-lg font-bold text-primary">No airlines match your search</h3>
              <p className="mt-1 text-sm text-muted max-w-md mx-auto">
                We couldn&apos;t find any carrier matching &quot;{searchQuery}&quot;. Call our team at {salesPhone.display} for assistance with any carrier.
              </p>
              <Button
                variant="primary"
                size="md"
                className="mt-6"
                onClick={() => {
                  handleSearchChange("");
                  handleFilterChange("all");
                }}
              >
                Reset Search Filters
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* 3. "Plan your Next Big Adventure with Us" (Rich Dark Navy Theme) */}
      <section className="relative py-16 overflow-hidden bg-[#072436] text-white border-y border-white/10 shadow-raised">
        {/* Subtle Watermark Pattern Background */}
        <div 
          className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M40 0 L80 40 L40 80 L0 40 Z' fill='none' stroke='%2338bdf8' stroke-width='0.75'/%3E%3Ccircle cx='40' cy='40' r='18' fill='none' stroke='%2338bdf8' stroke-width='0.5'/%3E%3Cpath d='M40 10 L40 70 M10 40 L70 40' stroke='%2338bdf8' stroke-width='0.5'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '70px 70px'
          }}
        />

        <Container className="relative z-10">
          <div className="max-w-4xl space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-accent block mb-1">
                MEMORABLE TRAVEL EXPERIENCES
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Plan your <span className="text-accent font-extrabold">Next Big Adventure</span> with Us
              </h2>
            </div>

            <div className="space-y-4 text-sm text-blue-100/90 leading-relaxed font-medium">
              <p>
                Your bags are gathering dust in the corner! What happened to those trips that you were ready to go for? Those plans about road trips, beach strolls, walking through local night markets and the big talk of &ldquo;we should really do this&rdquo; is still sitting in your group chat. That needs to end soon!
              </p>
              <p>
                Choose your destination, we&apos;ve got the perfect deals just for you. You just focus on packing your bags and making beautiful memories, we&apos;ll take care of other flight logistics.
              </p>
              <p>
                We&apos;ll help you in comparing fares and find the best options for you to spend more on shopping and less on your flight tickets. From the mountains to the tropical beaches, we make your travel more affordable.
              </p>
            </div>

            <ul className="space-y-3 pt-2">
              <li className="flex items-center gap-3 text-sm font-bold text-white">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent text-slate-900 shrink-0 font-extrabold">
                  <Icon name="check" size={14} />
                </span>
                <span>Fly to your favorite destination with verified best deals.</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-white">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent text-slate-900 shrink-0 font-extrabold">
                  <Icon name="check" size={14} />
                </span>
                <span>Travel worldwide with top-rated US & Mexico partner airlines.</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-white">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent text-slate-900 shrink-0 font-extrabold">
                  <Icon name="check" size={14} />
                </span>
                <span>Trust us, we&apos;re here to assist you whenever you need.</span>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      {/* 4. "Are You Ready With Your Boarding Details?" (Ice-Blue Gradient Theme) */}
      <section>
        <Container>
          <div className="rounded-[2rem] border border-secondary/20 bg-gradient-to-br from-[#f0f9ff] via-[#e0f2fe] to-[#f8fafc] p-8 lg:p-12 shadow-raised grid gap-8 lg:grid-cols-12 items-center">
            
            {/* Left Content & Stats */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <Badge tone="brand" className="bg-primary text-white border-none">Fast & Simple Booking</Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b3a53] leading-tight">
                  Are You Ready With Your Boarding Details?
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  Stop thinking anymore! Request your tickets to the places you have been longing to go for a long time.
                </p>
              </div>

              {/* 3 Stat Boxes Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-card bg-white border border-secondary/20 p-4 text-center shadow-card">
                  <span className="block text-xl font-black text-[#0b3a53] font-mono">500+</span>
                  <span className="text-[11px] font-bold text-slate-600 leading-tight block mt-0.5">
                    Customer Service
                  </span>
                </div>
                <div className="rounded-card bg-white border border-secondary/20 p-4 text-center shadow-card">
                  <span className="block text-xl font-black text-[#0b3a53] font-mono">320+</span>
                  <span className="text-[11px] font-bold text-slate-600 leading-tight block mt-0.5">
                    Destinations Available
                  </span>
                </div>
                <div className="rounded-card bg-white border border-secondary/20 p-4 text-center shadow-card">
                  <span className="block text-xl font-black text-[#0b3a53] font-mono">100+</span>
                  <span className="text-[11px] font-bold text-slate-600 leading-tight block mt-0.5">
                    Deals for You
                  </span>
                </div>
              </div>

              {/* Ring Us CTA Button */}
              <div className="pt-2">
                <a
                  href={salesPhone.href}
                  className="inline-flex items-center gap-3 rounded-card bg-[#0b3a53] px-6 py-3.5 text-sm font-extrabold text-white shadow-card hover:bg-secondary transition-colors"
                >
                  <Icon name="phone" size={18} />
                  <span>RING US NOW: {salesPhone.display}</span>
                </a>
              </div>
            </div>

            {/* Right Photo Card with Overlay */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[1.5rem] shadow-raised min-h-[300px] lg:min-h-[340px] group">
                <Image
                  src="/images/destinations/cancun.jpg"
                  alt="Airplane runway at sunset"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                
                {/* Overlay Badge Card */}
                <div className="absolute bottom-4 left-4 right-4 rounded-card bg-white/95 backdrop-blur-md p-4 shadow-card border border-white/40">
                  <h4 className="text-sm font-extrabold text-primary">
                    Your Next Adventure is Waiting
                  </h4>
                  <p className="text-xs text-muted mt-0.5 font-medium">
                    Unlock amazing offers and fly to your next dream destination.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 5. "Your Every Trip is a New Story Worth Telling" (Wide & Light Theme) */}
      <section className="relative py-16 overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border-y border-border">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b3a53] leading-tight tracking-tight">
                Your Every Trip is a <span className="text-secondary font-extrabold">New Story</span> Worth Telling
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Don&apos;t put your trip on hold anymore. Whether you want to explore new cities or chase the sunsets, we&apos;ll find the best deals for you. Pack your bags and enjoy your flight with verified passenger support.
              </p>
              
              <div className="pt-2">
                <a
                  href={salesPhone.href}
                  className="inline-flex items-center gap-2.5 rounded-card bg-[#0b3a53] px-6 py-3.5 text-sm font-extrabold text-white shadow-card hover:bg-secondary transition-colors"
                >
                  <Icon name="phone" size={16} />
                  <span>Call to Request Quote</span>
                </a>
              </div>
            </div>

            {/* Right 4 Stats Cards Grid (Clean White Light Cards) */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-card bg-surface border border-border p-6 text-center shadow-card hover:shadow-raised transition-all">
                <span className="block text-3xl font-black text-[#0b3a53] font-mono">15+</span>
                <span className="text-xs font-bold text-slate-600 mt-1 block">Unique Destinations</span>
              </div>

              <div className="rounded-card bg-surface border border-border p-6 text-center shadow-card hover:shadow-raised transition-all">
                <span className="block text-3xl font-black text-[#0b3a53] font-mono">200+</span>
                <span className="text-xs font-bold text-slate-600 mt-1 block">Accommodations Available</span>
              </div>

              <div className="rounded-card bg-surface border border-border p-6 text-center shadow-card hover:shadow-raised transition-all">
                <span className="block text-3xl font-black text-[#0b3a53] font-mono">350+</span>
                <span className="text-xs font-bold text-slate-600 mt-1 block">Happy Travelers</span>
              </div>

              <div className="rounded-card bg-surface border border-border p-6 text-center shadow-card hover:shadow-raised transition-all">
                <span className="block text-3xl font-black text-[#0b3a53] font-mono">20+</span>
                <span className="text-xs font-bold text-slate-600 mt-1 block">International Locations</span>
              </div>
            </div>

          </div>
        </Container>
      </section>

    </div>
  );
}

/**
 * Redesigned Partner Carrier Card Component
 */
function RedesignedAirlineCard({ airline }: { airline: Airline }) {
  return (
    <article className="flex flex-col rounded-[1.25rem] border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-raised overflow-hidden border-t-4 border-t-accent">
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Header: Airline Code Pill + Name & Type */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-field bg-primary text-white text-base font-black tracking-tight shadow-card shrink-0">
              {airline.code}
            </span>
            <div>
              <h3 className="text-base font-extrabold text-primary leading-tight">{airline.name}</h3>
              <p className="text-xs font-semibold text-muted mt-0.5">{airline.country}</p>
            </div>
          </div>
          <span className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-extrabold text-amber-600 border border-accent/30 shrink-0">
            {airline.type}
          </span>
        </div>

        {/* Summary Description */}
        <p className="text-xs leading-relaxed text-muted font-medium">
          {airline.summary}
        </p>

        {/* Hubs & Included Amenities */}
        <div className="space-y-3 border-t border-border pt-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">
              Primary Flight Hubs
            </span>
            <div className="flex flex-wrap gap-1">
              {airline.hubs.slice(0, 3).map((hub) => (
                <span
                  key={hub}
                  className="rounded-full bg-surface-muted px-2.5 py-0.5 text-[11px] font-bold text-primary border border-border"
                >
                  {hub}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">
              Key Carrier Features
            </span>
            <ul className="space-y-1 text-xs text-muted font-medium">
              {airline.features.map((feat) => (
                <li key={feat} className="flex items-center gap-1.5">
                  <Icon name="check" size={14} className="text-success shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Card Footer Bar: Price & Detail Button */}
      <div className="bg-surface-muted px-6 py-4 border-t border-border flex items-center justify-between">
        <div>
          <span className="text-[11px] text-muted block font-medium">Starting up to</span>
          <span className="text-lg font-black text-primary font-mono">
            {formatPrice(airline.startingFareEstimate)}
          </span>
        </div>

        <Link href={`/airlines/${airline.slug}`}>
          <Button variant="primary" size="sm" className="rounded-full font-bold px-4">
            View Details ➔
          </Button>
        </Link>
      </div>
    </article>
  );
}

