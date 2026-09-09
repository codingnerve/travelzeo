import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RouteCard } from "@/components/flights/RouteCard";
import { popularRoutes } from "@/lib/mock/routes";

export function PopularRoutes() {
  return (
    <section id="popular-routes" className="py-14 sm:py-16">
      <Container>
        <SectionHeading
          eyebrow="Popular routes"
          title="Routes travellers search most on Travelzeo"
          description="Start from a route we cover regularly, or run your own search above."
        />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularRoutes.map((route) => (
            <li key={route.slug} className="flex">
              <RouteCard route={route} />
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs leading-relaxed text-muted">
          Indicative fares are shown for guidance only. The final price depends on
          availability on your travel dates and is confirmed by our team before
          anything is booked.
        </p>
      </Container>
    </section>
  );
}
