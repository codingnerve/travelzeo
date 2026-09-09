export type Airline = {
  id: string;
  slug: string;
  code: string;
  name: string;
  country: string;
  type: "Full Service" | "Low Cost";
  logoAccent: "primary" | "secondary" | "accent";
  summary: string;
  description: string;
  hubs: string[];
  popularRoutes: string[];
  features: string[];
  cabins: string[];
  baggagePolicy: string;
  amenities: string[];
  startingFareEstimate: number;
  sampleSchedules: {
    route: string;
    flightNo: string;
    departure: string;
    arrival: string;
    duration: string;
    cabin: string;
  }[];
  airlineFaqs: { question: string; answer: string }[];
};

export const airlines: Airline[] = [
  {
    id: "american-airlines",
    slug: "american-airlines",
    code: "AA",
    name: "American Airlines",
    country: "United States",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Leading US carrier operating extensive daily non-stop flights to Cancún, Mexico City, and Cabo San Lucas.",
    description:
      "American Airlines is one of the world's largest carriers, serving as a primary link between major American cities and top destinations across Mexico. Operating from key hubs in Dallas/Fort Worth (DFW), Miami (MIA), Chicago (ORD), and Phoenix (PHX), American offers multiple daily non-stop flights to Cancún, Mexico City, Los Cabos, and Puerto Vallarta. Passengers enjoy a choice of Basic Economy, Main Cabin, Main Cabin Extra with extra legroom, and Flagship Business class on select routes.",
    hubs: ["Dallas (DFW)", "Miami (MIA)", "Chicago (ORD)", "New York (JFK)"],
    popularRoutes: ["New York (JFK) to Cancún (CUN)", "Dallas (DFW) to Cancún (CUN)", "Miami (MIA) to Cancún (CUN)"],
    features: ["Free inflight entertainment", "Main Cabin Extra options", "Generous baggage allowances"],
    cabins: ["Basic Economy", "Main Cabin", "Main Cabin Extra", "First / Business Class"],
    baggagePolicy:
      "Basic Economy includes 1 personal item and 1 standard carry-on bag free of charge. Checked bags start at $35 USD for the first bag on international flights to Mexico.",
    amenities: ["Free personal device streaming", "Complimentary non-alcoholic drinks", "In-seat power outlets & USB", "Onboard high-speed Wi-Fi available"],
    startingFareEstimate: 199,
    sampleSchedules: [
      { route: "New York (JFK) to Cancún (CUN)", flightNo: "AA 1420", departure: "09:40 AM", arrival: "01:50 PM", duration: "4h 10m", cabin: "Main Cabin & Business" },
      { route: "Dallas (DFW) to Cancún (CUN)", flightNo: "AA 1084", departure: "08:15 AM", arrival: "10:55 AM", duration: "2h 40m", cabin: "Main Cabin & First Class" },
      { route: "Miami (MIA) to Cancún (CUN)", flightNo: "AA 2205", departure: "10:10 AM", arrival: "12:00 PM", duration: "1h 50m", cabin: "Main Cabin & Business" }
    ],
    airlineFaqs: [
      {
        question: "Does American Airlines include a carry-on bag on flights to Mexico?",
        answer: "Yes! All American Airlines fares (including Basic Economy) include 1 personal item and 1 standard overhead carry-on bag free of charge."
      },
      {
        question: "How early should I check in at the airport for an American Airlines international flight?",
        answer: "We recommend arriving at DFW, JFK, or MIA at least 2.5 to 3 hours before scheduled departure for international document verification."
      }
    ]
  },
  {
    id: "aeromexico",
    slug: "aeromexico",
    code: "AM",
    name: "Aeroméxico",
    country: "Mexico",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Mexico's flagship airline connecting Mexico City and Guadalajara to major American hubs daily.",
    description:
      "Aeroméxico is Mexico's flagship airline, famous for warm hospitality, comfortable cabins, and premier connectivity. Operating out of Terminal 2 at Mexico City International Airport (MEX) and Guadalajara (GDL), Aeroméxico connects top US markets including Los Angeles, Chicago, Houston, New York, and Miami to destinations throughout Mexico. As a founding SkyTeam alliance member, passengers benefit from smooth transfers, global lounge access, and reciprocal frequent flyer rewards.",
    hubs: ["Mexico City (MEX)", "Guadalajara (GDL)", "Monterrey (MTY)"],
    popularRoutes: ["Los Angeles (LAX) to Mexico City (MEX)", "Chicago (ORD) to Mexico City (MEX)", "Houston (IAH) to Guadalajara (GDL)"],
    features: ["Complimentary snacks & beverages", "Premier Class business cabin", "SkyTeam alliance benefits"],
    cabins: ["Basic Fare", "Classic Fare", "AM Plus (Extra Legroom)", "Clase Premier (Business)"],
    baggagePolicy:
      "Classic and AM Plus fares include 1 carry-on bag up to 10kg (22 lbs) plus a personal item. First checked bag fee is typically $30 USD when paid in advance.",
    amenities: ["Free messaging on WhatsApp & iMessage", "Complimentary tequila, beer & soft drinks", "Touchscreen seatback entertainment", "SkyPriority airport services"],
    startingFareEstimate: 240,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Mexico City (MEX)", flightNo: "AM 643", departure: "06:30 AM", arrival: "12:15 PM", duration: "3h 45m", cabin: "Classic & Clase Premier" },
      { route: "Chicago (ORD) to Mexico City (MEX)", flightNo: "AM 687", departure: "01:20 PM", arrival: "05:45 PM", duration: "4h 25m", cabin: "Classic & Clase Premier" }
    ],
    airlineFaqs: [
      {
        question: "Are complimentary drinks included on Aeroméxico flights?",
        answer: "Yes, Aeroméxico serves complimentary snacks, soft drinks, beer, and tequila on international flights between the US and Mexico."
      },
      {
        question: "What is Clase Premier on Aeroméxico?",
        answer: "Clase Premier is Aeroméxico's premium business class featuring priority check-in, lounge access, lie-flat seats or wider recliners, gourmet dining, and premier lounge access."
      }
    ]
  },
  {
    id: "delta-air-lines",
    slug: "delta-air-lines",
    code: "DL",
    name: "Delta Air Lines",
    country: "United States",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Award-winning carrier providing daily non-stop service between US cities and Mexican resort destinations.",
    description:
      "Delta Air Lines delivers an industry-leading travel experience on routes connecting the US to Mexico. Thanks to its strategic partnership with Aeroméxico, Delta provides seamless schedules from Atlanta (ATL), Los Angeles (LAX), Minneapolis (MSP), and New York (JFK) directly into Cancún, Cabo San Lucas, Puerto Vallarta, and Mexico City. Passengers enjoy fast Free Wi-Fi for SkyMiles members, premium seatback entertainment, and attentive service.",
    hubs: ["Atlanta (ATL)", "Los Angeles (LAX)", "New York (JFK)", "Minneapolis (MSP)"],
    popularRoutes: ["New York (JFK) to Cancún (CUN)", "Los Angeles (LAX) to Cabo San Lucas (SJD)", "Atlanta (ATL) to Cancún (CUN)"],
    features: ["Fast Wi-Fi available", "First Class & Delta One suites", "Free seat selection on select fares"],
    cabins: ["Basic Economy", "Main Cabin", "Delta Comfort+", "First Class / Delta One"],
    baggagePolicy:
      "Main Cabin and higher include 1 personal item and 1 carry-on bag free. Standard checked bag is $35 USD for international economy tickets.",
    amenities: ["Fast Free Wi-Fi for SkyMiles members", "1,000+ hours of free seatback movies & TV", "Complimentary Starbucks coffee & snacks", "Power outlets at every seat"],
    startingFareEstimate: 210,
    sampleSchedules: [
      { route: "New York (JFK) to Cancún (CUN)", flightNo: "DL 1892", departure: "03:15 PM", arrival: "07:25 PM", duration: "4h 10m", cabin: "Main Cabin & Delta One" },
      { route: "Los Angeles (LAX) to Cabo San Lucas (SJD)", flightNo: "DL 1740", departure: "11:45 AM", arrival: "02:05 PM", duration: "2h 20m", cabin: "Main Cabin & First Class" }
    ],
    airlineFaqs: [
      {
        question: "Does Delta offer free Wi-Fi on flights to Mexico?",
        answer: "Yes, fast Free Wi-Fi powered by T-Mobile is available on most Delta domestic and near-international aircraft for SkyMiles members."
      }
    ]
  },
  {
    id: "united-airlines",
    slug: "united-airlines",
    code: "UA",
    name: "United Airlines",
    country: "United States",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Major transcontinental airline serving Cancún, Mexico City, Puerto Vallarta, and San José del Cabo.",
    description:
      "United Airlines offers extensive coverage into Mexico from major hubs in Houston (IAH), Chicago (ORD), Newark (EWR), Denver (DEN), and San Francisco (SFO). Whether flying into Mexico City for business or escaping to Cancún or Los Cabos for leisure, United provides reliable scheduling, United Economy, Economy Plus extra legroom, and United First / Polaris business amenities.",
    hubs: ["Houston (IAH)", "Chicago (ORD)", "San Francisco (SFO)", "Newark (EWR)"],
    popularRoutes: ["Houston (IAH) to Guadalajara (GDL)", "Chicago (ORD) to Mexico City (MEX)", "San Francisco (SFO) to Mexico City (MEX)"],
    features: ["United Economy & Economy Plus", "Star Alliance network", "Direct hub connections"],
    cabins: ["Basic Economy", "United Economy", "Economy Plus", "United First / Business"],
    baggagePolicy:
      "United Economy includes 1 overhead carry-on and 1 personal item. First checked bag fee is $35 USD for standard international fares.",
    amenities: ["United Private Screening on personal devices", "Inflight Wi-Fi available", "Complimentary snacks & non-alcoholic beverages", "Star Alliance priority perks"],
    startingFareEstimate: 220,
    sampleSchedules: [
      { route: "Chicago (ORD) to Mexico City (MEX)", flightNo: "UA 1621", departure: "08:45 AM", arrival: "01:10 PM", duration: "4h 25m", cabin: "United Economy & Business" }
    ],
    airlineFaqs: [
      {
        question: "Can I bring a carry-on bag on United Basic Economy to Mexico?",
        answer: "Yes! On international flights to Mexico, United Basic Economy passengers are permitted 1 personal item AND 1 full-size carry-on bag free."
      }
    ]
  },
  {
    id: "volaris",
    slug: "volaris",
    code: "Y4",
    name: "Volaris",
    country: "Mexico",
    type: "Low Cost",
    logoAccent: "accent",
    summary: "Ultra-low-cost Mexican carrier offering budget-friendly non-stop flights between the US and Mexico.",
    description:
      "Volaris is Mexico's leading ultra-low-cost airline, renowned for making air travel accessible with unbundled low starting fares. Operating an ultra-modern fleet of Airbus A320 and A321 aircraft, Volaris connects major US cities including Los Angeles, Dallas, Chicago, Houston, and Sacramento directly to Mexican destinations like Mexico City, Guadalajara, Cancún, and Michoacán.",
    hubs: ["Mexico City (MEX)", "Guadalajara (GDL)", "Tijuana (TIJ)"],
    popularRoutes: ["Los Angeles (LAX) to Mexico City (MEX)", "Dallas (DFW) to Cancún (CUN)"],
    features: ["Budget-friendly base fares", "Customizable baggage add-ons", "Point-to-point routes"],
    cabins: ["Zero Fare", "Basic Fare", "Plus Fare"],
    baggagePolicy:
      "Zero Fare includes 1 small personal item only. Basic and Plus fares add 1 carry-on bag (up to 15kg / 33 lbs) and checked luggage options.",
    amenities: ["A la carte snack & beverage purchase", "Comfortable modern leather seats", "VClub membership discount fares", "Affordable priority boarding"],
    startingFareEstimate: 149,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Mexico City (MEX)", flightNo: "Y4 911", departure: "11:10 AM", arrival: "04:55 PM", duration: "3h 45m", cabin: "Basic & Plus" },
      { route: "Dallas (DFW) to Cancún (CUN)", flightNo: "Y4 3012", departure: "12:30 PM", arrival: "03:10 PM", duration: "2h 40m", cabin: "Basic & Plus" }
    ],
    airlineFaqs: [
      {
        question: "What is included in a Volaris Zero Fare ticket?",
        answer: "Volaris Zero Fare includes only 1 small personal item (backpack or purse) that fits under the seat in front of you. Carry-on and checked luggage can be added for a fee."
      }
    ]
  },
  {
    id: "vivaaerobus",
    slug: "vivaaerobus",
    code: "VB",
    name: "VivaAerobus",
    country: "Mexico",
    type: "Low Cost",
    logoAccent: "accent",
    summary: "Low-cost airline operating affordable flights connecting major US cities directly to Mexican beaches.",
    description:
      "VivaAerobus is a popular Mexican low-cost carrier focusing on high-frequency, affordable point-to-point routes. Operating a young fleet of Airbus A320neo and A321neo planes, VivaAerobus provides budget-friendly non-stop service connecting Chicago, Houston, Dallas, San Antonio, and Miami directly to Cancún, Mexico City, and Monterrey.",
    hubs: ["Monterrey (MTY)", "Mexico City (MEX)", "Cancún (CUN)"],
    popularRoutes: ["Houston (IAH) to Cancún (CUN)", "Chicago (ORD) to Cancún (CUN)"],
    features: ["Low starting fares", "Zero-baggage Light Fares", "Flexible travel extras"],
    cabins: ["Zero Fare", "Light Fare", "Extra Fare", "Smart Fare"],
    baggagePolicy:
      "Zero Fare permits 1 personal item under 10kg. Smart Fare includes personal item, carry-on bag, and 25kg checked bag.",
    amenities: ["Onboard buy-on-board snacks & drinks", "Digital mobile boarding pass", "Flexible date change options", "Affordable seat selection"],
    startingFareEstimate: 139,
    sampleSchedules: [
      { route: "Houston (IAH) to Cancún (CUN)", flightNo: "VB 402", departure: "10:15 AM", arrival: "12:35 PM", duration: "2h 20m", cabin: "Light & Smart" }
    ],
    airlineFaqs: [
      {
        question: "How does VivaAerobus compare for budget travel to Mexico?",
        answer: "VivaAerobus offers some of the lowest non-stop fares from Texas and the Midwest to Cancún and Mexico City, allowing passengers to pick only the baggage options they need."
      }
    ]
  },
  {
    id: "jetblue",
    slug: "jetblue",
    code: "B6",
    name: "JetBlue Airways",
    country: "United States",
    type: "Low Cost",
    logoAccent: "secondary",
    summary: "Customer-favorite US airline operating direct flights from the East Coast to Cancún and Los Cabos.",
    description:
      "JetBlue Airways is celebrated for delivering premium comfort at competitive fares. Known for providing the most legroom in coach, free high-speed Fly-Fi Wi-Fi, seatback screens, and complimentary brand-name snacks, JetBlue operates direct non-stop flights from New York (JFK), Boston (BOS), and Fort Lauderdale (FLL) directly to Cancún and Los Cabos.",
    hubs: ["New York (JFK)", "Boston (BOS)", "Fort Lauderdale (FLL)"],
    popularRoutes: ["New York (JFK) to Cancún (CUN)", "Fort Lauderdale (FLL) to Cancún (CUN)"],
    features: ["Most legroom in Economy", "Free Fly-Fi high speed internet", "Free brand-name snacks"],
    cabins: ["Blue Basic", "Blue", "Blue Extra", "Mint (select routes)"],
    baggagePolicy:
      "Blue, Blue Extra, and Mint fares include 1 personal item and 1 overhead carry-on bag. Blue Basic permits a personal item only unless combined with priority perks.",
    amenities: ["Free high-speed Fly-Fi Wi-Fi", "Seatback live TV & movies at every seat", "Unlimited free brand-name snacks & drinks", "In-seat power outlets"],
    startingFareEstimate: 185,
    sampleSchedules: [
      { route: "New York (JFK) to Cancún (CUN)", flightNo: "B6 1751", departure: "07:15 AM", arrival: "11:25 AM", duration: "4h 10m", cabin: "Blue & Even More Space" }
    ],
    airlineFaqs: [
      {
        question: "What makes JetBlue unique on flights to Cancún?",
        answer: "JetBlue offers the most legroom in standard economy, free high-speed Fly-Fi Wi-Fi, individual seatback screens, and free unlimited snacks."
      }
    ]
  }
];

export function findAirline(slug: string): Airline | undefined {
  return airlines.find((airline) => airline.slug === slug || airline.id === slug);
}

