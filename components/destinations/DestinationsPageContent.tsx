"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { destinations } from "@/lib/mock/destinations";
import { salesPhone } from "@/lib/site";

const vibeFilters = [
  { label: "All Destinations", value: "All", icon: "mapPin" },
  { label: "Beaches & Resorts", value: "Beaches", icon: "sparkles" },
  { label: "Culture & History", value: "Culture", icon: "star" },
  { label: "City Escapes", value: "City breaks", icon: "mapPin" },
  { label: "Food & Dining", value: "Food", icon: "star" },
];

const popularGateways = [
  { city: "Cancún", code: "CUN", country: "Mexico", region: "Caribbean Coast" },
  { city: "Mexico City", code: "MEX", country: "Mexico", region: "Colonial Heart" },
  { city: "Cabo San Lucas", code: "SJD", country: "Mexico", region: "Baja Pacific" },
  { city: "Miami", code: "MIA", country: "USA", region: "Florida Coast" },
  { city: "Guadalajara", code: "GDL", country: "Mexico", region: "Jalisco Region" },
  { city: "Puerto Vallarta", code: "PVR", country: "Mexico", region: "Pacific Riviera" },
];

const featuredSpotlights = [
  {
    title: "Mexican Caribbean Riviera",
    subtitle: "Cancún, Cozumel & Riviera Maya",
    badge: "Most Popular Beach Destination",
    description: "Enjoy pristine white sand beaches, crystal-clear turquoise ocean waters, and world-class luxury all-inclusive resorts with direct flight access from over 40 US airports.",
    image: "/images/destinations/cancun.jpg",
    tags: ["White Sand Beaches", "Direct US Flights", "All-Inclusive Resorts"],
    flightTime: "2h 30m avg from US South",
    slug: "cancun",
  },
  {
    title: "Metropolitan & Cultural Capital",
    subtitle: "Mexico City (MEX)",
    badge: "Top Cultural & Culinary Hub",
    description: "Immerse yourself in centuries of rich history, world-renowned museums in Chapultepec, Michelin-praised street food & fine dining in Roma Norte and Condesa.",
    image: "/images/destinations/mexico-city.jpg",
    tags: ["World-Class Dining", "Historic Zócalo", "Vibrant Arts Scene"],
    flightTime: "3h 15m avg from US Hubs",
    slug: "mexico-city",
  },
];

