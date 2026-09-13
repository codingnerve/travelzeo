import type { Airline } from "./airlines";

/**
 * Spanish-language carrier data for the /vuelos section.
 *
 * Deliberately a separate dataset rather than a translation layer over
 * `airlines.ts`: the English /airlines pages and these Spanish pages are edited
 * by different people, and a shared file would make every copy tweak a
 * two-language decision.
 *
 * `country` and `type` stay in English because the listing filters key off
 * them. They are never rendered raw - the components map them through
 * `paisLabel` / `tipoLabel` below.
 */

/** Display label for a carrier's home country. */
export const paisLabel: Record<Airline["country"], string> = {
  "United States": "Estados Unidos",
  Mexico: "México",
};

/** Display label for a carrier's service model. */
export const tipoLabel: Record<Airline["type"], string> = {
  "Full Service": "Servicio Completo",
  "Low Cost": "Bajo Costo",
};

export const aerolineas: Airline[] = [
  {
    id: "american-airlines",
    slug: "american-airlines",
    code: "AA",
    name: "American Airlines",
    country: "United States",
    type: "Full Service",
    logoAccent: "primary",
    summary:
      "Aerolínea líder de Estados Unidos con amplios vuelos directos diarios a Cancún, Ciudad de México y Los Cabos.",
    description:
      "American Airlines es una de las aerolíneas más grandes del mundo y funciona como enlace principal entre las grandes ciudades estadounidenses y los destinos más solicitados de México. Desde sus centros de operaciones en Dallas/Fort Worth (DFW), Miami (MIA), Chicago (ORD) y Phoenix (PHX), American opera varios vuelos directos diarios a Cancún, Ciudad de México, Los Cabos y Puerto Vallarta. Los pasajeros pueden elegir entre Económica Básica, Cabina Principal, Cabina Principal Extra con mayor espacio para las piernas y Clase Ejecutiva Flagship en rutas seleccionadas.",
    hubs: ["Dallas (DFW)", "Miami (MIA)", "Chicago (ORD)", "Nueva York (JFK)"],
    popularRoutes: [
      "Nueva York (JFK) a Cancún (CUN)",
      "Dallas (DFW) a Cancún (CUN)",
      "Miami (MIA) a Cancún (CUN)",
    ],
    features: [
      "Entretenimiento a bordo sin costo",
      "Opciones de Cabina Principal Extra",
      "Franquicia de equipaje generosa",
    ],
    cabins: [
      "Económica Básica",
      "Cabina Principal",
      "Cabina Principal Extra",
      "Primera Clase / Clase Ejecutiva",
    ],
    baggagePolicy:
      "La tarifa Económica Básica incluye 1 artículo personal y 1 equipaje de mano estándar sin costo. El equipaje documentado comienza en 35 USD por la primera maleta en vuelos internacionales hacia México.",
    amenities: [
      "Transmisión gratuita en tu dispositivo personal",
      "Bebidas sin alcohol de cortesía",
      "Tomacorrientes y puertos USB en el asiento",
      "Wi-Fi de alta velocidad disponible a bordo",
    ],
    startingFareEstimate: 199,
    sampleSchedules: [
      {
        route: "Nueva York (JFK) a Cancún (CUN)",
        flightNo: "AA 1420",
        departure: "09:40",
        arrival: "13:50",
        duration: "4h 10min",
        cabin: "Cabina Principal y Ejecutiva",
      },
      {
        route: "Dallas (DFW) a Cancún (CUN)",
        flightNo: "AA 1084",
        departure: "08:15",
        arrival: "10:55",
        duration: "2h 40min",
        cabin: "Cabina Principal y Primera Clase",
      },
      {
        route: "Miami (MIA) a Cancún (CUN)",
        flightNo: "AA 2205",
        departure: "10:10",
        arrival: "12:00",
        duration: "1h 50min",
        cabin: "Cabina Principal y Ejecutiva",
      },
    ],
    airlineFaqs: [
      {
        question:
          "¿American Airlines incluye equipaje de mano en los vuelos a México?",
        answer:
          "Sí. Todas las tarifas de American Airlines, incluida la Económica Básica, incluyen sin costo 1 artículo personal y 1 equipaje de mano estándar para el compartimento superior.",
      },
      {
        question:
          "¿Con cuánta anticipación debo llegar al aeropuerto para un vuelo internacional de American Airlines?",
        answer:
          "Recomendamos llegar a DFW, JFK o MIA al menos 2.5 a 3 horas antes de la salida programada para completar la verificación de documentos internacionales.",
      },
    ],
  },
  {
    id: "aeromexico",
    slug: "aeromexico",
    code: "AM",
    name: "Aeroméxico",
    country: "Mexico",
    type: "Full Service",
    logoAccent: "secondary",
    summary:
      "La aerolínea bandera de México conecta a diario Ciudad de México y Guadalajara con los principales centros aéreos de Estados Unidos.",
    description:
      "Aeroméxico es la aerolínea bandera de México, reconocida por su hospitalidad, sus cabinas cómodas y su excelente conectividad. Desde la Terminal 2 del Aeropuerto Internacional de la Ciudad de México (MEX) y desde Guadalajara (GDL), Aeroméxico enlaza los principales mercados estadounidenses —Los Ángeles, Chicago, Houston, Nueva York y Miami— con destinos por todo México. Como miembro fundador de la alianza SkyTeam, los pasajeros disfrutan de conexiones ágiles, acceso a salas VIP en todo el mundo y acumulación recíproca de millas.",
    hubs: ["Ciudad de México (MEX)", "Guadalajara (GDL)", "Monterrey (MTY)"],
    popularRoutes: [
      "Los Ángeles (LAX) a Ciudad de México (MEX)",
      "Chicago (ORD) a Ciudad de México (MEX)",
      "Houston (IAH) a Guadalajara (GDL)",
    ],
    features: [
      "Bocadillos y bebidas de cortesía",
      "Cabina ejecutiva Clase Premier",
      "Beneficios de la alianza SkyTeam",
    ],
    cabins: [
      "Tarifa Básica",
      "Tarifa Clásica",
      "AM Plus (espacio extra)",
      "Clase Premier (ejecutiva)",
    ],
    baggagePolicy:
      "Las tarifas Clásica y AM Plus incluyen 1 equipaje de mano de hasta 10 kg más un artículo personal. La primera maleta documentada suele costar 30 USD cuando se paga por anticipado.",
    amenities: [
      "Mensajería gratuita por WhatsApp e iMessage",
      "Tequila, cerveza y refrescos de cortesía",
      "Pantalla táctil de entretenimiento en el asiento",
      "Servicios de aeropuerto SkyPriority",
    ],
    startingFareEstimate: 240,
    sampleSchedules: [
      {
        route: "Los Ángeles (LAX) a Ciudad de México (MEX)",
        flightNo: "AM 643",
        departure: "06:30",
        arrival: "12:15",
        duration: "3h 45min",
        cabin: "Clásica y Clase Premier",
      },
      {
        route: "Chicago (ORD) a Ciudad de México (MEX)",
        flightNo: "AM 687",
        departure: "13:20",
        arrival: "17:45",
        duration: "4h 25min",
        cabin: "Clásica y Clase Premier",
      },
    ],
    airlineFaqs: [
      {
        question: "¿Las bebidas de cortesía están incluidas en los vuelos de Aeroméxico?",
        answer:
          "Sí. Aeroméxico ofrece bocadillos, refrescos, cerveza y tequila de cortesía en los vuelos internacionales entre Estados Unidos y México.",
      },
      {
        question: "¿Qué es la Clase Premier de Aeroméxico?",
        answer:
          "Clase Premier es la cabina ejecutiva premium de Aeroméxico e incluye documentación prioritaria, acceso a salas VIP, asientos cama o reclinables más amplios y servicio de alimentos gourmet.",
      },
    ],
  },
  {
    id: "delta-air-lines",
    slug: "delta-air-lines",
    code: "DL",
    name: "Delta Air Lines",
    country: "United States",
    type: "Full Service",
    logoAccent: "primary",
    summary:
      "Aerolínea galardonada con servicio directo diario entre ciudades estadounidenses y los destinos de playa de México.",
    description:
      "Delta Air Lines ofrece una experiencia de viaje líder en la industria en las rutas que conectan Estados Unidos con México. Gracias a su alianza estratégica con Aeroméxico, Delta brinda itinerarios sin complicaciones desde Atlanta (ATL), Los Ángeles (LAX), Mineápolis (MSP) y Nueva York (JFK) directamente a Cancún, Los Cabos, Puerto Vallarta y Ciudad de México. Los pasajeros disfrutan de Wi-Fi gratuito y veloz para los socios SkyMiles, entretenimiento premium en el asiento y un servicio atento.",
    hubs: ["Atlanta (ATL)", "Los Ángeles (LAX)", "Nueva York (JFK)", "Mineápolis (MSP)"],
    popularRoutes: [
      "Nueva York (JFK) a Cancún (CUN)",
      "Los Ángeles (LAX) a Los Cabos (SJD)",
      "Atlanta (ATL) a Cancún (CUN)",
    ],
    features: [
      "Wi-Fi veloz disponible",
      "Primera Clase y suites Delta One",
      "Selección de asiento gratuita en tarifas seleccionadas",
    ],
    cabins: [
      "Económica Básica",
      "Cabina Principal",
      "Delta Comfort+",
      "Primera Clase / Delta One",
    ],
    baggagePolicy:
      "Las tarifas Cabina Principal y superiores incluyen 1 artículo personal y 1 equipaje de mano sin costo. La maleta documentada estándar cuesta 35 USD en boletos internacionales de clase económica.",
    amenities: [
      "Wi-Fi gratuito y veloz para socios SkyMiles",
      "Más de 1,000 horas de películas y series gratuitas en el asiento",
      "Café Starbucks y bocadillos de cortesía",
      "Tomacorrientes en todos los asientos",
    ],
    startingFareEstimate: 210,
    sampleSchedules: [
      {
        route: "Nueva York (JFK) a Cancún (CUN)",
        flightNo: "DL 1892",
        departure: "15:15",
        arrival: "19:25",
        duration: "4h 10min",
        cabin: "Cabina Principal y Delta One",
      },
      {
        route: "Los Ángeles (LAX) a Los Cabos (SJD)",
        flightNo: "DL 1740",
        departure: "11:45",
        arrival: "14:05",
        duration: "2h 20min",
        cabin: "Cabina Principal y Primera Clase",
      },
    ],
    airlineFaqs: [
      {
        question: "¿Delta ofrece Wi-Fi gratuito en los vuelos a México?",
        answer:
          "Sí. El Wi-Fi gratuito de alta velocidad está disponible para los socios SkyMiles en la mayoría de los aviones de Delta en rutas nacionales e internacionales cercanas.",
      },
    ],
  },
  {
    id: "united-airlines",
    slug: "united-airlines",
    code: "UA",
    name: "United Airlines",
    country: "United States",
    type: "Full Service",
    logoAccent: "secondary",
    summary:
      "Gran aerolínea transcontinental que opera a Cancún, Ciudad de México, Puerto Vallarta y San José del Cabo.",
    description:
      "United Airlines ofrece una amplia cobertura hacia México desde sus centros de operaciones en Houston (IAH), Chicago (ORD), Newark (EWR), Denver (DEN) y San Francisco (SFO). Ya sea que viajes a Ciudad de México por negocios o escapes a Cancún o Los Cabos por placer, United ofrece itinerarios confiables, United Economy, Economy Plus con espacio adicional para las piernas y los servicios de United First y Polaris.",
    hubs: ["Houston (IAH)", "Chicago (ORD)", "San Francisco (SFO)", "Newark (EWR)"],
    popularRoutes: [
      "Houston (IAH) a Guadalajara (GDL)",
      "Chicago (ORD) a Ciudad de México (MEX)",
      "San Francisco (SFO) a Ciudad de México (MEX)",
    ],
    features: [
      "United Economy y Economy Plus",
      "Red global Star Alliance",
      "Conexiones directas desde sus centros",
    ],
    cabins: [
      "Económica Básica",
      "United Economy",
      "Economy Plus",
      "United First / Ejecutiva",
    ],
    baggagePolicy:
      "United Economy incluye 1 equipaje de mano para el compartimento superior y 1 artículo personal. La primera maleta documentada cuesta 35 USD en tarifas internacionales estándar.",
    amenities: [
      "United Private Screening en tu dispositivo personal",
      "Wi-Fi disponible a bordo",
      "Bocadillos y bebidas sin alcohol de cortesía",
      "Beneficios prioritarios de Star Alliance",
    ],
    startingFareEstimate: 220,
    sampleSchedules: [
      {
        route: "Chicago (ORD) a Ciudad de México (MEX)",
        flightNo: "UA 1621",
        departure: "08:45",
        arrival: "13:10",
        duration: "4h 25min",
        cabin: "United Economy y Ejecutiva",
      },
    ],
    airlineFaqs: [
      {
        question:
          "¿Puedo llevar equipaje de mano con la tarifa Económica Básica de United a México?",
        answer:
          "Sí. En los vuelos internacionales a México, los pasajeros de Económica Básica de United pueden llevar sin costo 1 artículo personal y 1 equipaje de mano de tamaño completo.",
      },
    ],
  },
  {
    id: "volaris",
    slug: "volaris",
    code: "Y4",
    name: "Volaris",
    country: "Mexico",
    type: "Low Cost",
    logoAccent: "accent",
    summary:
      "Aerolínea mexicana de ultra bajo costo con vuelos directos y económicos entre Estados Unidos y México.",
    description:
      "Volaris es la principal aerolínea de ultra bajo costo de México, reconocida por hacer accesible el transporte aéreo con tarifas base muy económicas y servicios que se contratan por separado. Con una flota moderna de aviones Airbus A320 y A321, Volaris conecta ciudades estadounidenses como Los Ángeles, Dallas, Chicago, Houston y Sacramento directamente con destinos mexicanos como Ciudad de México, Guadalajara, Cancún y Michoacán.",
    hubs: ["Ciudad de México (MEX)", "Guadalajara (GDL)", "Tijuana (TIJ)"],
    popularRoutes: [
      "Los Ángeles (LAX) a Ciudad de México (MEX)",
      "Dallas (DFW) a Cancún (CUN)",
    ],
    features: [
      "Tarifas base económicas",
      "Equipaje adicional personalizable",
      "Rutas punto a punto",
    ],
    cabins: ["Tarifa Cero", "Tarifa Básica", "Tarifa Plus"],
    baggagePolicy:
      "La Tarifa Cero incluye únicamente 1 artículo personal pequeño. Las tarifas Básica y Plus agregan 1 equipaje de mano de hasta 15 kg y opciones de equipaje documentado.",
    amenities: [
      "Venta de bocadillos y bebidas a bordo",
      "Asientos de piel modernos y cómodos",
      "Tarifas con descuento para socios VClub",
      "Abordaje prioritario a bajo costo",
    ],
    startingFareEstimate: 149,
    sampleSchedules: [
      {
        route: "Los Ángeles (LAX) a Ciudad de México (MEX)",
        flightNo: "Y4 911",
        departure: "11:10",
        arrival: "16:55",
        duration: "3h 45min",
        cabin: "Básica y Plus",
      },
      {
        route: "Dallas (DFW) a Cancún (CUN)",
        flightNo: "Y4 3012",
        departure: "12:30",
        arrival: "15:10",
        duration: "2h 40min",
        cabin: "Básica y Plus",
      },
    ],
    airlineFaqs: [
      {
        question: "¿Qué incluye un boleto con Tarifa Cero de Volaris?",
        answer:
          "La Tarifa Cero de Volaris incluye solamente 1 artículo personal pequeño (mochila o bolso) que quepa debajo del asiento delantero. El equipaje de mano y el documentado se pueden agregar con un cargo adicional.",
      },
    ],
  },
  {
    id: "vivaaerobus",
    slug: "vivaaerobus",
    code: "VB",
    name: "VivaAerobus",
    country: "Mexico",
    type: "Low Cost",
    logoAccent: "accent",
    summary:
      "Aerolínea de bajo costo con vuelos económicos que conectan las principales ciudades de Estados Unidos con las playas mexicanas.",
    description:
      "VivaAerobus es una popular aerolínea mexicana de bajo costo enfocada en rutas punto a punto económicas y de alta frecuencia. Con una flota joven de aviones Airbus A320neo y A321neo, VivaAerobus ofrece servicio directo y accesible desde Chicago, Houston, Dallas, San Antonio y Miami hacia Cancún, Ciudad de México y Monterrey.",
    hubs: ["Monterrey (MTY)", "Ciudad de México (MEX)", "Cancún (CUN)"],
    popularRoutes: ["Houston (IAH) a Cancún (CUN)", "Chicago (ORD) a Cancún (CUN)"],
    features: [
      "Tarifas iniciales bajas",
      "Tarifas Light sin equipaje documentado",
      "Servicios adicionales flexibles",
    ],
    cabins: ["Tarifa Cero", "Tarifa Light", "Tarifa Extra", "Tarifa Smart"],
    baggagePolicy:
      "La Tarifa Cero permite 1 artículo personal de hasta 10 kg. La Tarifa Smart incluye artículo personal, equipaje de mano y una maleta documentada de 25 kg.",
    amenities: [
      "Venta de bocadillos y bebidas a bordo",
      "Pase de abordar digital en el móvil",
      "Opciones flexibles de cambio de fecha",
      "Selección de asiento a bajo costo",
    ],
    startingFareEstimate: 139,
    sampleSchedules: [
      {
        route: "Houston (IAH) a Cancún (CUN)",
        flightNo: "VB 402",
        departure: "10:15",
        arrival: "12:35",
        duration: "2h 20min",
        cabin: "Light y Smart",
      },
    ],
    airlineFaqs: [
      {
        question: "¿Cómo se compara VivaAerobus para viajar a México con poco presupuesto?",
        answer:
          "VivaAerobus ofrece algunas de las tarifas directas más bajas desde Texas y el Medio Oeste hacia Cancún y Ciudad de México, y permite que cada pasajero contrate únicamente las opciones de equipaje que necesita.",
      },
    ],
  },
  {
    id: "jetblue",
    slug: "jetblue",
    code: "B6",
    name: "JetBlue Airways",
    country: "United States",
    type: "Low Cost",
    logoAccent: "secondary",
    summary:
      "Aerolínea estadounidense favorita de los pasajeros, con vuelos directos desde la Costa Este a Cancún y Los Cabos.",
    description:
      "JetBlue Airways es reconocida por ofrecer comodidad premium a tarifas competitivas. Famosa por brindar el mayor espacio para las piernas en clase turista, Wi-Fi Fly-Fi gratuito de alta velocidad, pantallas en el asiento y bocadillos de marca sin costo, JetBlue opera vuelos directos desde Nueva York (JFK), Boston (BOS) y Fort Lauderdale (FLL) hacia Cancún y Los Cabos.",
    hubs: ["Nueva York (JFK)", "Boston (BOS)", "Fort Lauderdale (FLL)"],
    popularRoutes: [
      "Nueva York (JFK) a Cancún (CUN)",
      "Fort Lauderdale (FLL) a Cancún (CUN)",
    ],
    features: [
      "El mayor espacio para las piernas en clase turista",
      "Wi-Fi Fly-Fi gratuito de alta velocidad",
      "Bocadillos de marca sin costo",
    ],
    cabins: ["Blue Basic", "Blue", "Blue Extra", "Mint (rutas seleccionadas)"],
    baggagePolicy:
      "Las tarifas Blue, Blue Extra y Mint incluyen 1 artículo personal y 1 equipaje de mano para el compartimento superior. Blue Basic permite únicamente un artículo personal, salvo que se combine con beneficios prioritarios.",
    amenities: [
      "Wi-Fi Fly-Fi gratuito de alta velocidad",
      "Televisión en vivo y películas en cada asiento",
      "Bocadillos y bebidas de marca ilimitados sin costo",
      "Tomacorrientes en el asiento",
    ],
    startingFareEstimate: 185,
    sampleSchedules: [
      {
        route: "Nueva York (JFK) a Cancún (CUN)",
        flightNo: "B6 1751",
        departure: "07:15",
        arrival: "11:25",
        duration: "4h 10min",
        cabin: "Blue y Even More Space",
      },
    ],
    airlineFaqs: [
      {
        question: "¿Qué hace especial a JetBlue en los vuelos a Cancún?",
        answer:
          "JetBlue ofrece el mayor espacio para las piernas en clase turista estándar, Wi-Fi Fly-Fi gratuito de alta velocidad, pantallas individuales en el asiento y bocadillos ilimitados sin costo.",
      },
    ],
  },
];

export function findAerolinea(slug: string): Airline | undefined {
  return aerolineas.find(
    (aerolinea) => aerolinea.slug === slug || aerolinea.id === slug,
  );
}
