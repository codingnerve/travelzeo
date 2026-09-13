import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findAerolinea, aerolineas } from "@/lib/mock/aerolineas";
import { VueloDetailPageContent } from "@/components/vuelos/VueloDetailPageContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return aerolineas.map((aerolinea) => ({
    slug: aerolinea.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const aerolinea = findAerolinea(slug);

  if (!aerolinea) {
    return {
      title: "Aerolínea No Encontrada",
    };
  }

  return {
    title: `Vuelos de ${aerolinea.name} (${aerolinea.code})`,
    description: `Compara los vuelos de ${aerolinea.name} entre Estados Unidos y México. Consulta su política de equipaje, los servicios a bordo y envía tu solicitud de reserva con Travelzeo.`,
    alternates: { canonical: `/vuelos/${aerolinea.slug}` },
  };
}

export default async function VueloPage({ params }: Props) {
  const { slug } = await params;
  const aerolinea = findAerolinea(slug);

  if (!aerolinea) {
    notFound();
  }

  return <VueloDetailPageContent airline={aerolinea} />;
}
