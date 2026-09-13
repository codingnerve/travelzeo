import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { FlightSearch } from "@/components/flights/FlightSearch";
import { formatPrice } from "@/lib/utils";
import { paisLabel, tipoLabel } from "@/lib/mock/aerolineas";
import type { Airline } from "@/lib/mock/airlines";

export function VueloDetailPageContent({ airline }: { airline: Airline }) {
  return (
    // The document is lang="en"; this subtree is Spanish, so screen readers and
    // translation tools need to be told where the language changes.
    <div lang="es" className="py-10 space-y-12">
      {/* Breadcrumb Navigation */}
      <section>
        <Container>
          <nav aria-label="Ruta de navegación" className="text-xs font-semibold text-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Inicio
                </Link>
              </li>
              <li>&rarr;</li>
              <li>
                <Link href="/vuelos" className="hover:text-primary transition-colors">
                  Vuelos
                </Link>
              </li>
              <li>&rarr;</li>
              <li className="text-primary font-bold">{airline.name}</li>
            </ol>
          </nav>
        </Container>
      </section>

      {/* Hero Banner */}
      <section>
        <Container>
          <div className="rounded-card border border-border bg-surface p-6 sm:p-10 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span className="flex size-16 items-center justify-center rounded-card bg-primary text-white text-xl font-extrabold shadow-card shrink-0">
                  {airline.code}
                </span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge tone={airline.type === "Full Service" ? "brand" : "accent"}>
                      {tipoLabel[airline.type]}
                    </Badge>
                    <span className="text-xs font-semibold uppercase text-muted tracking-wider">
                      {paisLabel[airline.country]}
                    </span>
                  </div>
                  <h1 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl tracking-tight">
                    Vuelos de {airline.name}
                  </h1>
                </div>
              </div>

              <div className="rounded-card bg-primary-soft p-5 text-right border border-border shrink-0">
                <span className="text-xs uppercase tracking-wider text-muted block font-semibold">
                  Desde
                </span>
                <span className="text-3xl font-extrabold text-primary block mt-0.5">
                  {formatPrice(airline.startingFareEstimate)}
                </span>
                <span className="text-xs text-muted block mt-0.5">
                  Vuelos EE. UU. &ndash; México
                </span>
              </div>
            </div>

            {/* Hubs Quick Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6 text-xs font-semibold">
              <div className="flex items-center gap-2 text-text">
                <Icon name="mapPin" size={16} className="text-secondary" />
                <span>Centros de Operación:</span>
                <div className="flex flex-wrap gap-1.5 ml-1">
                  {airline.hubs.map((hub) => (
                    <span key={hub} className="rounded bg-surface-muted px-2.5 py-1 text-xs font-bold text-primary">
                      {hub}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Flight Search Widget for this Airline */}
      <section id="busqueda-vuelos" className="scroll-mt-24">
        <Container>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-primary">Busca y Solicita Vuelos de {airline.name}</h2>
            <p className="mt-1 text-sm text-muted">
              Elige tus fechas de viaje, la clase de cabina y los datos de los pasajeros para solicitar disponibilidad en tiempo real.
            </p>
          </div>
          <FlightSearch lang="es" />
        </Container>
      </section>

      {/* Editorial Overview & Cabin Guide */}
      <section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Detailed Overview Card */}
              <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">
                  Volar con {airline.name}
                </h2>
                <p className="text-base text-text leading-relaxed">
                  {airline.description}
                </p>

                {/* Baggage Policy Highlight Box */}
                <div className="mt-6 rounded-field border border-secondary/30 bg-secondary-soft p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-white mt-0.5">
                      <Icon name="tag" size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-primary">Política de Equipaje y Franquicia</h3>
                      <p className="mt-1 text-xs text-text leading-relaxed">
                        {airline.baggagePolicy}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cabins & Inflight Perks */}
              <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                <h3 className="text-xl font-bold text-primary mb-4">
                  Opciones de Cabina y Servicios a Bordo
                </h3>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Cabinas Disponibles
                    </h4>
                    <ul className="space-y-2 text-sm text-text">
                      {airline.cabins.map((cab) => (
                        <li key={cab} className="flex items-center gap-2 font-semibold">
                          <Icon name="seat" size={16} className="text-secondary" />
                          <span>{cab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Servicios y Comodidades a Bordo
                    </h4>
                    <ul className="space-y-2 text-sm text-text">
                      {airline.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2 font-semibold">
                          <Icon name="check" size={16} className="text-success" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sample Flight Timings Table */}
              {airline.sampleSchedules && airline.sampleSchedules.length > 0 && (
                <div className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card">
                  <h3 className="text-xl font-bold text-primary mb-2">
                    Horarios de Vuelo de Ejemplo de {airline.name}
                  </h3>
                  <p className="text-xs text-muted mb-6">
                    Horarios diarios representativos operados por {airline.name} en las rutas más populares entre EE. UU. y México.
                  </p>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-border text-xs uppercase tracking-wider text-muted font-bold">
                          <th className="pb-3 pr-4">Ruta</th>
                          <th className="pb-3 pr-4">N.º de Vuelo</th>
                          <th className="pb-3 pr-4">Salida</th>
                          <th className="pb-3 pr-4">Llegada</th>
                          <th className="pb-3">Duración</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {/*
                          Route names are plain text here, not links: the route
                          detail pages under /flights are English only, and this
                          section is meant to stay in Spanish end to end.
                        */}
                        {airline.sampleSchedules.map((slot) => (
                          <tr key={slot.flightNo} className="hover:bg-surface-muted/50 transition-colors">
                            <td className="py-3.5 pr-4 font-bold text-primary">{slot.route}</td>
                            <td className="py-3.5 pr-4 text-xs font-semibold text-muted">{slot.flightNo}</td>
                            <td className="py-3.5 pr-4 font-semibold text-text">{slot.departure}</td>
                            <td className="py-3.5 pr-4 font-semibold text-text">{slot.arrival}</td>
                            <td className="py-3.5 text-xs text-muted font-medium">{slot.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Carrier FAQs */}
              {airline.airlineFaqs && airline.airlineFaqs.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-primary">
                    Preguntas Frecuentes sobre {airline.name}
                  </h3>
                  <Accordion items={airline.airlineFaqs} name="vuelo-faqs" />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Popular Routes Operated */}
              <div className="rounded-card border border-border bg-surface p-6 shadow-card">
                <h3 className="text-lg font-bold text-primary mb-3">Rutas Populares Operadas</h3>
                <ul className="space-y-2.5 text-xs font-semibold text-text">
                  {airline.popularRoutes.map((rt) => (
                    <li key={rt} className="flex items-center gap-2">
                      <Icon name="arrowRight" size={14} className="text-secondary shrink-0" />
                      <span>{rt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-border pt-4">
                  <Link
                    href="/vuelos"
                    className="text-xs font-bold text-secondary uppercase tracking-wider hover:underline flex items-center gap-1"
                  >
                    Ver Todas las Aerolíneas &rarr;
                  </Link>
                </div>
              </div>

              {/* Zero Upfront Charge Card */}
              <div className="rounded-card border border-border bg-surface-muted p-6">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary mb-3">
                  <Icon name="shield" size={20} />
                </div>
                <h4 className="text-sm font-bold text-primary">Solicitud Sin Riesgo</h4>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  Enviar una solicitud para {airline.name} no genera ningún cargo en línea. Un representante de Travelzeo confirma contigo la disponibilidad de asientos y la tarifa final antes de emitir el boleto.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
