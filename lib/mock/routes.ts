import type { ImageRef } from "@/lib/images";

export type ScheduleSlot = {
  departure: string;
  arrival: string;
  serviceType: string;
  flightNo: string;
  cabin: string;
};

export type PopularRoute = {
  slug: string;
  from: { code: string; city: string; airportName: string };
  to: { code: string; city: string; airportName: string };
  typicalDuration: string;
  nonStopAvailable: boolean;
  indicativeFare: number;
  currency: string;
  description: string;
  operatingTypes: string[];
  bestTimeToFly: string;
  travelTips: string[];
  sampleSchedules: ScheduleSlot[];
  routeFaqs: { question: string; answer: string }[];
  image: ImageRef;
};

export const popularRoutes: PopularRoute[] = [
  {
    slug: "new-york-to-cancun",
    from: { code: "JFK", city: "New York", airportName: "John F. Kennedy International" },
    to: { code: "CUN", city: "Cancún", airportName: "Cancún International Airport" },
    typicalDuration: "4h 10m",
    nonStopAvailable: true,
    indicativeFare: 299,
    currency: "USD",
    description:
      "Flying from New York to Cancún is one of the most popular tropical getaways on the East Coast. Non-stop flights take roughly 4 hours, taking you straight from the bustling metropolis of NYC to the turquoise waters of Quintana Roo. Whether you're heading down for a beach weekend or a resort holiday, morning departures get you to Cancún in time for late afternoon check-in.",
    operatingTypes: ["Direct Non-stop Flight", "Express Daily Flight", "Connecting Flight"],
    bestTimeToFly: "Early morning departures (around 7:00 AM) are recommended to avoid NYC airfield delays and arrive in Cancún before mid-day resort check-in times.",
    travelTips: [
      "Ensure your US passport is valid for your entire stay in Mexico.",
      "Cancún operates in Eastern Standard Time (EST) with no daylight saving time adjustments.",
      "Pre-arrange your airport shuttle from CUN Terminal 3 or 4 to avoid airport taxi negotiation stress.",
      "Most carriers allow one personal item and carry-on bag included in basic economy."
    ],
    sampleSchedules: [
      { departure: "07:15 AM", arrival: "11:25 AM", serviceType: "Direct Non-stop", flightNo: "TZ 1751", cabin: "Economy & Extra Legroom" },
      { departure: "09:40 AM", arrival: "01:50 PM", serviceType: "Express Direct", flightNo: "TZ 1420", cabin: "Main Cabin & Business" },
      { departure: "03:15 PM", arrival: "07:25 PM", serviceType: "Afternoon Service", flightNo: "TZ 1892", cabin: "Main Cabin & Executive Suite" }
    ],
    routeFaqs: [
      {
        question: "How long is the non-stop flight from JFK to Cancún?",
        answer: "Direct non-stop flights take approximately 4 hours and 10 minutes depending on wind conditions."
      },
      {
        question: "Do I need a tourist visa to visit Cancún from New York?",
        answer: "US citizens do not require a visa for tourism stays under 180 days. You will be issued a digital tourist card upon clearing Mexican immigration."
      },
      {
        question: "Which terminals handle international arrivals at Cancún Airport?",
        answer: "International flights typically operate out of Terminal 3 and Terminal 4."
      }
    ],
    image: { src: "/images/routes/new-york-cancun.webp", alt: "New York to Cancún flights", accent: "secondary" }
  },
  {
    slug: "los-angeles-to-mexico-city",
    from: { code: "LAX", city: "Los Angeles", airportName: "Los Angeles International" },
    to: { code: "MEX", city: "Mexico City", airportName: "Benito Juárez International" },
    typicalDuration: "3h 45m",
    nonStopAvailable: true,
    indicativeFare: 240,
    currency: "USD",
    description:
      "Connecting Southern California to Mexico's cultural capital, flights from LAX to Mexico City are short and frequent. In under 4 hours, you'll land at Benito Juárez International Airport, ready to explore historic neighborhoods like Condesa, Roma Norte, and Coyoacán.",
    operatingTypes: ["Direct Non-stop Flight", "Full Service Cabin", "Overnight Sleeper"],
    bestTimeToFly: "Mid-day flights around 11:00 AM provide smooth baggage collection and let you reach your Mexico City hotel right as afternoon check-in opens.",
    travelTips: [
      "Mexico City sits at an altitude of 7,350 feet (2,240 meters) — stay hydrated during your first day.",
      "Use official airport taxi counters (Tarjetas de Taxi) inside MEX terminal arrivals or authorized rideshares.",
      "Keep your digital customs QR code accessible on your phone upon arrival."
    ],
    sampleSchedules: [
      { departure: "06:30 AM", arrival: "12:15 PM", serviceType: "Morning Non-stop", flightNo: "TZ 643", cabin: "Classic & Premier" },
      { departure: "11:10 AM", arrival: "04:55 PM", serviceType: "Mid-day Direct", flightNo: "TZ 911", cabin: "Economy & Comfort Plus" },
      { departure: "11:55 PM", arrival: "05:35 AM (+1)", serviceType: "Overnight Flight", flightNo: "TZ 8013", cabin: "Sleeper & First Class" }
    ],
    routeFaqs: [
      {
        question: "What is the time difference between Los Angeles and Mexico City?",
        answer: "Mexico City is 2 hours ahead of Pacific Time (PT)."
      },
      {
        question: "How long is the non-stop flight from LAX to MEX?",
        answer: "Direct non-stop flights take approximately 3 hours and 45 minutes."
      }
    ],
    image: { src: "/images/routes/los-angeles-mexico-city.webp", alt: "Los Angeles to Mexico City flights", accent: "primary" }
  },
  {
    slug: "dallas-to-cancun",
    from: { code: "DFW", city: "Dallas", airportName: "Dallas/Fort Worth International" },
    to: { code: "CUN", city: "Cancún", airportName: "Cancún International Airport" },
    typicalDuration: "2h 40m",
    nonStopAvailable: true,
    indicativeFare: 199,
    currency: "USD",
    description:
      "At just 2 hours and 40 minutes, flying from Dallas/Fort Worth to Cancún is one of the fastest ways to reach the beach from Texas. DFW provides upwards of 8 daily non-stop departures, dropping you right into paradise.",
    operatingTypes: ["Direct Express", "Morning Non-stop", "Afternoon Direct"],
    bestTimeToFly: "First-wave morning departures from DFW allow you to be on the beach in Cancún before lunchtime.",
    travelTips: [
      "DFW Terminal D handles all international departures — arrive 2.5 hours prior to departure.",
      "Book seat selection early if traveling with family, as Cancún flights fill up quickly.",
      "Carry some US Dollars cash for tip appreciation, though local Mexican Pesos (MXN) give better rates at local shops."
    ],
    sampleSchedules: [
      { departure: "08:15 AM", arrival: "10:55 AM", serviceType: "Direct Non-stop", flightNo: "TZ 1084", cabin: "Main Cabin & First Class" },
      { departure: "12:30 PM", arrival: "03:10 PM", serviceType: "Afternoon Non-stop", flightNo: "TZ 3012", cabin: "Economy & Comfort Plus" }
    ],
    routeFaqs: [
      {
        question: "How long is the flight from Dallas to Cancún?",
        answer: "Non-stop flights take approximately 2 hours and 40 minutes."
      }
    ],
    image: { src: "/images/routes/dallas-cancun.webp", alt: "Dallas to Cancún flights", accent: "accent" }
  },
  {
    slug: "chicago-to-mexico-city",
    from: { code: "ORD", city: "Chicago", airportName: "O'Hare International Airport" },
    to: { code: "MEX", city: "Mexico City", airportName: "Benito Juárez International" },
    typicalDuration: "4h 25m",
    nonStopAvailable: true,
    indicativeFare: 260,
    currency: "USD",
    description:
      "Direct flights from Chicago O'Hare to Mexico City connect the American Midwest with Mexico's financial and culinary capital. The 4.5-hour flight offers easy scheduling for both business executives and vacationers.",
    operatingTypes: ["Midwest Express", "Direct Non-stop", "Full Service"],
    bestTimeToFly: "Morning flights around 08:30 AM get you to Mexico City in time for a traditional afternoon comida meal.",
    travelTips: [
      "International flights depart from ORD Terminal 5 or Terminal 1 depending on terminal assignment.",
      "Ensure your baggage complies with international carry-on dimensions.",
      "Taxi booths at MEX Airport take fixed card payments before boarding official vehicles."
    ],
    sampleSchedules: [
      { departure: "08:45 AM", arrival: "01:10 PM", serviceType: "Morning Express", flightNo: "TZ 1621", cabin: "Economy & Business" },
      { departure: "01:20 PM", arrival: "05:45 PM", serviceType: "Afternoon Service", flightNo: "TZ 687", cabin: "Main Cabin & Premier" }
    ],
    routeFaqs: [
      {
        question: "What is the flight time from Chicago to Mexico City?",
        answer: "Direct non-stop flights take about 4 hours and 25 minutes."
      }
    ],
    image: { src: "/images/routes/chicago-mexico-city.webp", alt: "Chicago to Mexico City flights", accent: "primary" }
  },
  {
    slug: "miami-to-cancun",
    from: { code: "MIA", city: "Miami", airportName: "Miami International Airport" },
    to: { code: "CUN", city: "Cancún", airportName: "Cancún International Airport" },
    typicalDuration: "1h 50m",
    nonStopAvailable: true,
    indicativeFare: 180,
    currency: "USD",
    description:
      "A quick hop across the Gulf of Mexico, flights from Miami to Cancún take under 2 hours. Serving as a convenient bridge between South Florida and Mexico's Yucatán Peninsula, frequent non-stop services run daily.",
    operatingTypes: ["Gulf Express", "Direct Non-stop", "Daily Shuttle"],
    bestTimeToFly: "Afternoon departures around 2:00 PM allow you to enjoy breakfast in Miami and dinner in Cancún.",
    travelTips: [
      "MIA Concourse D is the main international departure area.",
      "This is one of the shortest international flights out of Florida — perfect for long weekend getaways."
    ],
    sampleSchedules: [
      { departure: "10:10 AM", arrival: "12:00 PM", serviceType: "Direct Non-stop", flightNo: "TZ 2205", cabin: "Main Cabin & Business" },
      { departure: "03:40 PM", arrival: "05:30 PM", serviceType: "Afternoon Non-stop", flightNo: "TZ 1912", cabin: "Main Cabin" }
    ],
    routeFaqs: [
      {
        question: "How far is Cancún from Miami by plane?",
        answer: "The flight distance is roughly 530 miles, taking under 2 hours non-stop."
      }
    ],
    image: { src: "/images/routes/miami-cancun.webp", alt: "Miami to Cancún flights", accent: "secondary" }
  },
  {
    slug: "los-angeles-to-cabo-san-lucas",
    from: { code: "LAX", city: "Los Angeles", airportName: "Los Angeles International" },
    to: { code: "SJD", city: "Cabo San Lucas", airportName: "Los Cabos International Airport" },
    typicalDuration: "2h 20m",
    nonStopAvailable: true,
    indicativeFare: 210,
    currency: "USD",
    description:
      "Flying from LAX to Los Cabos (SJD) is a quick 2-hour and 20-minute flight taking Angelenos to Baja California Sur resorts. With non-stop service options, reaching Cabo for weekend sun and whale watching is effortless.",
    operatingTypes: ["West Coast Express", "Direct Non-stop", "Resort Shuttle"],
    bestTimeToFly: "Morning flights around 09:00 AM let you arrive in Cabo in time for lunch on the beach.",
    travelTips: [
      "SJD Airport has two terminals: Terminal 1 for domestic and Terminal 2 for US international arrivals.",
      "Shared shuttle vans outside SJD Terminal 2 are the most cost-effective way to reach San José del Cabo or Cabo San Lucas hotels."
    ],
    sampleSchedules: [
      { departure: "09:00 AM", arrival: "11:20 AM", serviceType: "Morning Non-stop", flightNo: "TZ 1302", cabin: "Main Cabin & First Class" },
      { departure: "11:45 AM", arrival: "02:05 PM", serviceType: "Mid-day Non-stop", flightNo: "TZ 1740", cabin: "Main Cabin & First Class" }
    ],
    routeFaqs: [
      {
        question: "How long is the flight from LAX to Cabo San Lucas?",
        answer: "Non-stop flights take approximately 2 hours and 20 minutes."
      }
    ],
    image: { src: "/images/routes/los-angeles-cabo.webp", alt: "Los Angeles to Cabo San Lucas flights", accent: "accent" }
  }
];

export function findRoute(slug: string): PopularRoute | undefined {
  return popularRoutes.find((route) => route.slug === slug);
}

export function getRouteSlugFromText(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("new york") || lower.includes("jfk")) return "new-york-to-cancun";
  if (lower.includes("dallas") || lower.includes("dfw")) return "dallas-to-cancun";
  if (lower.includes("miami") || lower.includes("mia") || lower.includes("fort lauderdale")) return "miami-to-cancun";
  if (lower.includes("cabo") || lower.includes("sjd")) return "los-angeles-to-cabo-san-lucas";
  if (lower.includes("los angeles") || lower.includes("lax")) return "los-angeles-to-mexico-city";
  if (lower.includes("chicago") || lower.includes("ord")) return "chicago-to-mexico-city";
  return "new-york-to-cancun";
}