export function DestinationsPageContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVibe, setSelectedVibe] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 3;

  const filteredDestinations = destinations.filter((dest) => {
    const matchesSearch =
      dest.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.airportCode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesVibe =
      selectedVibe === "All" ||
      dest.highlights.some(
        (h) => h.toLowerCase() === selectedVibe.toLowerCase()
      );

    return matchesSearch && matchesVibe;
  });

  const totalPages = Math.ceil(filteredDestinations.length / ITEMS_PER_PAGE);

  const paginatedDestinations = filteredDestinations.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleVibeChange = (vibe: string) => {
    setSelectedVibe(vibe);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="py-6 space-y-16">
      
      {/* 1. Unique Hero Section: Traveler's Explorer Layout */}
      <section className="relative overflow-hidden rounded-3xl bg-[#08283b] text-white shadow-2xl border border-primary-hover mx-4 sm:mx-6 lg:mx-8">
        {/* Background Visual Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#1677a8]/40 via-[#072436]/90 to-[#041622] pointer-events-none" />
        
        {/* Subtle Destination Photo Backdrop with Soft Blur */}
        <Image
          src="/images/destinations/cancun.jpg"
          alt="Tropical paradise destination backdrop"
          fill
          priority
          className="object-cover object-center opacity-25 mix-blend-overlay"
          sizes="100vw"
        />

        <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:py-20 max-w-5xl mx-auto text-center space-y-6">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            Discover Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-accent to-amber-200">Unforgettable Gateway</span>
          </h1>

          <p className="text-sm sm:text-base text-blue-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
            Compare non-stop flight connections, airport guides, and handpicked local highlights for premier vacation spots across North America.
          </p>

          {/* Search Bar Widget */}
          <div className="mx-auto max-w-2xl pt-2">
            <div className="relative flex items-center shadow-raised rounded-2xl overflow-hidden">
              <Icon
                name="search"
                size={20}
                className="absolute left-4 text-blue-300 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search city, country, or airport code (e.g. Cancún, CUN, Mexico City)..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="h-14 w-full border border-white/20 bg-slate-950/70 pl-12 pr-24 text-sm font-semibold text-white placeholder:text-blue-200/60 outline-none focus:border-accent focus:bg-slate-950/90 transition-all backdrop-blur-md"
              />
              {searchQuery ? (
                <button
                  onClick={() => handleSearchChange("")}
                  className="absolute right-4 text-xs font-extrabold text-accent hover:underline cursor-pointer"
                >
                  Clear search
                </button>
              ) : (
                <span className="absolute right-4 hidden sm:inline-block rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-mono text-blue-200 border border-white/10">
                  Quick Search
                </span>
              )}
            </div>
          </div>

          {/* Gateway Quick Selector Pills */}
          <div className="pt-4 border-t border-white/10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-accent/90 block mb-3">
              Popular Airport Gateways
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {popularGateways.map((gw) => (
                <button
                  key={gw.code}
                  onClick={() => handleSearchChange(gw.code)}
                  className="flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3 py-1.5 text-xs text-white backdrop-blur-sm hover:bg-accent hover:text-slate-950 hover:border-accent transition-all cursor-pointer group"
                >
                  <span className="font-extrabold group-hover:text-slate-950">{gw.city}</span>
                  <span className="font-mono font-black text-accent group-hover:text-slate-950 bg-black/40 group-hover:bg-slate-950/20 px-1.5 py-0.5 rounded text-[11px]">
                    {gw.code}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Destination Showcase Grid (3-Box Slide Pagination) */}
      <section>
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 border-b border-border pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon name="mapPin" size={16} />
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Curated Travel Guides
                </h2>
              </div>
              <p className="mt-1 text-sm text-muted">
                Showing {filteredDestinations.length} destination guide{filteredDestinations.length === 1 ? "" : "s"}
              </p>
            </div>

            {/* Vibe Category Filters */}
            <div className="flex flex-wrap items-center gap-2 bg-surface-muted p-1.5 rounded-2xl border border-border">
              {vibeFilters.map((vibe) => (
                <button
                  key={vibe.value}
                  onClick={() => handleVibeChange(vibe.value)}
                  className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    selectedVibe === vibe.value
                      ? "bg-primary text-white shadow-md"
                      : "text-muted hover:text-primary hover:bg-surface"
                  }`}
                >
                  <span>{vibe.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid (3 Per Page) */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedDestinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>

          {/* Slide Pagination Bar */}
          {totalPages > 1 && (
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-6 bg-surface-muted/60 p-4 rounded-2xl border">
              <span className="text-xs font-semibold text-muted">
                Showing <strong className="text-primary">{((currentPage - 1) * ITEMS_PER_PAGE) + 1}</strong> - <strong className="text-primary">{Math.min(currentPage * ITEMS_PER_PAGE, filteredDestinations.length)}</strong> of <strong className="text-primary">{filteredDestinations.length}</strong> Destinations
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-40 disabled:hover:bg-surface disabled:hover:text-primary cursor-pointer disabled:cursor-not-allowed shadow-xs"
                >
                  <Icon name="arrowLeft" size={14} />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`size-8 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        currentPage === pageNum
                          ? "bg-primary text-white shadow-md"
                          : "bg-surface text-muted hover:bg-primary-soft hover:text-primary border border-border"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-40 disabled:hover:bg-surface disabled:hover:text-primary cursor-pointer disabled:cursor-not-allowed shadow-xs"
                >
                  <span>Next</span>
                  <Icon name="arrowRight" size={14} />
                </button>
              </div>
            </div>
          )}

          {filteredDestinations.length === 0 && (
            <div className="rounded-3xl border border-border bg-surface p-12 text-center shadow-card">
              <Icon name="mapPin" size={40} className="mx-auto text-muted mb-3" />
              <h3 className="text-xl font-bold text-primary">No destinations matched your criteria</h3>
              <p className="mt-1 text-sm text-muted max-w-md mx-auto">
                We couldn&apos;t find any destination matching &quot;{searchQuery}&quot;. Speak directly with our travel specialists at {salesPhone.display} for customized flight routes.
              </p>
              <Button
                variant="primary"
                size="md"
                className="mt-6 rounded-xl"
                onClick={() => {
                  handleSearchChange("");
                  handleVibeChange("All");
                }}
              >
                Reset Search Filters
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* 3. Unique Feature Section: Featured Spotlight Cards (Exclusive to Destinations) */}
      <section className="bg-gradient-to-b from-surface-muted to-surface py-12 border-y border-border">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge tone="accent" className="mb-2 px-3 py-1 font-bold text-xs">DESTINATION SPOTLIGHT</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">Featured Regional Highlights</h2>
            <p className="text-sm text-muted mt-1">Explore top choices for vacationers seeking sun, culture, and relaxation.</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {featuredSpotlights.map((spotlight, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-3xl border border-border bg-surface shadow-card flex flex-col justify-between"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={spotlight.image}
                    alt={spotlight.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-black text-slate-950 shadow-md">
                      {spotlight.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-black drop-shadow-md">{spotlight.title}</h3>
                    <p className="text-xs font-semibold text-accent">{spotlight.subtitle}</p>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs leading-relaxed text-muted font-medium">
                    {spotlight.description}
                  </p>

                  <div className="space-y-3 pt-2 border-t border-border">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-muted flex items-center gap-1">
                        <Icon name="clock" size={13} className="text-primary" />
                        Flight Connectivity:
                      </span>
                      <span className="text-primary font-mono">{spotlight.flightTime}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {spotlight.tags.map((t) => (
                        <span key={t} className="rounded-md bg-surface-muted px-2.5 py-1 text-[11px] font-bold text-slate-700 border border-border">
                          ✓ {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/destinations/${spotlight.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-xs font-extrabold text-white shadow-card hover:bg-secondary transition-colors"
                    >
                      <span>Explore {spotlight.subtitle} Guide</span>
                      <Icon name="arrowRight" size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Unique Traveler's Essential Handbook Section */}
      <section>
        <Container>
          <div className="rounded-3xl bg-[#0b3a53] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <Badge tone="accent" className="bg-accent/20 text-accent border border-accent/30 font-bold px-3 py-1">
                  TRAVELER HANDBOOK
                </Badge>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Essential Planning Advice for US & Mexico Trips
                </h2>
                <p className="text-sm text-blue-100/90 leading-relaxed font-medium">
                  Whether you are planning a weekend escape to Cancún or exploring colonial Mexican heartlands, our destination experts provide personalized support.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  <div className="rounded-2xl bg-white/10 p-4 border border-white/15 backdrop-blur-sm">
                    <div className="flex items-center gap-2.5 text-accent font-bold text-sm mb-1">
                      <Icon name="shield" size={16} />
                      <span>Entry Requirements</span>
                    </div>
                    <p className="text-xs text-blue-100/80">Valid US/MX passports required. No visa needed for standard tourist stays under 180 days.</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-4 border border-white/15 backdrop-blur-sm">
                    <div className="flex items-center gap-2.5 text-accent font-bold text-sm mb-1">
                      <Icon name="tag" size={16} />
                      <span>Best Booking Window</span>
                    </div>
                    <p className="text-xs text-blue-100/80">Reserve flights 3-6 weeks ahead for optimal non-stop seat selection and low rates.</p>
                  </div>
                </div>
              </div>

              {/* Call CTA Box */}
              <div className="lg:col-span-5 bg-slate-950/60 rounded-2xl p-6 border border-white/20 text-center space-y-4 backdrop-blur-md">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent text-slate-950 mx-auto shadow-lg">
                  <Icon name="phone" size={22} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">Need Customized Destination Fares?</h3>
                  <p className="text-xs text-blue-200/80 mt-1">Speak to a dedicated agent for unlisted fares & group discounts.</p>
                </div>

                <a
                  href={salesPhone.href}
                  className="block rounded-xl bg-accent px-6 py-3.5 text-sm font-black text-slate-950 shadow-lg hover:bg-amber-400 transition-colors"
                >
                  Call {salesPhone.display}
                </a>
                <span className="text-[11px] font-semibold text-blue-200/60 block">
                  Available 24/7 • Toll-Free Phone Booking
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Quick Route Connections Grid */}
      <section className="pb-8">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-6">
            <h3 className="text-xl font-extrabold text-primary">Popular Gateway Routes</h3>
            <p className="text-xs text-muted mt-1">Quick direct flight links to top destinations</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { from: "New York (JFK)", to: "Cancún (CUN)", fare: "$195" },
              { from: "Los Angeles (LAX)", to: "Mexico City (MEX)", fare: "$240" },
              { from: "Dallas (DFW)", to: "Cabo San Lucas (SJD)", fare: "$225" },
              { from: "Houston (IAH)", to: "Guadalajara (GDL)", fare: "$210" },
              { from: "Miami (MIA)", to: "Puerto Vallarta (PVR)", fare: "$230" },
              { from: "Chicago (ORD)", to: "Cancún (CUN)", fare: "$205" },
              { from: "Phoenix (PHX)", to: "Los Cabos (SJD)", fare: "$185" },
              { from: "San Antonio (SAT)", to: "Mexico City (MEX)", fare: "$190" },
            ].map((route, i) => (
              <Link
                key={i}
                href="/#search-widget"
                className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-surface hover:border-primary hover:shadow-sm transition-all text-xs group"
              >
                <div>
                  <span className="font-bold text-primary block group-hover:text-secondary">{route.from} ➔ {route.to}</span>
                  <span className="text-[10px] text-muted">Non-stop connections</span>
                </div>
                <span className="font-mono font-black text-accent bg-accent/10 px-2 py-1 rounded-md text-[11px]">
                  {route.fare}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

    </div>
  );
}
