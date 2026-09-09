import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findTrainOperator, trainOperators } from "@/lib/mock/trains";
import { TrainDetailPageContent } from "@/components/trains/TrainDetailPageContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return trainOperators.map((operator) => ({ slug: operator.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const operator = findTrainOperator(slug);

  if (!operator) {
    return { title: "Train Operator Not Found" };
  }

  return {
    title: `${operator.name} Train Tickets`,
    description: `Guide to booking ${operator.name} rail travel with Travelzeo. Popular corridors, service classes and luggage rules, plus how to send a booking request.`,
    alternates: { canonical: `/trains/${operator.slug}` },
  };
}

export default async function TrainOperatorPage({ params }: Props) {
  const { slug } = await params;
  const operator = findTrainOperator(slug);

  if (!operator) {
    notFound();
  }

  return <TrainDetailPageContent operator={operator} />;
}
