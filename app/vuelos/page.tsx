import type { Metadata } from "next";
import { VuelosPageContent } from "@/components/vuelos/VuelosPageContent";

export const metadata: Metadata = {
  title: "Vuelos y Aerolíneas Asociadas",
  description:
    "Compara las principales aerolíneas de Estados Unidos y México. Conoce sus cabinas, políticas de equipaje y solicita cotizaciones de boletos de avión con Travelzeo.",
  alternates: { canonical: "/vuelos" },
};

export default function VuelosPage() {
  return <VuelosPageContent />;
}
