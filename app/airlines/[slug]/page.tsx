import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findAirline, airlines } from "@/lib/mock/airlines";
import { AirlineDetailPageContent } from "@/components/airlines/AirlineDetailPageContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return airlines.map((airline) => ({
    slug: airline.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const airline = findAirline(slug);

  if (!airline) {
    return {
      title: "Airline Not Found",
    };
  }

  return {
    title: `${airline.name} (${airline.code}) Flights`,
    description: `Compare ${airline.name} flights between the US and Mexico. Review baggage rules, cabin amenities, and submit booking requests with Travelzeo.`,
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
