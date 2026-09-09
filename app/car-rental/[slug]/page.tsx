import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { carBrands, findCarBrand } from "@/lib/mock/carRentals";
import { CarRentalDetailPageContent } from "@/components/cars/CarRentalDetailPageContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return carBrands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = findCarBrand(slug);

  if (!brand) {
    return { title: "Rental Brand Not Found" };
  }

  return {
    title: `${brand.name} Car Rental Guide`,
    description: `What ${brand.name} is known for, which trips it suits, and what to check before booking. Send a rental request and Travelzeo confirms availability with you.`,
    alternates: { canonical: `/car-rental/${brand.slug}` },
  };
}

export default async function CarBrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = findCarBrand(slug);

  if (!brand) {
    notFound();
  }

  return <CarRentalDetailPageContent brand={brand} />;
}
