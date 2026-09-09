import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { destinations } from "@/lib/mock/destinations";

export function PopularDestinations() {
  return (
    <section className="bg-surface py-14 sm:py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Destinations"
            title="Places our travellers fly to"
            description="Browse a destination for route ideas, travel information and flight options."
          />
          <Link
            href="/destinations"
            className="text-sm font-semibold text-secondary hover:underline"
          >
            All destinations
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <li key={destination.slug} className="flex">
              <DestinationCard destination={destination} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
