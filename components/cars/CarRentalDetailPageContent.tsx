import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { buttonClasses } from "@/components/ui/Button";
import { CarSearch } from "./CarSearch";
import {
  carBrands,
  carPickupLocations,
  carRentalDisclaimer,
  rentalEssentials,
  type CarBrand,
} from "@/lib/mock/carRentals";
import { salesPhone } from "@/lib/site";
import { cn } from "@/lib/utils";

const chipAccent = {
  primary: "bg-primary-soft text-primary",
  secondary: "bg-secondary-soft text-secondary",
  accent: "bg-accent-soft text-warning",
} as const;

const sections = [
  { id: "known-for", label: "What they are known for" },
  { id: "fleet", label: "Vehicles and categories" },
  { id: "locations", label: "Popular pick-up points" },
  { id: "essentials", label: "Before you book" },
  { id: "how-to-book", label: "How to request a car" },
  { id: "faq", label: "Questions" },
];

export function CarRentalDetailPageContent({ brand }: { brand: CarBrand }) {
  const otherBrands = carBrands.filter((item) => item.id !== brand.id).slice(0, 4);

  return (
    <div className="pb-14">
      {/* Header band */}
      <section className="bg-primary py-10 text-white sm:py-12">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevronRight" size={14} />
              </li>
              <li>
                <Link href="/car-rental" className="hover:text-accent">
                  Car Rental
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevronRight" size={14} />
              </li>
              <li className="font-semibold text-white" aria-current="page">
                {brand.name}
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-accent">
                <Icon name="car" size={13} />
                Rental guide
              </span>
              <h1 className="mt-4 text-3xl leading-tight text-white sm:text-4xl">
                Book {brand.name} car rental
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                {brand.intro}
              </p>
            </div>

            <div className="rounded-card border border-white/15 bg-white/5 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-white/60">
                Rental brand
              </p>
              <p className="mt-2 text-3xl font-black tracking-tight text-white">
                {brand.code}
              </p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-white">
                <Icon name="mapPin" size={14} className="text-accent" />
                {brand.coverage}
              </span>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <CarSearch
          locations={carPickupLocations}
          title={`Search ${brand.name} rentals`}
          subtitle="Choose your pick-up point, dates and collection times and we will check availability."
          className="-mt-8 relative z-10"
        />
      </Container>

      <Container className="mt-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
          <div className="space-y-5">
            {/* Contents, inline rather than a rail: this page is shorter than
                the rail guides, so a sticky sidebar would be more chrome than help. */}
            <nav
              aria-label="On this page"
              className="rounded-card border border-border bg-surface p-4 shadow-card"
            >
              <ul className="flex flex-wrap gap-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-block rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-secondary hover:text-secondary"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <GuideCard id="known-for" icon="star">
              <h2 className="text-xl">What {brand.name} is known for</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {brand.knownFor}
              </p>
              <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Tends to suit
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {brand.bestFor.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-text"
                  >
                    <Icon name="check" size={13} className="text-success" />
                    {item}
                  </li>
                ))}
              </ul>
            </GuideCard>

            <GuideCard id="fleet" icon="car">
              <h2 className="text-xl">Vehicles and categories</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {brand.fleetNote}
              </p>
              <p className="mt-4 flex items-start gap-2 rounded-field bg-accent-soft p-3.5 text-xs leading-relaxed text-warning">
                <Icon name="info" size={14} className="mt-0.5 shrink-0" />
                {brand.programNote}
              </p>
            </GuideCard>

            <GuideCard id="locations" icon="mapPin">
              <h2 className="text-xl">Popular {brand.name} pick-up points</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Locations our customers ask about most. Coverage changes, so we
                confirm your branch and its opening hours before booking.
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {brand.pickupLocations.map((location) => (
                  <li
                    key={location}
                    className="flex items-center gap-2.5 rounded-field border border-border bg-background px-3.5 py-3 text-sm font-semibold text-text"
                  >
                    <Icon name="mapPin" size={15} className="shrink-0 text-secondary" />
                    {location}
                  </li>
                ))}
              </ul>
            </GuideCard>

            <GuideCard id="essentials" icon="shield">
              <h2 className="text-xl">Before you book</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                These apply to every rental company, {brand.name} included, and
                they are where most unexpected charges come from.
              </p>
              <ul className="mt-5 space-y-5">
                {rentalEssentials.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
                      <Icon name={item.icon} size={17} />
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
            </GuideCard>

            <GuideCard id="how-to-book" icon="request">
              <h2 className="text-xl">How to request a {brand.name} car</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Use the search above to set your pick-up point, dates and
                collection times, then send the request. Tell us the group size,
                how much luggage you have and who is driving. Our team checks what
                is available, confirms the total including extras, and only then
                arranges the booking. No payment is taken on this website.
              </p>
            </GuideCard>

            <GuideCard id="faq" icon="helpCircle">
              <h2 className="text-xl">{brand.name} questions</h2>
              <Accordion
                items={brand.faqs}
                name={`${brand.slug}-faq`}
                className="mt-5 border-0 shadow-none"
              />
            </GuideCard>

            <p className="rounded-card border border-border bg-surface-muted p-5 text-xs leading-relaxed text-muted">
              {carRentalDisclaimer}
            </p>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-card bg-primary p-6 text-white shadow-card">
              <h2 className="text-lg text-white">Need help choosing?</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Tell us the trip and we will tell you which category actually fits
                before you pay for one that does not.
              </p>
              <a
                href={salesPhone.href}
                className={cn(
                  buttonClasses("accent", "md"),
                  "mt-4 w-full justify-center",
                )}
              >
                <Icon name="phone" size={16} />
                Call {salesPhone.display}
              </a>
            </div>

            <div className="rounded-card border border-border bg-surface p-5 shadow-card">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                Other rental brands
              </p>
              <ul className="mt-3 space-y-2">
                {otherBrands.map((other) => (
                  <li key={other.id}>
                    <Link
                      href={`/car-rental/${other.slug}`}
                      className="flex items-center justify-between gap-3 rounded-field border border-border p-3 transition-colors hover:border-secondary"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-black",
                            chipAccent[other.logoAccent],
                          )}
                        >
                          {other.code}
                        </span>
                        <span className="truncate text-sm font-semibold text-text">
                          {other.name}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-secondary">
                        View
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/car-rental"
                className="mt-3 inline-block text-sm font-semibold text-secondary hover:underline"
              >
                All rental guides
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

function GuideCard({
  id,
  icon,
  children,
}: {
  id?: string;
  icon?: IconName;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      // Clears the sticky header when jumped to from the contents links.
      className="scroll-mt-24 rounded-card border border-border bg-surface p-6 shadow-card sm:p-7"
    >
      {icon ? (
        <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-secondary-soft text-secondary">
          <Icon name={icon} size={19} />
        </span>
      ) : null}
      {children}
    </section>
  );
}
