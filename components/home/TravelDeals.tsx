import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DealCard } from "@/components/deals/DealCard";
import { deals } from "@/lib/mock/content";

export function TravelDeals() {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Travel deals"
            title="Routes worth a look right now"
            description="Sample fares on routes we arrange often. Send a request and we will check live availability for your dates."
          />
          <Link href="/deals" className="text-sm font-semibold text-secondary hover:underline">
            All deals
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((deal) => (
            <li key={deal.id} className="flex">
              <div className="w-full">
                <DealCard deal={deal} />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs leading-relaxed text-muted">
          Sample fares are illustrative and are not an offer. Availability and the
          final price are confirmed by our team for your specific travel dates.
        </p>
      </Container>
    </section>
  );
}
