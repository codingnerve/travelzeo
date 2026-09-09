import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findRoute, popularRoutes } from "@/lib/mock/routes";
import { RouteDetailPageContent } from "@/components/flights/RouteDetailPageContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return popularRoutes.map((route) => ({
    slug: route.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = findRoute(slug);

  if (!route) {
    return {
      title: "Flight Route Not Found",
    };
  }

  return {
    title: `${route.from.city} to ${route.to.city} Flights`,
    description: `Compare flights from ${route.from.city} (${route.from.code}) to ${route.to.city} (${route.to.code}). Submit a flight booking request to confirm live seat availability with Travelzeo.`,
    alternates: { canonical: `/flights/${route.slug}` },
  };
}

export default async function FlightRoutePage({ params }: Props) {
  const { slug } = await params;
  const route = findRoute(slug);

  if (!route) {
    notFound();
  }

  return <RouteDetailPageContent route={route} />;
}
