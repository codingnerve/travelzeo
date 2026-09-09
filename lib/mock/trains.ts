export type TrainCorridor = {
  label: string;
  /** Approximate scheduled journey time, shown as guidance only. */
  typicalDuration: string;
};

export type TrainStation = {
  /** Station code shown in the search field, e.g. NYP. */
  code: string;
  name: string;
  city: string;
};

export type SeatClass = {
  name: string;
  description: string;
};

export type TrainOperator = {
  id: string;
  slug: string;
  /** Short code used for the brand chip. */
  code: string;
  name: string;
  country: string;
  logoAccent: "primary" | "secondary" | "accent";
  /** One-line summary used on the listing cards. */
  summary: string;
  /** Lead paragraph under the H1 on the operator page. */
  intro: string;
  /** Short reasons to book through us, shown as chips. */
  highlights: string[];
  guideIntro: string;
  whyBook: string;
  howToBook: string;
  manageBooking: string;
  seatClassesIntro: string;
  seatClasses: SeatClass[];
  changePolicy: string;
  cancellationPolicy: string;
  baggageIntro: string;
  baggage: { title: string; detail: string }[];
  stationCheckIn: string;
  popularCorridors: TrainCorridor[];
  stations: TrainStation[];
  faqs: { question: string; answer: string }[];
};

/**
 * Rail operators Travelzeo can arrange tickets for, alongside flights.
 *
 * Copy stays at the level of publicly known network facts and always defers the
 * specifics - fares, schedules, exact allowances - to the team, because those
 * change by service and by date. Nothing here should read as a guarantee.
 */
