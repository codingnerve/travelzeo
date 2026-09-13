"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { aerolineas, paisLabel, tipoLabel } from "@/lib/mock/aerolineas";
import type { Airline } from "@/lib/mock/airlines";
import { formatPrice } from "@/lib/utils";
import { salesPhone } from "@/lib/site";

const filterOptions = [
  { id: "all", label: "Todas las Aerolíneas" },
  { id: "us", label: "Aerolíneas de EE. UU." },
  { id: "mexico", label: "Aerolíneas de México" },
  { id: "full", label: "Servicio Completo" },
  { id: "lowcost", label: "Bajo Costo" },
];

const quickRoutes = [
  { from: "Nueva York", to: "Cancún", fare: "$290" },
  { from: "Los Ángeles", to: "Ciudad de México", fare: "$240" },
  { from: "Dallas", to: "Cancún", fare: "$210" },
  { from: "Miami", to: "Cancún", fare: "$195" },
];

export function VuelosPageContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 3;

  const filteredAirlines = aerolineas.filter((airline) => {
    const matchesSearch =
      airline.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      airline.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paisLabel[airline.country].toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "us" && airline.country === "United States") ||
      (selectedFilter === "mexico" && airline.country === "Mexico") ||
      (selectedFilter === "full" && airline.type === "Full Service") ||
      (selectedFilter === "lowcost" && airline.type === "Low Cost");

    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredAirlines.length / ITEMS_PER_PAGE);

  const paginatedAirlines = filteredAirlines.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleFilterChange = (id: string) => {
    setSelectedFilter(id);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    // The document is lang="en"; this subtree is Spanish, so screen readers and
    // translation tools need to be told where the language changes.
    <div lang="es" className="py-8 space-y-16">

      {/* 1. Hero Takeoff Banner (Takeoff Airplane Background) */}
      <section className="relative overflow-hidden py-16 lg:py-24 text-white border-b border-primary-hover shadow-panel">
        {/* Real Takeoff Airplane Photography Background */}
        <Image
          src="/images/takeoff_airplane_hero.jpg"
          alt="Avión de pasajeros despegando hacia un cielo dorado al atardecer"
          fill
          priority
          className="object-cover object-center brightness-[0.75] contrast-[1.05]"
          sizes="100vw"
        />
        {/* Ambient Dark Blue Gradient Overlay for High Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#072436] via-[#072436]/40 to-[#072436]/50" />

        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl tracking-tight leading-tight text-white">
              ¿Listo Para Tu Próximo <span className="text-accent font-extrabold">Despegue?</span>
            </h1>
            <p className="text-sm sm:text-base text-blue-100/90 font-medium max-w-xl mx-auto">
              Explora las mejores aerolíneas y las rutas de vuelo más populares a precios increíbles con Travelzeo.
            </p>

            {/* Simple Search Input */}
            <div className="mt-6 mx-auto max-w-xl">
              <div className="relative flex items-center">
                <Icon
                  name="search"
                  size={20}
                  className="absolute left-4 text-blue-200 pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Busca una aerolínea por nombre o código (ej. American Airlines, AA, Aeroméxico)..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="h-12 w-full rounded-full border border-white/30 bg-black/40 pl-12 pr-10 text-sm font-semibold text-white placeholder:text-blue-100/70 outline-none focus:border-accent focus:bg-black/60 transition-all backdrop-blur-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => handleSearchChange("")}
                    className="absolute right-4 text-xs font-bold text-accent hover:text-white"
                  >
                    Limpiar
                  </button>
                )}
              </div>
            </div>

            {/* Quick Non-Stop Route Pills */}
            <div className="pt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-accent block mb-3">
                RUTAS DE VUELO DIRECTO MÁS POPULARES
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {quickRoutes.map((route, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-full bg-black/50 border border-white/20 px-3.5 py-1.5 text-xs text-white backdrop-blur-sm shadow-sm"
                  >
                    <span className="flex size-5 items-center justify-center rounded-full bg-accent text-slate-900 shrink-0">
                      <Icon name="plane" size={10} />
                    </span>
                    <span className="font-bold">{route.from}</span>
                    <span className="text-accent font-bold">➔</span>
                    <span className="font-bold">{route.to}</span>
                    <span className="ml-1 text-[11px] font-mono font-extrabold text-accent bg-accent/20 px-2 py-0.5 rounded-full">
                      {route.fare}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Partner Carriers Grid (3 Boxes Per Page + Slide Pagination) */}
      <section>
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">Aerolíneas Asociadas</h2>
                <span className="h-0.5 w-8 bg-accent rounded-full inline-block" />
              </div>
              <p className="mt-1 text-sm text-muted">
                Mostrando {filteredAirlines.length}{" "}
                {filteredAirlines.length === 1
                  ? "aerolínea asociada verificada"
                  : "aerolíneas asociadas verificadas"}
              </p>
            </div>

            {/* Filter Tabs Bar */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-surface-muted rounded-full border border-border">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleFilterChange(opt.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                    selectedFilter === opt.id
                      ? "bg-primary text-white shadow-card"
                      : "text-muted hover:text-primary hover:bg-surface"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Airline Cards Grid (Showing 3 per page) */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedAirlines.map((airline) => (
              <AerolineaCard key={airline.id} airline={airline} />
            ))}
          </div>

          {/* Slide Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-6">
              <span className="text-xs font-semibold text-muted">
                Mostrando <strong className="text-primary">{((currentPage - 1) * ITEMS_PER_PAGE) + 1}</strong> - <strong className="text-primary">{Math.min(currentPage * ITEMS_PER_PAGE, filteredAirlines.length)}</strong> de <strong className="text-primary">{filteredAirlines.length}</strong> Aerolíneas Asociadas
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-primary cursor-pointer disabled:cursor-not-allowed"
                >
                  <Icon name="arrowLeft" size={14} />
                  <span>Anterior</span>
                </button>

                {/* Page Number Pills */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`size-8 rounded-full text-xs font-black transition-all cursor-pointer ${
                        currentPage === pageNum
                          ? "bg-primary text-white shadow-card"
                          : "bg-surface-muted text-muted hover:bg-primary-soft hover:text-primary border border-border"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-primary cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Siguiente</span>
                  <Icon name="arrowRight" size={14} />
                </button>
              </div>
            </div>
          )}

          {filteredAirlines.length === 0 && (
            <div className="rounded-card border border-border bg-surface p-12 text-center shadow-card">
              <Icon name="plane" size={36} className="mx-auto text-muted mb-3" />
              <h3 className="text-lg font-bold text-primary">Ninguna aerolínea coincide con tu búsqueda</h3>
              <p className="mt-1 text-sm text-muted max-w-md mx-auto">
                No encontramos ninguna aerolínea que coincida con &quot;{searchQuery}&quot;. Llama a nuestro equipo al {salesPhone.display} para recibir ayuda con cualquier aerolínea.
              </p>
              <Button
                variant="primary"
                size="md"
                className="mt-6"
                onClick={() => {
                  handleSearchChange("");
                  handleFilterChange("all");
                }}
              >
                Restablecer Filtros
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* 3. "Planea tu Próxima Gran Aventura" (Rich Dark Navy Theme) */}
      <section className="relative py-16 overflow-hidden bg-[#072436] text-white border-y border-white/10 shadow-raised">
        {/* Subtle Watermark Pattern Background */}
        <div
          className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M40 0 L80 40 L40 80 L0 40 Z' fill='none' stroke='%2338bdf8' stroke-width='0.75'/%3E%3Ccircle cx='40' cy='40' r='18' fill='none' stroke='%2338bdf8' stroke-width='0.5'/%3E%3Cpath d='M40 10 L40 70 M10 40 L70 40' stroke='%2338bdf8' stroke-width='0.5'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '70px 70px'
          }}
        />

        <Container className="relative z-10">
          <div className="max-w-4xl space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-accent block mb-1">
                EXPERIENCIAS DE VIAJE INOLVIDABLES
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Planea tu <span className="text-accent font-extrabold">Próxima Gran Aventura</span> con Nosotros
              </h2>
            </div>

            <div className="space-y-4 text-sm text-blue-100/90 leading-relaxed font-medium">
              <p>
                ¡Tus maletas están juntando polvo en un rincón! ¿Qué pasó con esos viajes que tenías tantas ganas de hacer? Esos planes de carretera, de caminar por la playa, de recorrer los mercados nocturnos y esa promesa de &ldquo;algún día lo hacemos&rdquo; siguen guardados en el chat del grupo. ¡Ya es hora de cambiar eso!
              </p>
              <p>
                Elige tu destino, nosotros tenemos las ofertas perfectas para ti. Tú concéntrate en hacer la maleta y crear recuerdos hermosos; nosotros nos encargamos del resto de la logística del vuelo.
              </p>
              <p>
                Te ayudamos a comparar tarifas y a encontrar las mejores opciones para que gastes más en disfrutar y menos en tus boletos de avión. De las montañas a las playas tropicales, hacemos que viajar sea más accesible.
              </p>
            </div>

            <ul className="space-y-3 pt-2">
              <li className="flex items-center gap-3 text-sm font-bold text-white">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent text-slate-900 shrink-0 font-extrabold">
                  <Icon name="check" size={14} />
                </span>
                <span>Vuela a tu destino favorito con las mejores ofertas verificadas.</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-white">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent text-slate-900 shrink-0 font-extrabold">
                  <Icon name="check" size={14} />
                </span>
                <span>Viaja por el mundo con las mejores aerolíneas asociadas de EE. UU. y México.</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-white">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent text-slate-900 shrink-0 font-extrabold">
                  <Icon name="check" size={14} />
                </span>
                <span>Confía en nosotros: estamos aquí para ayudarte cuando lo necesites.</span>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      {/* 4. "¿Ya Tienes Listos los Datos de tu Vuelo?" (Ice-Blue Gradient Theme) */}
      <section>
        <Container>
          <div className="rounded-[2rem] border border-secondary/20 bg-gradient-to-br from-[#f0f9ff] via-[#e0f2fe] to-[#f8fafc] p-8 lg:p-12 shadow-raised grid gap-8 lg:grid-cols-12 items-center">

            {/* Left Content & Stats */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <Badge tone="brand" className="bg-primary text-white border-none">Reserva Rápida y Sencilla</Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b3a53] leading-tight">
                  ¿Ya Tienes Listos los Datos de tu Vuelo?
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  ¡No lo pienses más! Solicita tus boletos a esos lugares que llevas tanto tiempo soñando con conocer.
                </p>
              </div>

              {/* 3 Stat Boxes Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-card bg-white border border-secondary/20 p-4 text-center shadow-card">
                  <span className="block text-xl font-black text-[#0b3a53] font-mono">500+</span>
                  <span className="text-[11px] font-bold text-slate-600 leading-tight block mt-0.5">
                    Atención al Cliente
                  </span>
                </div>
                <div className="rounded-card bg-white border border-secondary/20 p-4 text-center shadow-card">
                  <span className="block text-xl font-black text-[#0b3a53] font-mono">320+</span>
                  <span className="text-[11px] font-bold text-slate-600 leading-tight block mt-0.5">
                    Destinos Disponibles
                  </span>
                </div>
                <div className="rounded-card bg-white border border-secondary/20 p-4 text-center shadow-card">
                  <span className="block text-xl font-black text-[#0b3a53] font-mono">100+</span>
                  <span className="text-[11px] font-bold text-slate-600 leading-tight block mt-0.5">
                    Ofertas Para Ti
                  </span>
                </div>
              </div>

              {/* Ring Us CTA Button */}
              <div className="pt-2">
                <a
                  href={salesPhone.href}
                  className="inline-flex items-center gap-3 rounded-card bg-[#0b3a53] px-6 py-3.5 text-sm font-extrabold text-white shadow-card hover:bg-secondary transition-colors"
                >
                  <Icon name="phone" size={18} />
                  <span>LLÁMANOS AHORA: {salesPhone.display}</span>
                </a>
              </div>
            </div>

            {/* Right Photo Card with Overlay */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[1.5rem] shadow-raised min-h-[300px] lg:min-h-[340px] group">
                <Image
                  src="/images/destinations/cancun.jpg"
                  alt="Pista de aeropuerto al atardecer"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                {/* Overlay Badge Card */}
                <div className="absolute bottom-4 left-4 right-4 rounded-card bg-white/95 backdrop-blur-md p-4 shadow-card border border-white/40">
                  <h4 className="text-sm font-extrabold text-primary">
                    Tu Próxima Aventura Te Espera
                  </h4>
                  <p className="text-xs text-muted mt-0.5 font-medium">
                    Descubre ofertas increíbles y vuela a tu próximo destino soñado.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 5. "Cada Viaje Tuyo es una Nueva Historia" (Wide & Light Theme) */}
      <section className="relative py-16 overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] border-y border-border">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 items-center">

            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b3a53] leading-tight tracking-tight">
                Cada Viaje Tuyo es una <span className="text-secondary font-extrabold">Nueva Historia</span> Digna de Contar
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                No dejes tu viaje en pausa por más tiempo. Ya sea que quieras explorar ciudades nuevas o perseguir atardeceres, encontramos las mejores ofertas para ti. Haz tu maleta y disfruta tu vuelo con atención verificada para el pasajero.
              </p>

              <div className="pt-2">
                <a
                  href={salesPhone.href}
                  className="inline-flex items-center gap-2.5 rounded-card bg-[#0b3a53] px-6 py-3.5 text-sm font-extrabold text-white shadow-card hover:bg-secondary transition-colors"
                >
                  <Icon name="phone" size={16} />
                  <span>Llama Para Solicitar tu Cotización</span>
                </a>
              </div>
            </div>

            {/* Right 4 Stats Cards Grid (Clean White Light Cards) */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-card bg-surface border border-border p-6 text-center shadow-card hover:shadow-raised transition-all">
                <span className="block text-3xl font-black text-[#0b3a53] font-mono">15+</span>
                <span className="text-xs font-bold text-slate-600 mt-1 block">Destinos Únicos</span>
              </div>

              <div className="rounded-card bg-surface border border-border p-6 text-center shadow-card hover:shadow-raised transition-all">
                <span className="block text-3xl font-black text-[#0b3a53] font-mono">200+</span>
                <span className="text-xs font-bold text-slate-600 mt-1 block">Alojamientos Disponibles</span>
              </div>

              <div className="rounded-card bg-surface border border-border p-6 text-center shadow-card hover:shadow-raised transition-all">
                <span className="block text-3xl font-black text-[#0b3a53] font-mono">350+</span>
                <span className="text-xs font-bold text-slate-600 mt-1 block">Viajeros Felices</span>
              </div>

              <div className="rounded-card bg-surface border border-border p-6 text-center shadow-card hover:shadow-raised transition-all">
                <span className="block text-3xl font-black text-[#0b3a53] font-mono">20+</span>
                <span className="text-xs font-bold text-slate-600 mt-1 block">Destinos Internacionales</span>
              </div>
            </div>

          </div>
        </Container>
      </section>

    </div>
  );
}

/**
 * Spanish partner carrier card. Mirrors the English RedesignedAirlineCard,
 * linking into /vuelos instead of /airlines.
 */
function AerolineaCard({ airline }: { airline: Airline }) {
  return (
    <article className="flex flex-col rounded-[1.25rem] border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-raised overflow-hidden border-t-4 border-t-accent">
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">

        {/* Header: Airline Code Pill + Name & Type */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-field bg-primary text-white text-base font-black tracking-tight shadow-card shrink-0">
              {airline.code}
            </span>
            <div>
              <h3 className="text-base font-extrabold text-primary leading-tight">{airline.name}</h3>
              <p className="text-xs font-semibold text-muted mt-0.5">{paisLabel[airline.country]}</p>
            </div>
          </div>
          <span className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-extrabold text-amber-600 border border-accent/30 shrink-0">
            {tipoLabel[airline.type]}
          </span>
        </div>

        {/* Summary Description */}
        <p className="text-xs leading-relaxed text-muted font-medium">
          {airline.summary}
        </p>

        {/* Hubs & Included Amenities */}
        <div className="space-y-3 border-t border-border pt-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">
              Principales Centros de Operación
            </span>
            <div className="flex flex-wrap gap-1">
              {airline.hubs.slice(0, 3).map((hub) => (
                <span
                  key={hub}
                  className="rounded-full bg-surface-muted px-2.5 py-0.5 text-[11px] font-bold text-primary border border-border"
                >
                  {hub}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">
              Características Destacadas
            </span>
            <ul className="space-y-1 text-xs text-muted font-medium">
              {airline.features.map((feat) => (
                <li key={feat} className="flex items-center gap-1.5">
                  <Icon name="check" size={14} className="text-success shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Card Footer Bar: Price & Detail Button */}
      <div className="bg-surface-muted px-6 py-4 border-t border-border flex items-center justify-between">
        <div>
          <span className="text-[11px] text-muted block font-medium">Desde</span>
          <span className="text-lg font-black text-primary font-mono">
            {formatPrice(airline.startingFareEstimate)}
          </span>
        </div>

        <Link href={`/vuelos/${airline.slug}`}>
          <Button variant="primary" size="sm" className="rounded-full font-bold px-4">
            Ver Detalles ➔
          </Button>
        </Link>
      </div>
    </article>
  );
}
