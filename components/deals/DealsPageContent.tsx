"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { DealCard } from "@/components/deals/DealCard";
import { deals } from "@/lib/mock/content";
import { salesPhone } from "@/lib/site";

const dealCategories = [
  { id: "all", label: "All Deals" },
  { id: "under-250", label: "Under $250" },
  { id: "Short haul", label: "Short Haul" },
  { id: "Popular", label: "Popular Offers" },
];

export function DealsPageContent() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [alertEmail, setAlertEmail] = useState("");
  const [alertSuccess, setAlertSuccess] = useState(false);

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch =
      deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.routeLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.description.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesCategory = true;
    if (activeCategory === "under-250") {
      matchesCategory = deal.indicativeFare <= 250;
    } else if (activeCategory !== "all") {
      matchesCategory = deal.tag.toLowerCase() === activeCategory.toLowerCase();
    }

    return matchesSearch && matchesCategory;
  });

  function handleAlertSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (alertEmail) {
      setAlertSuccess(true);
    }
  }

  return (
    <div className="py-6 space-y-16">
      
      {/* 1. Hero Section: Full-Width Stretched Decorative Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#072436] via-[#0b3a53] to-[#08283c] py-10 sm:py-12 text-white shadow-xl border-b border-primary-hover">
        {/* Ambient Background Decorative Glows */}
        <div className="absolute -top-16 -right-16 size-72 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 size-72 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            {/* Decorative Pill Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-3.5 py-1 text-xs font-black text-accent border border-accent/30 shadow-xs backdrop-blur-md">
              <Icon name="sparkles" size={13} className="text-accent" />
              <span>EXCLUSIVE PROMOTIONAL FARES</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Handpicked Flight Deals & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-accent to-amber-200">Special Fares</span>
            </h1>

            <p className="text-xs sm:text-sm text-blue-100/90 font-medium max-w-lg mx-auto leading-relaxed">
              Explore hand-vetted promotional airfares, non-stop flight discounts, and unlisted agent rates for top US and Mexico destinations.
            </p>

            {/* Decorative Glass Search Bar */}
            <div className="pt-2 mx-auto max-w-lg">
              <div className="relative flex items-center shadow-md rounded-xl overflow-hidden border border-white/20 bg-slate-950/70 backdrop-blur-md">
                <Icon
                  name="search"
                  size={18}
                  className="absolute left-3.5 text-blue-300 pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search deals by route or city (e.g. Cancún, JFK, Miami)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-11 w-full pl-10 pr-16 text-xs font-semibold text-white placeholder:text-blue-200/60 outline-none focus:bg-slate-950/90 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 text-xs font-extrabold text-accent hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Filterable Deals Grid */}
      <section>
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-border pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon name="tag" size={16} />
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Promotional Flight Fares
                </h2>
              </div>
              <p className="mt-1 text-sm text-muted">
                Showing {filteredDeals.length} flight offer{filteredDeals.length === 1 ? "" : "s"}
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 bg-surface-muted p-1.5 rounded-2xl border border-border">
              {dealCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-primary text-white shadow-md"
                      : "text-muted hover:text-primary hover:bg-surface"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>

          {filteredDeals.length === 0 && (
            <div className="rounded-3xl border border-border bg-surface p-12 text-center shadow-card">
              <Icon name="tag" size={40} className="mx-auto text-muted mb-3" />
              <h3 className="text-xl font-bold text-primary">No deals match your search</h3>
              <p className="mt-1 text-sm text-muted max-w-md mx-auto">
                We couldn&apos;t find any deal matching &quot;{searchQuery}&quot;. Call our team at {salesPhone.display} to request custom flight pricing.
              </p>
              <Button
                variant="primary"
                size="md"
                className="mt-6 rounded-xl"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
              >
                Reset Search Filters
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* 3. Why Book Deals with Travelzeo Feature Block */}
      <section className="bg-surface-muted py-12 border-y border-border">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl font-extrabold text-primary">Why Book Flight Deals With Travelzeo?</h2>
            <p className="text-sm text-muted mt-1">Direct access to verified fares and dedicated agent support.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm text-center space-y-3">
              <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <Icon name="shield" size={22} />
              </div>
              <h3 className="font-extrabold text-primary text-base">Transparent Pricing</h3>
              <p className="text-xs text-muted leading-relaxed">
                All indicative fares display estimated carrier taxes and surcharges upfront with no hidden checkout surprises.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm text-center space-y-3">
              <div className="size-12 rounded-xl bg-accent/20 text-slate-900 flex items-center justify-center mx-auto font-black">
                <Icon name="phone" size={22} />
              </div>
              <h3 className="font-extrabold text-primary text-base">Unpublished Phone Fares</h3>
              <p className="text-xs text-muted leading-relaxed">
                Speak directly with our travel specialists at {salesPhone.display} for offline promotional rates and group seat discounts.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm text-center space-y-3">
              <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <Icon name="check" size={22} />
              </div>
              <h3 className="font-extrabold text-primary text-base">Verified Flight Options</h3>
              <p className="text-xs text-muted leading-relaxed">
                Every request is double-checked by a live travel specialist before ticketing to ensure optimal seat availability.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Spotlight Deal of the Month Banner (Full Width Stretched) */}
      <section className="relative overflow-hidden w-full bg-gradient-to-r from-[#072436] via-[#0b3a53] to-[#08283c] py-12 sm:py-16 text-white shadow-xl border-y border-primary-hover">
        {/* Subtle Ambient Glow */}
        <div className="absolute -top-16 -right-16 size-72 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 size-72 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1 text-xs font-black uppercase tracking-wider text-slate-950 shadow-md">
                <Icon name="sparkles" size={14} />
                Spotlight Deal of the Month
              </div>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                New York (JFK) ➔ Cancún (CUN)
              </h2>

              <p className="text-sm sm:text-base text-blue-100/90 max-w-2xl leading-relaxed">
                Save up to 20% on non-stop round-trip economy flights to Cancún&apos;s Caribbean beaches. Includes standard carry-on allowance and verified airline rates.
              </p>

              <div className="flex flex-wrap gap-4 text-xs font-bold text-blue-100 pt-2">
                <span className="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg border border-white/10">
                  <Icon name="check" size={14} className="text-emerald-400" /> Non-Stop Daily Flights
                </span>
                <span className="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg border border-white/10">
                  <Icon name="check" size={14} className="text-emerald-400" /> Flexible Change Policies
                </span>
                <span className="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg border border-white/10">
                  <Icon name="check" size={14} className="text-emerald-400" /> 24/7 Agent Support
                </span>
              </div>
            </div>

            {/* Price Callout & Request CTA */}
            <div className="lg:col-span-4 rounded-2xl bg-slate-950/80 backdrop-blur-md p-6 text-center border border-white/20 shadow-xl space-y-3">
              <span className="text-[11px] uppercase tracking-wider text-blue-200/80 block font-extrabold">
                Indicative Roundtrip Fare
              </span>

              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-black text-accent font-mono">
                  $299
                </span>
                <span className="text-xs font-bold text-blue-200">USD</span>
              </div>

              <span className="text-xs text-blue-200/70 block">Includes estimated taxes & carrier fees</span>

              <Link
                href="/flights/new-york-to-cancun"
                className="block w-full rounded-xl bg-accent py-3 text-xs font-black text-slate-950 shadow-md hover:bg-amber-400 transition-colors"
              >
                Explore Flight Deal ➔
              </Link>

              <a
                href={salesPhone.href}
                className="block text-[11px] font-bold text-blue-200 hover:text-accent transition-colors pt-1"
              >
                📞 Or Call {salesPhone.display} for Agent Rates
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Fare Drop Notification Banner (Full Width Stretched) */}
      <section className="relative overflow-hidden w-full bg-surface-muted py-12 sm:py-16 border-t border-border">
        <Container>
          <div className="mx-auto max-w-2xl text-center space-y-4">
            <div className="flex size-14 mx-auto items-center justify-center rounded-2xl bg-accent/20 text-slate-900 shadow-xs">
              <Icon name="sparkles" size={26} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
              Get Instant Fare Drop Alerts
            </h3>
            <p className="text-xs sm:text-sm text-muted max-w-md mx-auto leading-relaxed">
              Subscribe to Travelzeo price notifications and be the first to know when promotional airfares launch for US and Mexico routes.
            </p>

            {alertSuccess ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-extrabold text-emerald-700 flex items-center justify-center gap-2 max-w-lg mx-auto shadow-xs">
                <Icon name="check" size={18} className="text-emerald-600" />
                You&apos;re subscribed! We&apos;ll notify you when new flight deals become available.
              </div>
            ) : (
              <form onSubmit={handleAlertSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <div className="relative flex-1">
                  <Icon name="mail" size={18} className="absolute left-4 top-3.5 text-muted" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-surface pl-11 pr-4 text-xs font-semibold text-primary outline-none focus:border-secondary shadow-xs transition-all"
                  />
                </div>
                <Button type="submit" variant="primary" size="md" className="rounded-xl font-extrabold text-xs shadow-xs">
                  Subscribe to Alerts
                </Button>
              </form>
            )}

            <p className="pt-1 text-[11px] text-muted font-medium">
              Zero spam. Unsubscribe at any time with one click.
            </p>
          </div>
        </Container>
      </section>

    </div>
  );
}
