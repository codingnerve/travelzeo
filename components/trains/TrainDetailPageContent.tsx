import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { buttonClasses } from "@/components/ui/Button";
import { RailSearch } from "./RailSearch";
import { salesPhone } from "@/lib/site";
import { cn } from "@/lib/utils";
import { trainOperators, type TrainOperator } from "@/lib/mock/trains";

const chipAccent = {
  primary: "bg-primary-soft text-primary",
  secondary: "bg-secondary-soft text-secondary",
  accent: "bg-accent-soft text-warning",
} as const;

/** Section ids drive both the anchors and the contents rail, so they stay in sync. */
function buildSections(operator: TrainOperator) {
  return [
    { id: "why-book", label: `Why book with Travelzeo`, icon: "star" as IconName },
    { id: "how-to-book", label: "How to book", icon: "calendar" as IconName },
    { id: "manage-booking", label: "Manage your booking", icon: "support" as IconName },
    { id: "seating", label: "Seat selection and upgrades", icon: "seat" as IconName },
    { id: "changes", label: "Train change policy", icon: "swap" as IconName },
    { id: "cancellations", label: "Cancellation policy", icon: "shield" as IconName },
    { id: "baggage", label: "Baggage policies", icon: "tag" as IconName },
    { id: "stations", label: "Station check-in", icon: "mapPin" as IconName },
    { id: "routes", label: "Popular routes", icon: "train" as IconName },
    { id: "faq", label: `${operator.name} FAQs`, icon: "helpCircle" as IconName },
  ];
}

