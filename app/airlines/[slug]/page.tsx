import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findAirline, airlines } from "@/lib/mock/airlines";
import { AirlineDetailPageContent } from "@/components/airlines/AirlineDetailPageContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = new Set<string>();
  for (const airline of airlines) {
    slugs.add(airline.slug);
    if (airline.aliases) {
      for (const alias of airline.aliases) {
        slugs.add(alias);
      }
    }
  }
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const airline = findAirline(slug);

  if (!airline) {
    return {
      title: "Airline Not Found | Travelzeo",
    };
  }

  return {
    title: `${airline.name} (${airline.code}) Flights & Ticket Booking | Travelzeo`,
    description: `Book ${airline.name} (${airline.code}) flights with Travelzeo. Compare fares starting from $${airline.startingFareEstimate}, review baggage allowances, cabin classes, and submit your flight request today.`,
    alternates: { canonical: `/airlines/${airline.slug}` },
  };
}

export default async function AirlinePage({ params }: Props) {
  const { slug } = await params;
  const airline = findAirline(slug);

  if (!airline) {
    notFound();
  }

  return <AirlineDetailPageContent airline={airline} />;
}
