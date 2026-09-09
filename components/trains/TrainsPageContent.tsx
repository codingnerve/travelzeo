import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { buttonClasses } from "@/components/ui/Button";
import { RailSearch } from "./RailSearch";
import { allTrainStations, trainOperators } from "@/lib/mock/trains";
import { salesPhone } from "@/lib/site";
import { cn } from "@/lib/utils";

const chipAccent = {
  primary: "bg-primary-soft text-primary",
  secondary: "bg-secondary-soft text-secondary",
  accent: "bg-accent-soft text-warning",
} as const;

export function TrainsPageContent() {
  return (
    <div className="py-10 space-y-14">
      {/* Breadcrumb */}
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-secondary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevronRight" size={14} />
            </li>
            <li className="font-semibold text-primary" aria-current="page">
              Trains
            </li>
          </ol>
        </nav>
      </Container>

      {/* Intro */}
      <section>
        <Container>
          <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-9">
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <Badge tone="brand" className="mb-4">
                  <Icon name="train" size={14} />
                  Passenger rail travel
                </Badge>
                <h1 className="text-3xl leading-tight sm:text-4xl">
                  Rail booking guides for{" "}
                  <span className="text-secondary">trusted train operators</span>
                </h1>
              </div>
              <p className="text-base leading-relaxed text-muted">
                Browse operator guides, see the corridors travellers ask us about
                most, and send a rail booking request alongside your flights. Our
                team checks live schedules and fares before anything is confirmed.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Rail search */}
      <section>
        <Container>
          <RailSearch stations={allTrainStations} />
        </Container>
      </section>

      {/* Operator cards */}
      <section>
        <Container>
          <ul className="grid gap-5 lg:grid-cols-2">
            {trainOperators.map((operator) => (
              <li key={operator.id} className="flex">
                <article className="flex w-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-colors hover:border-secondary">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "flex h-10 items-center rounded-full px-3.5 text-sm font-black tracking-tight",
                        chipAccent[operator.logoAccent],
                      )}
                    >
                      {operator.code}
                    </span>
                    <Badge tone="neutral">{operator.country}</Badge>
                  </div>

                  <h2 className="mt-5 text-xl">Book {operator.name} rail tickets</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {operator.summary}
                  </p>

                  <div className="mt-5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                      Popular corridors
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {operator.popularCorridors.slice(0, 4).map((corridor) => (
                        <li
                          key={corridor.label}
                          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-text"
                        >
                          {corridor.label}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* mt-auto pins the footer row to the card base, so both
                      cards align regardless of corridor-chip wrapping. */}
                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5">
                    <Link
                      href={`/trains/${operator.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-secondary"
                    >
                      <Icon name="search" size={16} />
                      <span className="group-hover:underline">
                        View guide and request a trip
                      </span>
                    </Link>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
                      <Icon name="train" size={16} />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Help CTA */}
      <section>
        <Container>
          <div className="grid gap-6 rounded-card bg-primary p-6 text-white shadow-panel sm:p-9 lg:grid-cols-[1.5fr_auto] lg:items-center">
            <div>
              <h2 className="text-2xl text-white">
                Need help planning your rail itinerary?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Talk to our team about train schedules, seating and sleeper
                options, or combining a rail leg with the flights you are already
                booking through Travelzeo.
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
      </section>
    </div>
  );
}