export function TrainDetailPageContent({ operator }: { operator: TrainOperator }) {
  const sections = buildSections(operator);
  const otherOperators = trainOperators.filter((item) => item.id !== operator.id);

  return (
    <div className="pb-14">
      {/* Brand header band */}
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
                <Link href="/trains" className="hover:text-accent">
                  Trains
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevronRight" size={14} />
              </li>
              <li className="font-semibold text-white" aria-current="page">
                {operator.name}
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-accent">
                <Icon name="train" size={13} />
                Rail guide
              </span>
              <h1 className="mt-4 text-3xl leading-tight text-white sm:text-4xl">
                Book {operator.name} rail tickets
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                {operator.intro}
              </p>
            </div>

            <div className="rounded-card border border-white/15 bg-white/5 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-white/60">
                Rail brand
              </p>
              <p className="mt-2 text-3xl font-black tracking-tight text-white">
                {operator.code}
              </p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-white">
                <Icon name="mapPin" size={14} className="text-accent" />
                {operator.country}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Search widget, overlapping the band */}
      <Container>
        <RailSearch
          stations={operator.stations}
          title={`Search ${operator.name} journeys`}
          subtitle="Compare train routes, flexible dates and passenger options for city-to-city travel."
          className="-mt-8 relative z-10"
        />
      </Container>

      {/* Guide body */}
      <Container className="mt-12">
        <div className="grid gap-6 lg:grid-cols-[15rem_1fr] xl:grid-cols-[15rem_1fr_18rem]">
          {/* Contents rail */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="On this page" className="rounded-card border border-border bg-surface p-4 shadow-card">
              <p className="px-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                Contents
              </p>
              <ul className="mt-3 space-y-0.5">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block rounded-field px-2.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-primary-soft hover:text-primary"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main content */}
          <div className="space-y-5">
            <GuideCard>
              <h2 className="text-xl">{operator.name} rail booking guide</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.guideIntro}
              </p>
            </GuideCard>

            <GuideCard id="why-book" icon="star">
              <h2 className="text-xl">
                Why book {operator.name} tickets with Travelzeo?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.whyBook}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {operator.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-text"
                  >
                    <Icon name="check" size={13} className="text-success" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </GuideCard>

            <GuideCard id="how-to-book" icon="calendar">
              <h2 className="text-xl">How to book {operator.name} rail tickets</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.howToBook}
              </p>
            </GuideCard>

            <GuideCard id="manage-booking" icon="support">
              <h2 className="text-xl">Manage your {operator.name} booking</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.manageBooking}
              </p>
            </GuideCard>

            <GuideCard id="seating" icon="seat">
              <h2 className="text-xl">Seat selection and upgrades</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.seatClassesIntro}
              </p>
              <dl className="mt-5 space-y-4">
                {operator.seatClasses.map((seatClass) => (
                  <div
                    key={seatClass.name}
                    className="grid gap-1 border-l-2 border-secondary pl-4 sm:grid-cols-[10rem_1fr] sm:gap-4"
                  >
                    <dt className="text-sm font-bold text-primary">
                      {seatClass.name}
                    </dt>
                    <dd className="text-sm leading-relaxed text-muted">
                      {seatClass.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </GuideCard>

            <GuideCard id="changes" icon="swap">
              <h2 className="text-xl">Train change policy</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.changePolicy}
              </p>
            </GuideCard>

            <GuideCard id="cancellations" icon="shield">
              <h2 className="text-xl">Rail ticket cancellation policy</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.cancellationPolicy}
              </p>
            </GuideCard>

            <GuideCard id="baggage" icon="tag">
              <h2 className="text-xl">Baggage policies</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.baggageIntro}
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {operator.baggage.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-field border border-border bg-background p-4"
                  >
                    <h3 className="text-sm font-bold text-primary">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </GuideCard>

            <GuideCard id="stations" icon="mapPin">
              <h2 className="text-xl">Station check-in options</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {operator.stationCheckIn}
              </p>
            </GuideCard>

            <GuideCard id="routes" icon="train">
              <h2 className="text-xl">Popular {operator.name} routes</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Journey times are approximate and vary by service. Pick a corridor
                and we will check what is running on your dates.
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {operator.popularCorridors.map((corridor) => (
                  <li
                    key={corridor.label}
                    className="flex items-center justify-between gap-3 rounded-field border border-border bg-background px-3.5 py-3"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon name="train" size={15} className="shrink-0 text-secondary" />
                      <span className="truncate text-sm font-semibold text-text">
                        {corridor.label}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs text-muted">
                      {corridor.typicalDuration}
                    </span>
                  </li>
                ))}
              </ul>
            </GuideCard>

            <GuideCard id="faq" icon="helpCircle">
              <h2 className="text-xl">{operator.name} questions</h2>
              <Accordion
                items={operator.faqs}
                name={`${operator.slug}-faq`}
                className="mt-5 border-0 shadow-none"
              />
            </GuideCard>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
            <div className="rounded-card bg-primary p-6 text-white shadow-card">
              <h2 className="text-lg text-white">Need help booking?</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Speak to a Travelzeo advisor about routes, seating and fare
                conditions before you commit.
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

            {otherOperators.length > 0 ? (
              <div className="rounded-card border border-border bg-surface p-5 shadow-card">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                  Other rail brands
                </p>
                <ul className="mt-3 space-y-2">
                  {otherOperators.map((other) => (
                    <li key={other.id}>
                      <Link
                        href={`/trains/${other.slug}`}
                        className="flex items-center justify-between gap-3 rounded-field border border-border p-3 transition-colors hover:border-secondary"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            className={cn(
                              "flex h-8 items-center rounded-full px-2.5 text-xs font-black",
                              chipAccent[other.logoAccent],
                            )}
                          >
                            {other.code}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-text">
                              {other.name}
                            </span>
                            <span className="block text-xs text-muted">
                              {other.country}
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 text-xs font-semibold text-secondary">
                          View
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="rounded-card border border-border bg-surface p-5 shadow-card">
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                  <Icon name="info" size={15} className="mt-0.5 shrink-0 text-secondary" />
                  Baggage and fare rules vary by ticket and by service.
                </li>
                <li className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-success" />
                  We confirm rail ticket conditions with you before anything is booked.
                </li>
              </ul>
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
      // Clears the sticky header when jumped to from the contents rail.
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