export const trainOperators: TrainOperator[] = [
  {
    id: "amtrak",
    slug: "amtrak",
    code: "AMTK",
    name: "Amtrak",
    country: "United States",
    logoAccent: "secondary",
    summary:
      "The national passenger rail operator in the United States, linking major cities, regional corridors and long-distance scenic routes.",
    intro:
      "Amtrak runs intercity passenger trains across the United States, from busy Northeast Corridor services to long-distance routes that take a couple of days end to end. Search a journey below, compare the options, and we will confirm what is actually running on your dates.",
    highlights: [
      "Downtown-to-downtown stations",
      "Generous carry-on allowance",
      "No airport security queue",
    ],
    guideIntro:
      "Start with the search above: pick your departure and arrival stations, your dates, and how many of you are travelling. We will come back with the services running on those days, what they cost, and anything worth knowing before you commit.",
    whyBook:
      "Booking rail yourself is easy enough until something is not obvious - which station is actually closest to where you are staying, whether a sleeper is worth the difference, or what happens to your ticket if plans shift. That is the part we help with. You get a person who looks at your trip, explains the trade-offs in plain terms, and only then arranges the booking.",
    howToBook:
      "Enter your origin and destination stations above, choose your travel dates, and tell us how many passengers are travelling and which class you have in mind. Send the request and our team checks live availability, comes back with the realistic options, and confirms the fare with you before anything is booked. No payment is taken on this website.",
    manageBooking:
      "Plans change, and rail is usually more forgiving about it than flying. Once your booking is arranged, contact us to move your travel dates, add a passenger, adjust seating preferences, or arrange accessibility and dietary requirements. We deal with the operator so you do not have to sit in a queue.",
    seatClassesIntro:
      "Amtrak offers different classes depending on the route and the length of the journey. Which ones are available on your train depends on the service you pick.",
    seatClasses: [
      {
        name: "Coach",
        description:
          "The standard option. Reclining seats with noticeably more legroom than economy on a plane, plus power at most seats. Fine for a few hours, and the sensible choice on shorter corridors.",
      },
      {
        name: "Business Class",
        description:
          "A step up on many corridor services: more space, a quieter carriage, and usually a complimentary non-alcoholic drink. Worth it if you plan to work on the way.",
      },
      {
        name: "Private rooms (Roomette and Bedroom)",
        description:
          "On overnight long-distance routes, private accommodation with seats that convert to beds, bedding provided, meals typically included, and an attendant for the carriage. These sell out earliest, so ask well ahead.",
      },
    ],
    changePolicy:
      "Most flexible Amtrak fares can be changed before departure, and moving to a more expensive train usually means paying only the fare difference. The strictest fare types are the least forgiving, which is exactly why we tell you which type you are looking at before you agree to it.",
    cancellationPolicy:
      "What you get back depends entirely on the fare you booked and how close to departure you cancel - some fares refund to your original payment method, others convert to credit with the operator. We will set out the conditions attached to your specific ticket before anything is confirmed, so there are no surprises later.",
    baggageIntro:
      "Amtrak's allowance is one of the more generous in North American travel, and there is no weighing queue at a check-in desk. The exact rules vary between corridor services and long-distance trains.",
    baggage: [
      {
        title: "Carry-on",
        detail:
          "You can bring personal items plus larger carry-on bags aboard, stored at the carriage ends or overhead. Considerably more relaxed than an airline, though there are still size and weight limits per bag.",
      },
      {
        title: "Checked baggage",
        detail:
          "Available on selected routes and at staffed stations only - plenty of stations do not offer it at all. We check whether your specific journey supports checked bags before you rely on it.",
      },
    ],
    stationCheckIn:
      "For most journeys you simply turn up and board with a digital ticket on your phone or a printed barcode. Larger stations have ticket kiosks, Red Cap assistance for luggage and mobility, and lounges for sleeper and premium passengers. Arriving thirty minutes ahead is usually plenty, though allow longer at big stations or if you are checking bags.",
    popularCorridors: [
      { label: "New York - Washington DC", typicalDuration: "about 3h" },
      { label: "Boston - New York", typicalDuration: "about 4h" },
      { label: "Chicago - Milwaukee", typicalDuration: "about 1h 30m" },
      { label: "Seattle - Portland", typicalDuration: "about 4h" },
      { label: "Los Angeles - San Diego", typicalDuration: "about 2h 45m" },
      { label: "Philadelphia - New York", typicalDuration: "about 1h 20m" },
      { label: "New York - Miami", typicalDuration: "about 28h" },
      { label: "Chicago - San Francisco", typicalDuration: "about 51h" },
    ],
    stations: [
      { code: "NYP", name: "New York Penn Station", city: "New York" },
      { code: "WAS", name: "Washington Union Station", city: "Washington DC" },
      { code: "BOS", name: "Boston South Station", city: "Boston" },
      { code: "PHL", name: "William H. Gray III 30th Street", city: "Philadelphia" },
      { code: "CHI", name: "Chicago Union Station", city: "Chicago" },
      { code: "MKE", name: "Milwaukee Intermodal", city: "Milwaukee" },
      { code: "SEA", name: "Seattle King Street", city: "Seattle" },
      { code: "PDX", name: "Portland Union Station", city: "Portland" },
      { code: "LAX", name: "Los Angeles Union Station", city: "Los Angeles" },
      { code: "SAN", name: "San Diego Santa Fe Depot", city: "San Diego" },
      { code: "MIA", name: "Miami Station", city: "Miami" },
      { code: "EMY", name: "Emeryville", city: "San Francisco Bay Area" },
    ],
    faqs: [
      {
        question: "Can Travelzeo book Amtrak tickets for me?",
        answer:
          "Yes. Send us a request with your route, dates and passenger details. Our team checks what is available and contacts you to confirm the fare and complete the booking. No payment is taken on this website.",
      },
      {
        question: "How far ahead should I request a rail booking?",
        answer:
          "Earlier is better, particularly for sleeping accommodation on long-distance routes and for travel around public holidays. The cheaper fare buckets on any given train tend to go first.",
      },
      {
        question: "Do I need to arrive as early as I would for a flight?",
        answer:
          "Usually not. Boarding is much closer to departure than airport check-in, though busy stations and journeys with checked bags need more time. We will tell you what applies to your journey.",
      },
      {
        question: "Is the train actually competitive with flying?",
        answer:
          "On shorter corridors it often is, once you count getting to the airport, security and the trip into town at the other end. On longer routes it is a different kind of trip rather than a faster one.",
      },
    ],
  },
  {
    id: "tren-maya",
    slug: "tren-maya",
    code: "MAYA",
    name: "Tren Maya",
    country: "Mexico",
    logoAccent: "accent",
    summary:
      "Passenger rail across Mexico's Yucatan Peninsula, connecting Cancun with Merida, Tulum, Campeche and Palenque.",
    intro:
      "Tren Maya connects destinations across the Yucatan Peninsula, including several our customers already fly into. If you are landing in Cancun, it is a practical way to reach Merida, Tulum, Campeche or Palenque without arranging a car or a long road transfer.",
    highlights: [
      "Connects with Cancun arrivals",
      "Reaches inland archaeological sites",
      "No long road transfers",
    ],
    guideIntro:
      "Pick your stations and dates above and send the request. Because most people travelling this line have just flown in, tell us your flight details too and we will line the rail leg up with your arrival rather than booking it in isolation.",
    whyBook:
      "This is a young railway, and service patterns are still settling down - which means the timetable you find online is not always the timetable running next month. We check live schedules for your dates, work out which station actually suits your hotel, and make sure your train is not leaving before your flight lands.",
    howToBook:
      "Choose your departure and arrival stations above, add your dates and passenger count, then send the request. If you are combining it with a flight into Cancun, mention that and we will look at both together. Our team confirms availability and the fare with you before anything is booked.",
    manageBooking:
      "Get in touch with your reference and we will handle changes to your travel dates, additional passengers, or seating preferences. If your inbound flight moves, tell us as early as you can and we will look at shifting the rail leg to match.",
    seatClassesIntro:
      "Service classes vary by route and by the train operating that day. We confirm what is available on your specific service.",
    seatClasses: [
      {
        name: "Standard seating",
        description:
          "Reserved, air-conditioned seating with luggage space at the carriage ends. Comfortable for the shorter hops along the coast.",
      },
      {
        name: "Premier seating",
        description:
          "Available on selected services, with more space and a quieter carriage. A reasonable upgrade on the longer inland legs.",
      },
    ],
    changePolicy:
      "Change conditions depend on the fare and the service you booked. Because schedules on this line are still evolving, we recommend keeping some flexibility in your plans, and we will tell you what your ticket allows before you commit to it.",
    cancellationPolicy:
      "Refund conditions vary by fare type and how far ahead you cancel. We will explain exactly what applies to your ticket before anything is confirmed rather than after, so you can decide with the full picture.",
    baggageIntro:
      "Luggage travels with you in the carriage rather than being checked in, so the practical limit is what fits the racks and the space at the carriage ends.",
    baggage: [
      {
        title: "In-carriage luggage",
        detail:
          "Cases and bags are stowed at the carriage ends or overhead. If you are moving hotels with large suitcases, tell us and we will flag anything worth knowing for your service.",
      },
      {
        title: "No checked service",
        detail:
          "There is no airline-style checked baggage on this route, which also means no baggage queue and no waiting at the other end.",
      },
    ],
    stationCheckIn:
      "Board with your reservation on your phone or as a printed ticket. Stations are generally newer and straightforward to navigate, though several sit outside the town centre, so factor in a short taxi or transfer at either end. We will tell you which ones those are for your journey.",
    popularCorridors: [
      { label: "Cancun - Merida", typicalDuration: "about 3h" },
      { label: "Cancun - Tulum", typicalDuration: "about 1h 30m" },
      { label: "Merida - Campeche", typicalDuration: "about 2h" },
      { label: "Merida - Palenque", typicalDuration: "about 5h" },
      { label: "Cancun - Valladolid", typicalDuration: "about 2h" },
      { label: "Tulum - Merida", typicalDuration: "about 2h 30m" },
      { label: "Campeche - Palenque", typicalDuration: "about 3h 30m" },
      { label: "Cancun - Playa del Carmen", typicalDuration: "about 1h" },
    ],
    stations: [
      { code: "CUN", name: "Cancun Airport", city: "Cancun" },
      { code: "CUC", name: "Cancun Centro", city: "Cancun" },
      { code: "PDC", name: "Playa del Carmen", city: "Playa del Carmen" },
      { code: "TQO", name: "Tulum", city: "Tulum" },
      { code: "VLD", name: "Valladolid", city: "Valladolid" },
      { code: "CHZ", name: "Chichen Itza", city: "Chichen Itza" },
      { code: "MID", name: "Merida Teya", city: "Merida" },
      { code: "CPE", name: "Campeche", city: "Campeche" },
      { code: "PQE", name: "Palenque", city: "Palenque" },
      { code: "BCL", name: "Bacalar", city: "Bacalar" },
    ],
    faqs: [
      {
        question: "Can I combine a flight and a rail leg in one request?",
        answer:
          "Yes, and we would encourage it. Add both to the same request and we will look at them together so your train connects sensibly with your arrival time.",
      },
      {
        question: "Which stations are useful for reaching the coast?",
        answer:
          "Cancun and Tulum are the usual starting points for the Caribbean coast, and Merida works well for the inland cultural sites. We will advise which station suits your accommodation.",
      },
      {
        question: "Are schedules the same all year?",
        answer:
          "No. Service patterns and frequencies change through the year, so we check live timetables for your travel dates rather than quoting a fixed schedule here.",
      },
      {
        question: "How far are the stations from the towns they serve?",
        answer:
          "It varies, and several sit outside the centre. We will tell you which ones need a transfer so you can budget the time and cost.",
      },
    ],
  },
];

export function findTrainOperator(slug: string): TrainOperator | undefined {
  return trainOperators.find((operator) => operator.slug === slug);
}

/** Stations across every operator, for the search widget on the rail hub. */
export const allTrainStations: TrainStation[] = trainOperators
  .flatMap((operator) => operator.stations)
  .filter(
    (station, index, list) =>
      list.findIndex((other) => other.code === station.code) === index,
  );
