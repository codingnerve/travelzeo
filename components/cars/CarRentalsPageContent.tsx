import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { buttonClasses } from "@/components/ui/Button";
import { CarSearch } from "./CarSearch";
import {
  carBrands,
  carPickupLocations,
  carRentalDisclaimer,
  rentalEssentials,
} from "@/lib/mock/carRentals";
import { salesPhone } from "@/lib/site";
import { cn } from "@/lib/utils";

const chipAccent = {
  primary: "bg-primary-soft text-primary",
  secondary: "bg-secondary-soft text-secondary",
  accent: "bg-accent-soft text-warning",
} as const;

export function CarRentalsPageContent() {
  return (
    <div className="pb-14">
      {/* Header band */}
      <section className="bg-primary py-10 text-white sm:py-12">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevronRight" size={14} />
              </li>
              <li className="font-semibold text-white" aria-current="page">
                Car Rental
              </li>
            </ol>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-accent">
            <Icon name="car" size={13} />
            Car rental guides
          </span>
          <h1 className="mt-4 max-w-2xl text-3xl leading-tight text-white sm:text-4xl">
            Hit the road with a car that suits the trip
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Independent guides to the rental companies travellers ask us about
            most. Compare what each one is actually good at, then send a request
            and we will check live availability for your dates.
          </p>
        </Container>
      </section>

      {/* Search */}
      <Container>
        {/* Title differs from the H1 above it so the two do not read as a repeat. */}
        <CarSearch
          locations={carPickupLocations}
          title="Find a rental car"
          subtitle="Set your pick-up point, dates and collection times, and we will check what is available."
          className="-mt-8 relative z-10"
        />
      </Container>

      {/* Brand grid */}
      <Container className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <Badge tone="brand" className="mb-3">
              Rental brand guides
            </Badge>
            <h2 className="text-2xl sm:text-3xl">
              Car rental brands, compared honestly
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              These companies are not interchangeable. One is built around
              neighbourhood branches, another around skipping the counter, another
              around price. Here is what each is genuinely known for.
            </p>
          </div>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {carBrands.map((brand) => (
            <li key={brand.id} className="flex">
              <article className="flex w-full flex-col rounded-card border border-border bg-surface p-5 shadow-card transition-colors hover:border-secondary">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full text-sm font-black tracking-tight",
                      chipAccent[brand.logoAccent],
                    )}
                  >
                    {brand.code}
                  </span>
                  <span className="rounded-full bg-surface-muted px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.06em] text-muted">
                    {brand.coverage}
                  </span>
                </div>

                <h3 className="mt-4 text-lg">Book {brand.name} car rental</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {brand.summary}
                </p>

                <Link
                  href={`/car-rental/${brand.slug}`}
                  className="group mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-secondary"
                >
                  <Icon name="search" size={15} />
                  <span className="group-hover:underline">
                    View guide and request a car
                  </span>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Container>

      {/* Universal rental mechanics */}
      <Container className="mt-14">
        <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-9">
          <h2 className="text-2xl">Before you book any rental car</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
            These rules apply whichever company you go with, and they are where
            most unexpected charges come from. Worth two minutes now.
          </p>

          <ul className="mt-7 grid gap-5 sm:grid-cols-2">
            {rentalEssentials.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
                  <Icon name={item.icon} size={18} />
                </span>
                <div>
                  <h3 className="text-base">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Help CTA */}
      <Container className="mt-10">
        <div className="grid gap-6 rounded-card bg-primary p-6 text-white shadow-panel sm:p-9 lg:grid-cols-[1.5fr_auto] lg:items-center">
          <div>
            <h2 className="text-2xl text-white">
              Not sure which category you need?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Tell us the group size, the luggage and the roads you are driving,
              and we will tell you what actually fits before you book it.
            </p>
          </div>
          <a
            href={salesPhone.href}
            className={cn(
              buttonClasses("accent", "lg"),
              "w-full justify-center lg:w-auto",
            )}
          >
            <Icon name="phone" size={18} />
            Call {salesPhone.display}
          </a>
        </div>
      </Container>

      {/* Non-affiliation notice */}
      <Container className="mt-10">
        <p className="rounded-card border border-border bg-surface-muted p-5 text-xs leading-relaxed text-muted">
          {carRentalDisclaimer}
        </p>
      </Container>
    </div>
  );
}
