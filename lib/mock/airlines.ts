export type Airline = {
  id: string;
  slug: string;
  aliases?: string[];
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
    aliases: ["american", "aa"],
    code: "AA",
    name: "American Airlines",
    country: "United States",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Leading US carrier operating extensive daily non-stop flights to Cancún, Mexico City, and Cabo San Lucas.",
    description:
      "American Airlines is one of the world's largest carriers, serving as a primary link between major American cities and top destinations across Mexico and worldwide. Operating from key hubs in Dallas/Fort Worth (DFW), Miami (MIA), Chicago (ORD), and Phoenix (PHX), American offers multiple daily non-stop flights to Cancún, Mexico City, Los Cabos, and Puerto Vallarta. Passengers enjoy a choice of Basic Economy, Main Cabin, Main Cabin Extra with extra legroom, and Flagship Business class on select routes.",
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
    aliases: ["aero-mexico", "am"],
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
    aliases: ["delta", "dl"],
    code: "DL",
    name: "Delta Air Lines",
    country: "United States",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Award-winning carrier providing daily non-stop service between US cities and Mexican resort destinations.",
    description:
      "Delta Air Lines delivers an industry-leading travel experience on routes connecting the US to Mexico and international destinations worldwide. Thanks to its strategic partnership with Aeroméxico, Delta provides seamless schedules from Atlanta (ATL), Los Angeles (LAX), Minneapolis (MSP), and New York (JFK) directly into Cancún, Cabo San Lucas, Puerto Vallarta, and Mexico City. Passengers enjoy fast Free Wi-Fi for SkyMiles members, premium seatback entertainment, and attentive service.",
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
    aliases: ["united", "ua"],
    code: "UA",
    name: "United Airlines",
    country: "United States",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Major transcontinental airline serving Cancún, Mexico City, Puerto Vallarta, and San José del Cabo.",
    description:
      "United Airlines offers extensive coverage into Mexico and destinations globally from major hubs in Houston (IAH), Chicago (ORD), Newark (EWR), Denver (DEN), and San Francisco (SFO). Whether flying into Mexico City for business or escaping to Cancún or Los Cabos for leisure, United provides reliable scheduling, United Economy, Economy Plus extra legroom, and United First / Polaris business amenities.",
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
    aliases: ["y4"],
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
    aliases: ["viva", "vb"],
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
    aliases: ["jetblue-airways", "b6"],
    code: "B6",
    name: "JetBlue Airways",
    country: "United States",
    type: "Low Cost",
    logoAccent: "secondary",
    summary: "Customer-favorite US airline operating direct flights from the East Coast to Cancún and Los Cabos.",
    description:
      "JetBlue Airways is celebrated for delivering premium comfort at competitive fares. Known for providing the most legroom in coach, free high-speed Fly-Fi Wi-Fi, seatback screens, and complimentary brand-name snacks, JetBlue operates direct non-stop flights from New York (JFK), Boston (BOS), and Fort Lauderdale (FLL) directly to Cancún, Los Cabos, and Caribbean destinations.",
    hubs: ["New York (JFK)", "Boston (BOS)", "Fort Lauderdale (FLL)", "Orlando (MCO)"],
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
  },
  {
    id: "lufthansa",
    slug: "lufthansa",
    aliases: ["lh", "deutsche-lufthansa"],
    code: "LH",
    name: "Lufthansa",
    country: "Germany",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Germany's flagship Star Alliance carrier offering premium transatlantic and European connectivity.",
    description:
      "Lufthansa is Germany's largest airline and a founding member of Star Alliance. Operating out of primary hubs in Frankfurt (FRA) and Munich (MUC), Lufthansa connects travelers across Europe, North America, Latin America, and Asia. Celebrated for German precision, modern long-haul cabins with Allegris luxury seating, and comprehensive inflight dining, Lufthansa is a top choice for transatlantic travel.",
    hubs: ["Frankfurt (FRA)", "Munich (MUC)"],
    popularRoutes: ["New York (JFK) to Frankfurt (FRA)", "Frankfurt (FRA) to Mexico City (MEX)", "Chicago (ORD) to Munich (MUC)"],
    features: ["New Allegris premium cabin design", "Star Alliance worldwide network", "Complimentary hot meals & fine wines"],
    cabins: ["Economy", "Premium Economy", "Business Class", "First Class"],
    baggagePolicy:
      "Economy Classic and higher fares include 1 carry-on bag (up to 8kg) plus 1 checked bag up to 23kg. Light fares permit 1 carry-on bag only.",
    amenities: ["Seatback high-definition entertainment", "FlyNet onboard Wi-Fi", "Complimentary multi-course meals", "Ergonomic headrests with USB ports"],
    startingFareEstimate: 495,
    sampleSchedules: [
      { route: "New York (JFK) to Frankfurt (FRA)", flightNo: "LH 401", departure: "03:55 PM", arrival: "05:35 AM (+1)", duration: "7h 40m", cabin: "Economy & Allegris Business" },
      { route: "Frankfurt (FRA) to Mexico City (MEX)", flightNo: "LH 498", departure: "01:40 PM", arrival: "06:45 PM", duration: "12h 05m", cabin: "Premium Economy & First" }
    ],
    airlineFaqs: [
      {
        question: "Does Lufthansa provide complimentary meals on international long-haul flights?",
        answer: "Yes, all Lufthansa transatlantic and long-haul intercontinental flights include complimentary three-course meals, beverages, and snack services."
      },
      {
        question: "Can I earn Star Alliance miles when flying Lufthansa?",
        answer: "Yes, flights on Lufthansa earn miles with United MileagePlus, Air Canada Aeroplan, and all other Star Alliance frequent flyer programs."
      }
    ]
  },
  {
    id: "klm",
    slug: "klm",
    aliases: ["klm-royal-dutch-airlines", "kl"],
    code: "KL",
    name: "KLM Royal Dutch Airlines",
    country: "Netherlands",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "The world's oldest operating airline, connecting five continents via Amsterdam Airport Schiphol.",
    description:
      "KLM Royal Dutch Airlines, founded in 1919, is the world's oldest airline still operating under its original name. As part of the Air France-KLM Group and SkyTeam alliance, KLM links hundreds of global destinations seamlessly via its award-winning hub at Amsterdam Schiphol (AMS). Known for friendly Dutch hospitality, iconic Delft Blue miniature houses in World Business Class, and modern eco-efficient Boeing 787 and Airbus A350 aircraft.",
    hubs: ["Amsterdam Schiphol (AMS)"],
    popularRoutes: ["New York (JFK) to Amsterdam (AMS)", "Amsterdam (AMS) to Mexico City (MEX)", "Atlanta (ATL) to Amsterdam (AMS)"],
    features: ["Famous Delft Blue miniature houses", "Single-terminal smooth transfers at AMS", "Sustainable aviation pioneer"],
    cabins: ["Economy Class", "Premium Comfort", "World Business Class"],
    baggagePolicy:
      "Standard long-haul Economy includes 1 carry-on bag up to 12kg (combined with personal item) and 1 checked bag up to 23kg on standard fares.",
    amenities: ["Free messaging Wi-Fi on modern aircraft", "Personal seatback screens with 1,000+ hours of media", "Warm meals and Dutch Heineken beer", "Comfortable ergonomic seats"],
    startingFareEstimate: 480,
    sampleSchedules: [
      { route: "New York (JFK) to Amsterdam (AMS)", flightNo: "KL 642", departure: "06:10 PM", arrival: "07:20 AM (+1)", duration: "7h 10m", cabin: "Premium Comfort & World Business" },
      { route: "Amsterdam (AMS) to Mexico City (MEX)", flightNo: "KL 685", departure: "02:30 PM", arrival: "06:50 PM", duration: "11h 20m", cabin: "Economy & World Business" }
    ],
    airlineFaqs: [
      {
        question: "What is KLM's baggage allowance on transatlantic flights?",
        answer: "Standard Economy tickets include 1 checked bag up to 23kg (50 lbs) plus a carry-on and personal item totaling up to 12kg (26 lbs)."
      },
      {
        question: "What makes KLM's World Business Class iconic?",
        answer: "Passengers in World Business Class receive collectible Dutch Delft Blue ceramic houses filled with authentic Bols genever gin on every long-haul flight."
      }
    ]
  },
  {
    id: "alaska-airlines",
    slug: "alaska-airlines",
    aliases: ["alaska", "as"],
    code: "AS",
    name: "Alaska Airlines",
    country: "United States",
    type: "Full Service",
    logoAccent: "primary",
    summary: "West Coast's premier oneworld airline offering top-rated service and extensive Mexico beach getaways.",
    description:
      "Alaska Airlines is renowned for industry-leading customer loyalty, on-time reliability, and generous frequent flyer rewards. Operating primarily along the Pacific corridor from Seattle (SEA), Portland (PDX), San Francisco (SFO), and Los Angeles (LAX), Alaska operates frequent non-stop routes down to Cancún, Puerto Vallarta, Los Cabos, and Loreto. A proud member of the oneworld alliance, Alaska connects West Coast travelers effortlessly across the Americas and beyond.",
    hubs: ["Seattle (SEA)", "Portland (PDX)", "San Francisco (SFO)", "Los Angeles (LAX)", "Anchorage (ANC)"],
    popularRoutes: ["Seattle (SEA) to Cancún (CUN)", "Los Angeles (LAX) to Cabo San Lucas (SJD)", "San Francisco (SFO) to Puerto Vallarta (PVR)"],
    features: ["Industry-leading Mileage Plan rewards", "Most non-stops from West Coast to Mexico", "Oneworld alliance benefits"],
    cabins: ["Saver", "Main Cabin", "Premium Class (extra 4 inches legroom)", "First Class"],
    baggagePolicy:
      "Saver and Main Cabin fares include 1 carry-on bag and 1 personal item free. First checked bag is $35 USD, with complimentary checked bags for Alaska credit card holders.",
    amenities: ["Free personal device streaming with 800+ titles", "Complimentary craft West Coast beverages", "Power outlets at every seat", "High-speed satellite Wi-Fi available"],
    startingFareEstimate: 175,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Cabo San Lucas (SJD)", flightNo: "AS 1284", departure: "09:30 AM", arrival: "01:05 PM", duration: "2h 35m", cabin: "Main Cabin & First Class" },
      { route: "Seattle (SEA) to Cancún (CUN)", flightNo: "AS 1012", departure: "08:15 AM", arrival: "03:45 PM", duration: "5h 30m", cabin: "Premium Class & First Class" }
    ],
    airlineFaqs: [
      {
        question: "Does Alaska Airlines fly non-stop to Mexico?",
        answer: "Yes, Alaska Airlines operates extensive non-stop services to Cancún, Los Cabos, Puerto Vallarta, Mazatlán, and Loreto from LAX, SEA, SFO, and SAN."
      },
      {
        question: "Can I bring a carry-on bag with Alaska Saver fares?",
        answer: "Yes, unlike some other US carriers, Alaska Airlines permits 1 free overhead carry-on bag and 1 personal item even on Saver fares."
      }
    ]
  },
  {
    id: "hawaiian-airlines",
    slug: "hawaiian-airlines",
    aliases: ["hawaiian", "ha"],
    code: "HA",
    name: "Hawaiian Airlines",
    country: "United States",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Authentic island hospitality connecting the US mainland and international hubs with the Hawaiian islands.",
    description:
      "Hawaiian Airlines is Hawaii's largest and longest-serving carrier, celebrated for immersing guests in genuine island aloha from the moment they step onboard. Headquartered in Honolulu (HNL), Hawaiian connects major North American gateway cities — including Los Angeles, San Francisco, Seattle, Las Vegas, and New York — with the Hawaiian Islands and South Pacific destinations. Featuring complimentary hot meals on mainland routes and spacious Airbus A330 and Boeing 787-9 Dreamliners.",
    hubs: ["Honolulu (HNL)", "Kahului (OGG)"],
    popularRoutes: ["Los Angeles (LAX) to Honolulu (HNL)", "San Francisco (SFO) to Maui (OGG)", "Seattle (SEA) to Honolulu (HNL)"],
    features: ["Free hot meals on North America routes", "Starlink ultra-fast free Wi-Fi", "Authentic Hawaiian island hospitality"],
    cabins: ["Main Cabin Basic", "Main Cabin", "Extra Comfort", "Premium Business / Leihōkū Suites"],
    baggagePolicy:
      "Main Cabin includes 1 carry-on bag and 1 personal item. Standard checked bags are $30-$35 USD depending on route, free for HawaiianMiles Premier Club members.",
    amenities: ["Free Starlink high-speed internet", "Island-inspired complimentary hot meals", "Signature Kō Hana Rum cocktails available", "Seatback touchscreens on widebody jets"],
    startingFareEstimate: 219,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Honolulu (HNL)", flightNo: "HA 3", departure: "10:00 AM", arrival: "12:55 PM", duration: "5h 55m", cabin: "Main Cabin & Leihōkū Suites" },
      { route: "San Francisco (SFO) to Maui (OGG)", flightNo: "HA 41", departure: "08:45 AM", arrival: "11:25 AM", duration: "5h 40m", cabin: "Extra Comfort & First Class" }
    ],
    airlineFaqs: [
      {
        question: "Does Hawaiian Airlines offer free meals on US mainland flights?",
        answer: "Yes! Hawaiian Airlines is one of the only US airlines that still serves complimentary hot meals and beverage service in coach on all North America routes."
      },
      {
        question: "Is Wi-Fi free on Hawaiian Airlines?",
        answer: "Hawaiian Airlines has rolled out complimentary high-speed Starlink Wi-Fi across its Airbus A330, A321neo, and Boeing 787 fleet."
      }
    ]
  },
  {
    id: "allegiant-air",
    slug: "allegiant-air",
    aliases: ["allegiant", "g4"],
    code: "G4",
    name: "Allegiant Air",
    country: "United States",
    type: "Low Cost",
    logoAccent: "accent",
    summary: "Ultra-low-cost leisure carrier connecting underserved hometown airports to premier vacation hotspots.",
    description:
      "Allegiant Air is an innovative American low-cost carrier focusing exclusively on leisure travelers. By linking secondary cities and suburban airports directly to top vacation destinations like Las Vegas, Orlando, Phoenix, and Florida's Gulf Coast, Allegiant avoids congested hubs and cuts out layovers. With an unbundled fare structure, passengers can customize their journey with only the baggage and seating options they require.",
    hubs: ["Las Vegas (LAS)", "Orlando Sanford (SFB)", "St. Pete-Clearwater (PIE)", "Phoenix-Mesa (AZA)"],
    popularRoutes: ["Cincinnati (CVG) to Orlando (SFB)", "Grand Rapids (GRR) to St. Petersburg (PIE)", "Belleville (BLV) to Las Vegas (LAS)"],
    features: ["All non-stop point-to-point flights", "Hometown regional airport convenience", "Low base vacation package fares"],
    cabins: ["Standard Economy", "Legroom+ (Extra Pitch)"],
    baggagePolicy:
      "Base fares include 1 personal item that fits beneath the seat. Carry-on overhead bags and checked bags can be added for nominal pre-booking fees.",
    amenities: ["Comfortable leather seating", "Buy-on-board snacks and drinks", "Digital mobile boarding passes", "Discounted hotel and car bundles"],
    startingFareEstimate: 69,
    sampleSchedules: [
      { route: "Cincinnati (CVG) to Orlando Sanford (SFB)", flightNo: "G4 1142", departure: "07:30 AM", arrival: "09:40 AM", duration: "2h 10m", cabin: "Standard & Legroom+" },
      { route: "Des Moines (DSM) to Las Vegas (LAS)", flightNo: "G4 821", departure: "11:15 AM", arrival: "12:50 PM", duration: "3h 35m", cabin: "Standard Economy" }
    ],
    airlineFaqs: [
      {
        question: "Can I bring a carry-on bag free on Allegiant Air?",
        answer: "Allegiant includes 1 small personal item for free. Overhead carry-on bags and checked luggage require an additional fee, which is cheapest when booked in advance."
      },
      {
        question: "Does Allegiant offer connecting flights?",
        answer: "No, Allegiant specializes entirely in point-to-point non-stop flights between regional airports and leisure vacation destinations."
      }
    ]
  },
  {
    id: "jsx",
    slug: "jsx",
    aliases: ["jsx-air", "xe"],
    code: "XE",
    name: "JSX",
    country: "United States",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Hop-on jet service offering private terminal access, zero TSA lines, and spacious 30-seat aircraft.",
    description:
      "JSX redefines domestic air travel by blending the speed and convenience of private jet terminals with the affordability of commercial fares. Operating a fleet of comfortable 30-seat Embraer jets out of private FBO hangars, JSX eliminates long lines: travelers can arrive just 20 minutes before departure, park right by the hangar, and board seamlessly. Free Starlink Wi-Fi, complimentary drinks, and two free checked bags are included for every passenger.",
    hubs: ["Dallas Love Field (DAL)", "Burbank (BUR)", "Scottsdale (SCF)", "Las Vegas (LAS)"],
    popularRoutes: ["Burbank (BUR) to Las Vegas (LAS)", "Dallas (DAL) to Austin (AUS)", "Scottsdale (SCF) to Burbank (BUR)"],
    features: ["Private hangar departure (arrive 20 mins prior)", "Spacious 30-seat cabin configuration", "2 checked bags included free"],
    cabins: ["Hop-On Business Class (1x1 and 1x2 seating)"],
    baggagePolicy:
      "Every JSX ticket includes 2 checked bags up to 50 lbs each plus a personal item and overhead carry-on at zero additional fee.",
    amenities: ["Complimentary high-speed Starlink Wi-Fi", "Free gourmet snacks and cocktails", "Power outlets at every seat", "Frictionless private terminal boarding"],
    startingFareEstimate: 239,
    sampleSchedules: [
      { route: "Burbank (BUR) to Las Vegas (LAS)", flightNo: "XE 210", departure: "08:30 AM", arrival: "09:35 AM", duration: "1h 05m", cabin: "Hop-On Business" },
      { route: "Dallas (DAL) to Austin (AUS)", flightNo: "XE 440", departure: "02:15 PM", arrival: "03:15 PM", duration: "1h 00m", cabin: "Hop-On Business" }
    ],
    airlineFaqs: [
      {
        question: "How early do I need to arrive for a JSX flight?",
        answer: "You only need to arrive 20 to 30 minutes before departure because flights operate from private jet terminals with no standard TSA security lines."
      },
      {
        question: "Are luggage fees charged on JSX?",
        answer: "No, every JSX booking includes 2 checked bags (up to 50 lbs each) and carry-on items completely free."
      }
    ]
  },
  {
    id: "starlux-airlines",
    slug: "starlux-airlines",
    aliases: ["starlux", "jx"],
    code: "JX",
    name: "STARLUX Airlines",
    country: "Taiwan",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Boutique luxury Taiwanese carrier offering 5-star transpacific service and Michelin-inspired dining.",
    description:
      "STARLUX Airlines is a cutting-edge boutique carrier based in Taipei, known for setting an ultra-luxurious standard in modern aviation. Operating state-of-the-art Airbus A350-900 and A330neo aircraft, STARLUX connects North American gateways like Los Angeles (LAX), San Francisco (SFO), and Seattle (SEA) with Taipei and premier Asian destinations. Guests enjoy BMW Designworks interiors, Michelin-starred dining collaborations, 4K seatback monitors, and zero-gravity seating in premium cabins.",
    hubs: ["Taipei Taoyuan (TPE)"],
    popularRoutes: ["Los Angeles (LAX) to Taipei (TPE)", "San Francisco (SFO) to Taipei (TPE)", "Seattle (SEA) to Taipei (TPE)"],
    features: ["BMW Designworks cabin interiors", "Michelin-starred dining onboard", "4K HDR monitors in all classes"],
    cabins: ["Economy Class", "Premium Economy", "Business Class (with privacy doors)", "First Class"],
    baggagePolicy:
      "Economy includes 2 checked bags up to 23kg each and 1 carry-on up to 7kg on US transpacific routes. Business Class includes 2 checked bags up to 32kg.",
    amenities: ["Free messaging Wi-Fi for all classes", "Signature boba milk tea and craft cocktails", "Acqua di Parma luxury amenity kits", "Zero-gravity massage lie-flat suites"],
    startingFareEstimate: 620,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Taipei (TPE)", flightNo: "JX 1", departure: "11:50 PM", arrival: "05:40 AM (+2)", duration: "14h 50m", cabin: "Premium Economy & First" },
      { route: "San Francisco (SFO) to Taipei (TPE)", flightNo: "JX 11", departure: "11:40 PM", arrival: "05:30 AM (+2)", duration: "14h 50m", cabin: "Economy & Business Class" }
    ],
    airlineFaqs: [
      {
        question: "What makes STARLUX Airlines different from other carriers?",
        answer: "STARLUX offers a boutique luxury experience with designer BMW cabin aesthetics, Michelin-starred cuisine, signature boba teas, and lie-flat suites with sliding doors."
      },
      {
        question: "Does STARLUX fly non-stop from the United States?",
        answer: "Yes, STARLUX operates non-stop flights to Taipei from Los Angeles (LAX), San Francisco (SFO), and Seattle (SEA)."
      }
    ]
  },
  {
    id: "breeze-airways",
    slug: "breeze-airways",
    aliases: ["breeze", "mx"],
    code: "MX",
    name: "Breeze Airways",
    country: "United States",
    type: "Low Cost",
    logoAccent: "secondary",
    summary: "Fast-growing nice airline offering affordable non-stop flights between secondary US destinations.",
    description:
      "Breeze Airways was founded by airline entrepreneur David Neeleman with a mission to make leisure air travel simple, comfortable, and affordable. Flying whisper-quiet, fuel-efficient Airbus A220-300 aircraft, Breeze connects underserved city pairs with direct non-stop service. With transparent 'Nice', 'Nicer', and 'Nicest' fare bundles, travelers can choose standard coach, extra-legroom seats, or plush first-class Breeze Ascent seating.",
    hubs: ["Tampa (TPA)", "Charleston (CHS)", "Hartford (BDL)", "New Orleans (MSY)", "Providence (PVD)"],
    popularRoutes: ["Hartford (BDL) to Charleston (CHS)", "Providence (PVD) to Tampa (TPA)", "Richmond (RIC) to Los Angeles (LAX)"],
    features: ["Quiet and modern Airbus A220 jets", "Breeze Ascent first class recliner seats", "No change or cancellation fees"],
    cabins: ["Nice (Standard)", "Nicer (Extra Legroom)", "Nicest (Breeze Ascent First Class)"],
    baggagePolicy:
      "Nice fares include a personal item. Nicer and Nicest fares include 1 carry-on and 1 checked bag up to 50 lbs free.",
    amenities: ["High-speed Viasat Wi-Fi onboard", "In-seat power and USB-C ports", "Complimentary snacks & drinks on premium fares", "Spacious 2x3 Airbus A220 seating"],
    startingFareEstimate: 89,
    sampleSchedules: [
      { route: "Hartford (BDL) to Charleston (CHS)", flightNo: "MX 204", departure: "08:15 AM", arrival: "10:35 AM", duration: "2h 20m", cabin: "Nice & Nicest" },
      { route: "Providence (PVD) to Tampa (TPA)", flightNo: "MX 410", departure: "11:00 AM", arrival: "02:15 PM", duration: "3h 15m", cabin: "Nicer & Breeze Ascent" }
    ],
    airlineFaqs: [
      {
        question: "What is Breeze Ascent on Breeze Airways?",
        answer: "Breeze Ascent is Breeze's premium front-cabin product featuring wide leather recliner seats, generous legroom, complimentary drinks, snacks, and priority boarding."
      },
      {
        question: "Does Breeze Airways charge fees to change flights?",
        answer: "No, Breeze Airways does not charge change or cancellation fees on any of its fare products."
      }
    ]
  },
  {
    id: "air-canada",
    slug: "air-canada",
    aliases: ["aircanada", "ac"],
    code: "AC",
    name: "Air Canada",
    country: "Canada",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Canada's flag carrier connecting major North American hubs with Mexico, Europe, and Asia.",
    description:
      "Air Canada is Canada's largest airline and a founding member of Star Alliance. Operating hubs in Toronto (YYZ), Montreal (YUL), Vancouver (YVR), and Calgary (YYC), Air Canada provides an extensive network connecting North America with Mexico, the Caribbean, Europe, and Asia. Boasting modern Boeing 787 Dreamliner and Airbus A220 fleets, Air Canada offers Aeroplan rewards, Signature Class lie-flat suites, and complimentary seatback entertainment.",
    hubs: ["Toronto Pearson (YYZ)", "Montreal (YUL)", "Vancouver (YVR)", "Calgary (YYC)"],
    popularRoutes: ["Toronto (YYZ) to Cancún (CUN)", "Vancouver (YVR) to Mexico City (MEX)", "Montreal (YUL) to Paris (CDG)"],
    features: ["Award-winning Aeroplan loyalty program", "Air Canada Signature Class lie-flat suites", "Star Alliance global connectivity"],
    cabins: ["Basic Economy", "Standard Economy", "Premium Economy", "Air Canada Signature Class (Business)"],
    baggagePolicy:
      "Standard international fares include 1 carry-on bag plus 1 personal item free. Checked bags are $35 CAD/USD on North America/Mexico routes and free on select long-haul fares.",
    amenities: ["Seatback entertainment with 1,000+ hours of movies & live TV", "Fast satellite Wi-Fi available", "Canadian culinary selections and wine", "In-seat AC and USB power"],
    startingFareEstimate: 215,
    sampleSchedules: [
      { route: "Toronto (YYZ) to Cancún (CUN)", flightNo: "AC 1810", departure: "08:15 AM", arrival: "11:55 AM", duration: "3h 40m", cabin: "Economy & Signature Class" },
      { route: "Vancouver (YVR) to Mexico City (MEX)", flightNo: "AC 996", departure: "03:10 PM", arrival: "09:55 PM", duration: "4h 45m", cabin: "Premium Economy & Business" }
    ],
    airlineFaqs: [
      {
        question: "Does Air Canada fly non-stop to Mexican resort destinations?",
        answer: "Yes, Air Canada and Air Canada Rouge operate direct non-stop flights from Toronto, Montreal, Vancouver, and Calgary to Cancún, Puerto Vallarta, and Los Cabos."
      },
      {
        question: "Can US travelers transit through Canada smoothly with Air Canada?",
        answer: "Yes, major Canadian airports feature seamless intransit customs facilities for US travelers connecting to Europe, Asia, or Mexico."
      }
    ]
  },
  {
    id: "emirates",
    slug: "emirates",
    aliases: ["emirates-airline", "ek"],
    code: "EK",
    name: "Emirates",
    country: "United Arab Emirates",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "World-leading mega carrier famous for luxury Airbus A380 suites, onboard lounges, and global routes.",
    description:
      "Emirates is globally celebrated for setting the gold standard in air travel luxury and global connectivity. From its mega-hub at Dubai International Airport (DXB), Emirates operates the world's largest fleets of Airbus A380s and Boeing 777s, connecting over 150 destinations across six continents. Renowned for its multi-award-winning ice inflight entertainment system, First Class shower spas, and onboard lounge bars, Emirates turns flying into an unforgettable experience.",
    hubs: ["Dubai (DXB)"],
    popularRoutes: ["New York (JFK) to Dubai (DXB)", "Dubai (DXB) to Mexico City (MEX)", "Los Angeles (LAX) to Dubai (DXB)"],
    features: ["A380 Onboard Lounge and First Class Shower Spa", "Multi-award-winning ice entertainment with 6,500 channels", "Gourmet multi-course dining in all classes"],
    cabins: ["Economy Class", "Premium Economy", "Business Class", "First Class Suites"],
    baggagePolicy:
      "Generous allowances: Economy includes 2 checked bags (up to 23kg each) on Americas routes, while Business and First include 2 checked bags up to 32kg each.",
    amenities: ["Free onboard Wi-Fi for Emirates Skywards members", "6,500 channels of movies, live TV and podcasts", "Complimentary fine wines and Champagne", "Bulgari luxury amenity kits in premium classes"],
    startingFareEstimate: 699,
    sampleSchedules: [
      { route: "New York (JFK) to Dubai (DXB)", flightNo: "EK 202", departure: "11:00 PM", arrival: "07:45 PM (+1)", duration: "12h 45m", cabin: "Premium Economy & A380 First" },
      { route: "Barcelona (BCN) to Mexico City (MEX)", flightNo: "EK 255", departure: "11:15 AM", arrival: "04:15 PM", duration: "12h 00m", cabin: "Economy & Business Class" }
    ],
    airlineFaqs: [
      {
        question: "Does Emirates fly to Mexico?",
        answer: "Yes, Emirates operates a popular daily Fifth Freedom flight connecting Dubai and Mexico City (MEX) via Barcelona (BCN) on Boeing 777 aircraft."
      },
      {
        question: "What is included with Emirates ice entertainment?",
        answer: "Emirates ice provides over 6,500 channels of latest Hollywood releases, international movies, live sports channels, and full-season TV box sets at every seat."
      }
    ]
  },
  {
    id: "etihad-airways",
    slug: "etihad-airways",
    aliases: ["etihad", "ey"],
    code: "EY",
    name: "Etihad Airways",
    country: "United Arab Emirates",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "The UAE's national carrier known for bespoke hospitality and modern Boeing 787 and A350 aircraft.",
    description:
      "Etihad Airways, the national carrier of the United Arab Emirates, offers a refined boutique experience connecting Abu Dhabi (AUH) with key hubs across the Americas, Europe, Asia, and Australia. Flying modern Boeing 787 Dreamliners and Airbus A350s, Etihad delivers thoughtfully curated Emirati hospitality, lie-flat Business Studio suites, Giorgio Armani amenity kits, and US Preclearance facilities in Abu Dhabi.",
    hubs: ["Abu Dhabi (AUH)"],
    popularRoutes: ["New York (JFK) to Abu Dhabi (AUH)", "Chicago (ORD) to Abu Dhabi (AUH)", "Abu Dhabi (AUH) to Bangkok (BKK)"],
    features: ["US Customs Border Preclearance in Abu Dhabi", "Armani/Casa luxury diningware", "E-BOX entertainment system"],
    cabins: ["Economy Space", "Economy Smart", "Business Studio", "First Class"],
    baggagePolicy:
      "Economy includes 2 checked bags (23kg each) on US routes plus 1 carry-on (up to 7kg). Business class permits 2 checked bags up to 32kg each.",
    amenities: ["High-speed Wi-Fly internet connectivity", "Complimentary dining and barista coffee", "US Border Preclearance before departure", "Acqua di Parma and Giorgio Armani amenities"],
    startingFareEstimate: 680,
    sampleSchedules: [
      { route: "New York (JFK) to Abu Dhabi (AUH)", flightNo: "EY 100", departure: "10:30 PM", arrival: "07:30 PM (+1)", duration: "13h 00m", cabin: "Business Studio & First" },
      { route: "Chicago (ORD) to Abu Dhabi (AUH)", flightNo: "EY 150", departure: "08:15 PM", arrival: "06:10 PM (+1)", duration: "13h 55m", cabin: "Economy & Business Studio" }
    ],
    airlineFaqs: [
      {
        question: "What is the benefit of US Preclearance when flying Etihad?",
        answer: "At Abu Dhabi Airport, travelers clear US Customs and Immigration before boarding, landing in the United States as domestic passengers with no arrival customs lines."
      },
      {
        question: "What are Etihad Business Studios?",
        answer: "Business Studios feature direct aisle access, fully flat beds up to 6 feet 8 inches, Giorgio Armani bedding, and on-demand fine dining."
      }
    ]
  },
  {
    id: "qatar-airways",
    slug: "qatar-airways",
    aliases: ["qatar", "qr"],
    code: "QR",
    name: "Qatar Airways",
    country: "Qatar",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Repeatedly voted World's Best Airline, renowned for Qsuite business class and Hamad Airport hub.",
    description:
      "Qatar Airways has been crowned the World's Best Airline a record eight times by Skytrax. Based at the futuristic Hamad International Airport (DOH) in Doha, Qatar Airways connects more than 160 destinations worldwide. Celebrated for its groundbreaking Qsuite — featuring sliding privacy doors and double beds in business class — alongside five-star culinary dining and extensive oneworld alliance global perks.",
    hubs: ["Doha Hamad (DOH)"],
    popularRoutes: ["New York (JFK) to Doha (DOH)", "Los Angeles (LAX) to Doha (DOH)", "Dallas (DFW) to Doha (DOH)"],
    features: ["Award-winning Qsuite with sliding privacy doors", "Voted Skytrax World's Best Airline", "Hamad International Airport orchard indoor gardens"],
    cabins: ["Economy Class", "Qsuite Business Class", "First Class"],
    baggagePolicy:
      "Transatlantic Economy fares include 2 checked bags (23kg each) and 1 carry-on (up to 7kg). Business Class includes 2 checked bags up to 32kg each.",
    amenities: ["Super Wi-Fi high-speed internet", "Oryx One entertainment with 4,000+ options", "Diptyque luxury fragrance amenities", "Dine-on-demand chef gourmet menus in Qsuite"],
    startingFareEstimate: 720,
    sampleSchedules: [
      { route: "New York (JFK) to Doha (DOH)", flightNo: "QR 702", departure: "09:00 PM", arrival: "04:45 PM (+1)", duration: "11h 45m", cabin: "Economy & Qsuite Business" },
      { route: "Dallas (DFW) to Doha (DOH)", flightNo: "QR 730", departure: "06:55 PM", arrival: "05:05 PM (+1)", duration: "14h 10m", cabin: "Economy & Qsuite Business" }
    ],
    airlineFaqs: [
      {
        question: "Why is Qatar Airways Qsuite famous?",
        answer: "Qsuite is widely considered the world's finest business class, featuring private sliding doors, customizable quad-seating for families, and double beds in the sky."
      },
      {
        question: "Can I earn American Airlines AAdvantage miles on Qatar Airways?",
        answer: "Yes, Qatar Airways is a member of the oneworld alliance, allowing you to earn and redeem American Airlines AAdvantage miles on all eligible flights."
      }
    ]
  },
  {
    id: "singapore-airlines",
    slug: "singapore-airlines",
    aliases: ["singapore", "sq"],
    code: "SQ",
    name: "Singapore Airlines",
    country: "Singapore",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Iconic five-star carrier celebrated worldwide for legendary service and Singapore Girl hospitality.",
    description:
      "Singapore Airlines is a globally recognized benchmark for aviation excellence, renowned for warm hospitality, state-of-the-art widebody aircraft, and its hub at Singapore Changi Airport (SIN). Flying non-stop ultra-long-haul routes from New York, Los Angeles, and San Francisco to Singapore, the airline offers spacious cabins, Book the Cook gourmet pre-order dining, and KrisFlyer frequent flyer privileges.",
    hubs: ["Singapore Changi (SIN)"],
    popularRoutes: ["New York (JFK) to Singapore (SIN)", "San Francisco (SFO) to Singapore (SIN)", "Los Angeles (LAX) to Tokyo (NRT)"],
    features: ["Book the Cook culinary pre-order service", "KrisWorld inflight entertainment system", "Voted Top 5-Star Global Airline"],
    cabins: ["Economy Class", "Premium Economy", "Business Class", "Suites / First Class"],
    baggagePolicy:
      "Economy on US routes includes 2 checked bags (up to 23kg each) and 1 carry-on (up to 7kg). Business and Suites permit 2 checked bags up to 32kg each.",
    amenities: ["Free unlimited Wi-Fi for all KrisFlyer members", "KrisWorld seatback system with 1,900+ entertainment titles", "Fine Champagne and French dining", "Lalique luxury amenity kits"],
    startingFareEstimate: 750,
    sampleSchedules: [
      { route: "New York (JFK) to Singapore (SIN)", flightNo: "SQ 23", departure: "10:30 PM", arrival: "05:20 AM (+2)", duration: "18h 50m", cabin: "Premium Economy & Business" },
      { route: "Los Angeles (LAX) to Tokyo (NRT)", flightNo: "SQ 11", departure: "02:20 PM", arrival: "05:50 PM (+1)", duration: "11h 30m", cabin: "Economy & Business Class" }
    ],
    airlineFaqs: [
      {
        question: "Does Singapore Airlines offer free Wi-Fi?",
        answer: "Yes, Singapore Airlines provides free unlimited in-flight Wi-Fi across all cabins (including Economy) for KrisFlyer loyalty members."
      },
      {
        question: "What is Book the Cook on Singapore Airlines?",
        answer: "Book the Cook allows Premium Economy, Business, and Suites passengers to pre-select gourmet main courses created by an International Culinary Panel before departure."
      }
    ]
  },
  {
    id: "cathay-pacific",
    slug: "cathay-pacific",
    aliases: ["cathay", "cx"],
    code: "CX",
    name: "Cathay Pacific",
    country: "Hong Kong",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Premier oneworld carrier linking North America to Asia via its world-class Hong Kong hub.",
    description:
      "Cathay Pacific is Hong Kong's flagship airline and a founding member of the oneworld alliance. Connecting North American gateways including New York, Los Angeles, San Francisco, Chicago, and Vancouver to destinations across the Asia-Pacific region, Cathay Pacific is celebrated for sophisticated service, Aria Suite business class cabins, and world-renowned lounges like The Pier and The Wing at HKG.",
    hubs: ["Hong Kong (HKG)"],
    popularRoutes: ["New York (JFK) to Hong Kong (HKG)", "Los Angeles (LAX) to Hong Kong (HKG)", "San Francisco (SFO) to Hong Kong (HKG)"],
    features: ["All-new Aria Suite business class with privacy doors", "Award-winning lounges at Hong Kong Airport", "Oneworld global network connectivity"],
    cabins: ["Economy Class", "Premium Economy", "Aria Business Class", "First Class"],
    baggagePolicy:
      "Economy US transpacific fares include 2 checked bags (23kg each) and 1 carry-on (up to 7kg). Business and First include 2 checked bags up to 32kg each.",
    amenities: ["4K seatback screens with Bluetooth audio pairing", "High-speed satellite Wi-Fi", "Signature Betsy craft beer and dim sum dining", "Bamford organic amenities"],
    startingFareEstimate: 710,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Hong Kong (HKG)", flightNo: "CX 881", departure: "11:55 PM", arrival: "06:45 AM (+2)", duration: "15h 50m", cabin: "Premium Economy & Business" },
      { route: "New York (JFK) to Hong Kong (HKG)", flightNo: "CX 845", departure: "01:30 AM", arrival: "05:15 AM (+1)", duration: "15h 45m", cabin: "Economy & Aria Suites" }
    ],
    airlineFaqs: [
      {
        question: "Can I connect through Hong Kong to Southeast Asia on Cathay Pacific?",
        answer: "Yes, Hong Kong International Airport offers streamlined transit connections to Thailand, Vietnam, the Philippines, Japan, and mainland China."
      },
      {
        question: "What is Cathay Pacific's new Aria Suite?",
        answer: "The Aria Suite is Cathay Pacific's newly unveiled Business Class featuring sliding privacy doors, wireless charging, and 24-inch 4K screens."
      }
    ]
  },
  {
    id: "air-france",
    slug: "air-france",
    aliases: ["airfrance", "af"],
    code: "AF",
    name: "Air France",
    country: "France",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "The elegance of French travel connecting the world via Paris-Charles de Gaulle.",
    description:
      "Air France embodies French art de vivre in the skies, connecting major global destinations seamlessly through Paris-Charles de Gaulle (CDG) and Paris-Orly (ORY). As a founding member of SkyTeam and joint-venture partner of Delta, Air France offers convenient transatlantic flights, Michelin-starred French menus designed by celebrated chefs, Champagne in all travel classes, and the sublime luxury of La Première First Class.",
    hubs: ["Paris Charles de Gaulle (CDG)", "Paris Orly (ORY)"],
    popularRoutes: ["New York (JFK) to Paris (CDG)", "Paris (CDG) to Mexico City (MEX)", "Los Angeles (LAX) to Paris (CDG)"],
    features: ["Champagne served in all cabins including Economy", "Menus designed by Michelin-starred French chefs", "SkyTeam global alliance benefits"],
    cabins: ["Economy", "Premium (Extra Recline)", "Business Class (Lie-Flat)", "La Première (First Class)"],
    baggagePolicy:
      "Standard transatlantic Economy tickets include 1 checked bag up to 23kg and 1 carry-on plus personal item up to 12kg. Light fares include carry-on baggage only.",
    amenities: ["Free messaging Wi-Fi on all connected aircraft", "Curated French wine and cheese selections", "Touchscreen entertainment with 1,500+ hours of media", "Comfortable memory foam pillows and blankets"],
    startingFareEstimate: 495,
    sampleSchedules: [
      { route: "New York (JFK) to Paris (CDG)", flightNo: "AF 7", departure: "07:30 PM", arrival: "08:50 AM (+1)", duration: "7h 20m", cabin: "Premium & Business Class" },
      { route: "Paris (CDG) to Mexico City (MEX)", flightNo: "AF 178", departure: "12:30 PM", arrival: "05:40 PM", duration: "12h 10m", cabin: "Economy & Business Class" }
    ],
    airlineFaqs: [
      {
        question: "Does Air France serve Champagne in Economy class?",
        answer: "Yes, Air France is unique among major international airlines in offering complimentary Champagne and fine French wine to all passengers, including in Economy."
      },
      {
        question: "How can I book Delta codeshare flights operated by Air France?",
        answer: "Because Delta and Air France are transatlantic joint venture partners, you can book Air France flights directly through Travelzeo and earn SkyMiles."
      }
    ]
  },
  {
    id: "british-airways",
    slug: "british-airways",
    aliases: ["ba", "british"],
    code: "BA",
    name: "British Airways",
    country: "United Kingdom",
    type: "Full Service",
    logoAccent: "primary",
    summary: "The UK's flag carrier linking London Heathrow to the world with Club Suite business comfort.",
    description:
      "British Airways is the UK's flag carrier, headquartered at London Heathrow Airport (LHR). As a founding member of oneworld, British Airways operates an extensive global network spanning North America, Europe, Africa, and Asia. Highlights include Club Suite business cabins featuring sliding privacy doors, traditional British afternoon tea service, and seamless transatlantic travel through joint ventures with American Airlines.",
    hubs: ["London Heathrow (LHR)", "London Gatwick (LGW)"],
    popularRoutes: ["New York (JFK) to London (LHR)", "London (LHR) to Mexico City (MEX)", "Los Angeles (LAX) to London (LHR)"],
    features: ["Club Suite with direct aisle access and privacy door", "Traditional British afternoon tea service", "Oneworld alliance partner with American Airlines"],
    cabins: ["World Traveller (Economy)", "World Traveller Plus (Premium)", "Club World (Business)", "First"],
    baggagePolicy:
      "Standard long-haul Economy includes 1 checked bag up to 23kg and a generous carry-on allowance (1 handbag + 1 cabin bag up to 23kg each).",
    amenities: ["High-speed Wi-Fi connectivity", "Panasonic seatback entertainment with box sets and movies", "Complimentary multi-course meals and bar service", "White Company luxury bedding in Club World"],
    startingFareEstimate: 475,
    sampleSchedules: [
      { route: "New York (JFK) to London (LHR)", flightNo: "BA 112", departure: "06:30 PM", arrival: "06:35 AM (+1)", duration: "7h 05m", cabin: "Club Suite & First" },
      { route: "London (LHR) to Mexico City (MEX)", flightNo: "BA 243", departure: "01:25 PM", arrival: "07:35 PM", duration: "12h 10m", cabin: "World Traveller & Club World" }
    ],
    airlineFaqs: [
      {
        question: "What is British Airways' Club Suite?",
        answer: "Club Suite is British Airways' modern business class seat featuring a sliding privacy door, 79-inch fully flat bed, 17-inch 4K screen, and direct aisle access."
      },
      {
        question: "What is British Airways' carry-on baggage allowance?",
        answer: "British Airways offers one of the most generous hand baggage policies: you can bring 1 personal bag plus 1 cabin bag weighing up to 23kg (51 lbs) each."
      }
    ]
  },
  {
    id: "copa-airlines",
    slug: "copa-airlines",
    aliases: ["copa", "cm"],
    code: "CM",
    name: "Copa Airlines",
    country: "Panama",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "The Hub of the Americas airline connecting North, Central, and South America effortlessly via Panama.",
    description:
      "Copa Airlines is Panama's flag carrier and a leading member of Star Alliance. Operating from its strategically located 'Hub of the Americas' at Tocumen International Airport (PTY) in Panama City, Copa offers fast, seamless connections between over 80 destinations across North, Central, and South America and the Caribbean without the hassle of clearing immigration or customs during layovers.",
    hubs: ["Panama City Tocumen (PTY)"],
    popularRoutes: ["Miami (MIA) to Panama City (PTY)", "Orlando (MCO) to Bogota (BOG)", "Los Angeles (LAX) to Panama City (PTY)"],
    features: ["Hub of the Americas seamless baggage transfers", "Dreams Business Class lie-flat seating", "Star Alliance reciprocity with United Airlines"],
    cabins: ["Economy Basic", "Economy Classic", "Dreams Business Class"],
    baggagePolicy:
      "Economy Classic includes 1 carry-on bag (up to 10kg) and 1 checked bag up to 23kg. Dreams Business Class includes 2 checked bags up to 32kg each.",
    amenities: ["Complimentary meals and bar service on all flights", "Copa Showpass wireless personal device entertainment", "Panama stopover program without extra airfare", "Priority airport check-in"],
    startingFareEstimate: 260,
    sampleSchedules: [
      { route: "Miami (MIA) to Panama City (PTY)", flightNo: "CM 227", departure: "09:30 AM", arrival: "12:35 PM", duration: "3h 05m", cabin: "Classic & Dreams Business" },
      { route: "Panama City (PTY) to Bogota (BOG)", flightNo: "CM 451", departure: "02:15 PM", arrival: "03:50 PM", duration: "1h 35m", cabin: "Economy & Business" }
    ],
    airlineFaqs: [
      {
        question: "Do I need to clear customs during a layover in Panama City on Copa?",
        answer: "No, Tocumen Airport is designed for frictionless transit. Passengers do not need to clear customs, re-check baggage, or hold a transit visa for connecting flights."
      },
      {
        question: "Can I do a free stopover in Panama City with Copa Airlines?",
        answer: "Yes, Copa Airlines offers the Panama Stopover program allowing you to spend up to 7 days in Panama without adding any additional airfare."
      }
    ]
  },
  {
    id: "latam-airlines",
    slug: "latam-airlines",
    aliases: ["latam", "la"],
    code: "LA",
    name: "LATAM Airlines",
    country: "Chile",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "South America's largest airline network connecting the continent with North America and Europe.",
    description:
      "LATAM Airlines Group is the largest airline conglomerate in Latin America, operating extensive networks across Brazil, Chile, Colombia, Peru, and Ecuador. With key hubs in São Paulo (GRU), Santiago (SCL), and Lima (LIM), LATAM connects major North American cities directly with South American metropolises and natural wonders like Machu Picchu, Patagonia, and the Galápagos Islands.",
    hubs: ["Santiago (SCL)", "São Paulo (GRU)", "Lima (LIM)", "Bogota (BOG)"],
    popularRoutes: ["Miami (MIA) to Lima (LIM)", "New York (JFK) to São Paulo (GRU)", "Los Angeles (LAX) to Santiago (SCL)"],
    features: ["Extensive domestic network across South America", "Premium Business lie-flat suites", "Strategic alliance with Delta Air Lines"],
    cabins: ["Basic", "Light", "Plus", "Top", "Premium Economy", "Premium Business"],
    baggagePolicy:
      "Plus and Top fares include 1 carry-on bag (up to 10kg) and 1 checked bag up to 23kg. Premium Business includes 2 checked bags up to 32kg each.",
    amenities: ["LATAM Play seatback & personal device streaming", "South American culinary menus and regional wines", "USB and AC power outlets", "Reciprocal Delta SkyMiles perks"],
    startingFareEstimate: 390,
    sampleSchedules: [
      { route: "Miami (MIA) to Lima (LIM)", flightNo: "LA 2465", departure: "03:45 PM", arrival: "09:20 PM", duration: "5h 35m", cabin: "Economy & Premium Business" },
      { route: "New York (JFK) to São Paulo (GRU)", flightNo: "LA 8181", departure: "06:15 PM", arrival: "05:45 AM (+1)", duration: "9h 30m", cabin: "Premium Economy & Business" }
    ],
    airlineFaqs: [
      {
        question: "Can I earn Delta SkyMiles when flying LATAM?",
        answer: "Yes, LATAM and Delta Air Lines share a strategic joint venture, allowing full reciprocal frequent flyer miles earning and elite status recognition."
      },
      {
        question: "What is LATAM Premium Business class?",
        answer: "LATAM Premium Business features fully flat beds, direct aisle access on widebody aircraft, South American chef-designed menus, and premium Argentine and Chilean wines."
      }
    ]
  },
  {
    id: "westjet",
    slug: "westjet",
    aliases: ["west-jet", "ws"],
    code: "WS",
    name: "WestJet",
    country: "Canada",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Friendly Canadian carrier offering non-stop flights to Mexican beaches and sun getaways.",
    description:
      "WestJet is Canada's second-largest carrier, celebrated for its warm and friendly service culture. Operating main hubs in Calgary (YYC), Vancouver (YVR), and Toronto (YYZ), WestJet is a top vacation airline linking Canadian cities with sunny resort destinations across Mexico including Cancún, Puerto Vallarta, Cabo San Lucas, and Mazatlán. Flying Boeing 737 MAX and Boeing 787-9 Dreamliners.",
    hubs: ["Calgary (YYC)", "Toronto Pearson (YYZ)", "Vancouver (YVR)", "Edmonton (YEG)"],
    popularRoutes: ["Calgary (YYC) to Cancún (CUN)", "Vancouver (YVR) to Puerto Vallarta (PVR)", "Toronto (YYZ) to Los Cabos (SJD)"],
    features: ["Boeing 787-9 Dreamliner service on long-haul routes", "Extensive Canada-to-Mexico non-stop winter flights", "WestJet Rewards program"],
    cabins: ["UltraBasic", "Econo", "EconoFlex", "Premium", "Business (Dreamliner)"],
    baggagePolicy:
      "Econo and higher fares include 1 carry-on bag and 1 personal item free. Checked bags are $35-$42 CAD for the first bag on flights to Mexico and the US.",
    amenities: ["WestJet Connect personal device streaming", "In-seat power and USB ports", "Complimentary snacks and non-alcoholic drinks", "Onboard high-speed internet available"],
    startingFareEstimate: 195,
    sampleSchedules: [
      { route: "Calgary (YYC) to Cancún (CUN)", flightNo: "WS 2310", departure: "09:00 AM", arrival: "04:15 PM", duration: "5h 15m", cabin: "Econo & Premium" },
      { route: "Vancouver (YVR) to Puerto Vallarta (PVR)", flightNo: "WS 2144", departure: "08:30 AM", arrival: "03:10 PM", duration: "4h 40m", cabin: "Econo & Premium" }
    ],
    airlineFaqs: [
      {
        question: "Does WestJet fly direct to Mexican beach destinations?",
        answer: "Yes, WestJet operates non-stop seasonal and year-round flights from Calgary, Edmonton, Vancouver, and Toronto to Cancún, Los Cabos, and Puerto Vallarta."
      },
      {
        question: "What is WestJet Premium class?",
        answer: "WestJet Premium offers wider seats with extra legroom, dedicated cabin service, premium complimentary meals and beverages, and priority baggage handling."
      }
    ]
  },
  {
    id: "virgin-atlantic",
    slug: "virgin-atlantic",
    aliases: ["virgin", "vs"],
    code: "VS",
    name: "Virgin Atlantic",
    country: "United Kingdom",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Trendsetting British transatlantic airline known for stylish Clubhouses and Upper Class suites.",
    description:
      "Virgin Atlantic brings rock 'n' roll glamour, stylish flair, and exceptional hospitality to long-haul flying. Headquartered at London Heathrow (LHR) and a proud member of the SkyTeam alliance, Virgin Atlantic operates modern Airbus A350-1000 and Boeing 787 aircraft on high-demand routes connecting the UK with the United States, the Caribbean, and India. Features Upper Class lie-flat suites, The Loft social space, and world-famous Clubhouse lounges.",
    hubs: ["London Heathrow (LHR)", "Manchester (MAN)"],
    popularRoutes: ["New York (JFK) to London (LHR)", "Los Angeles (LAX) to London (LHR)", "Miami (MIA) to London (LHR)"],
    features: ["The Loft & The Booth social lounge spaces onboard", "Iconic Virgin Atlantic Clubhouse at London Heathrow", "SkyTeam global alliance rewards"],
    cabins: ["Economy Light / Classic / Delight", "Premium (widest in class)", "Upper Class (Business)"],
    baggagePolicy:
      "Economy Classic includes 1 checked bag up to 23kg and 1 carry-on up to 10kg. Premium includes 2 checked bags up to 23kg. Upper Class includes 2 checked bags up to 32kg.",
    amenities: ["Vera seatback touchscreen entertainment", "High-speed onboard Wi-Fi", "Upper Class onboard bar & social spaces", "Signature afternoon tea and British dining"],
    startingFareEstimate: 490,
    sampleSchedules: [
      { route: "New York (JFK) to London (LHR)", flightNo: "VS 4", departure: "07:00 PM", arrival: "07:10 AM (+1)", duration: "7h 10m", cabin: "Premium & Upper Class" },
      { route: "Los Angeles (LAX) to London (LHR)", flightNo: "VS 24", departure: "05:35 PM", arrival: "12:00 PM (+1)", duration: "10h 25m", cabin: "Economy Delight & Upper Class" }
    ],
    airlineFaqs: [
      {
        question: "What is unique about Virgin Atlantic's Upper Class?",
        answer: "Upper Class features fully flat beds, direct aisle access, pajamas on night flights, and access to 'The Loft' — an onboard lounge to socialize and dine with friends."
      },
      {
        question: "Can I earn and redeem Delta SkyMiles on Virgin Atlantic?",
        answer: "Yes, Virgin Atlantic and Delta are joint venture partners and SkyTeam members, providing full reciprocal mileage accrual and elite medallion benefits."
      }
    ]
  },
  {
    id: "turkish-airlines",
    slug: "turkish-airlines",
    aliases: ["turkish", "tk"],
    code: "TK",
    name: "Turkish Airlines",
    country: "Turkey",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Flying to more countries than any other airline, famous for Flying Chefs and Istanbul mega-hub.",
    description:
      "Turkish Airlines flies to more countries and international destinations than any other airline in the world. Operating from the colossal Istanbul Airport (IST) at the crossroads of Europe and Asia, Turkish Airlines serves over 340 destinations worldwide. Renowned for its Flying Chefs program, world-class Turkish culinary dishes, luxurious business lounge in Istanbul, and complimentary Touristanbul city tours for transit passengers.",
    hubs: ["Istanbul (IST)"],
    popularRoutes: ["New York (JFK) to Istanbul (IST)", "Istanbul (IST) to Mexico City (MEX)", "Chicago (ORD) to Istanbul (IST)"],
    features: ["Flying Chefs serving gourmet Turkish meals onboard", "Free Touristanbul transit city tours", "Star Alliance network connecting 120+ countries"],
    cabins: ["Economy Class", "Business Class"],
    baggagePolicy:
      "Transatlantic Economy tickets include 2 checked bags (up to 23kg each) and 1 carry-on bag (up to 8kg). Business Class includes 2 checked bags up to 32kg each.",
    amenities: ["Live television and hundreds of movies on personal screens", "Complimentary Wi-Fi for Miles&Smiles members", "Ferragamo luxury amenity kits", "Hot Turkish bread and baklava desserts"],
    startingFareEstimate: 540,
    sampleSchedules: [
      { route: "New York (JFK) to Istanbul (IST)", flightNo: "TK 2", departure: "07:00 PM", arrival: "11:40 AM (+1)", duration: "9h 40m", cabin: "Economy & Business Class" },
      { route: "Istanbul (IST) to Mexico City (MEX)", flightNo: "TK 182", departure: "02:15 AM", arrival: "08:15 AM", duration: "14h 00m", cabin: "Economy & Business Class" }
    ],
    airlineFaqs: [
      {
        question: "What is Touristanbul on Turkish Airlines?",
        answer: "If you have a layover in Istanbul between 6 and 24 hours, Turkish Airlines provides a complimentary guided tour of Istanbul's historic sites and free meals."
      },
      {
        question: "Does Turkish Airlines fly to Mexico City?",
        answer: "Yes, Turkish Airlines operates direct flights connecting Istanbul (IST) with Mexico City (MEX) and Cancún (CUN) on Boeing 787 Dreamliners."
      }
    ]
  },
  {
    id: "aer-lingus",
    slug: "aer-lingus",
    aliases: ["aerlingus", "ei"],
    code: "EI",
    name: "Aer Lingus",
    country: "Ireland",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Ireland's flag carrier offering smooth transatlantic connections with US Preclearance at Dublin.",
    description:
      "Aer Lingus is Ireland's national carrier, celebrated for genuine Irish charm, smart competitive fares, and efficient transatlantic connections through Dublin (DUB). A major highlight is Dublin Airport's US Border Preclearance facility, allowing US-bound passengers to clear American customs and immigration before departure and land in the US as domestic travelers.",
    hubs: ["Dublin (DUB)", "Shannon (SNN)"],
    popularRoutes: ["New York (JFK) to Dublin (DUB)", "Boston (BOS) to Dublin (DUB)", "Chicago (ORD) to Dublin (DUB)"],
    features: ["US Customs Border Preclearance in Dublin", "Warm and friendly Irish hospitality", "Modern Airbus A321LR transatlantic fleet"],
    cabins: ["Economy Smart", "Economy Flex", "Aer Lingus Business Class"],
    baggagePolicy:
      "Smart and Flex transatlantic fares include 1 checked bag up to 23kg and 1 carry-on bag up to 10kg plus a small personal item. Saver fares include hand luggage only.",
    amenities: ["Seatback entertainment screens with movies and Irish programming", "Complimentary hot meals and soft drinks", "Inflight Wi-Fi connectivity", "Fully lie-flat Business Class seats"],
    startingFareEstimate: 420,
    sampleSchedules: [
      { route: "New York (JFK) to Dublin (DUB)", flightNo: "EI 104", departure: "05:30 PM", arrival: "05:00 AM (+1)", duration: "6h 30m", cabin: "Smart Economy & Business" },
      { route: "Boston (BOS) to Dublin (DUB)", flightNo: "EI 132", departure: "06:10 PM", arrival: "05:15 AM (+1)", duration: "6h 05m", cabin: "Smart Economy & Business" }
    ],
    airlineFaqs: [
      {
        question: "How does US Preclearance work at Dublin Airport with Aer Lingus?",
        answer: "You complete US Customs and Border Protection checks in Dublin before boarding. Upon arriving in the US, you collect your bags and exit immediately with no customs queues."
      },
      {
        question: "Can I do a stopover in Ireland on my way to Europe?",
        answer: "Yes, Aer Lingus allows you to add a stopover in Dublin or Shannon to explore Ireland on your way to mainland Europe."
      }
    ]
  },
  {
    id: "qantas",
    slug: "qantas",
    aliases: ["qantas-airways", "qf"],
    code: "QF",
    name: "Qantas Airways",
    country: "Australia",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Australia's iconic Flying Kangaroo carrier offering premium long-haul flights across the Pacific.",
    description:
      "Qantas Airways is Australia's national carrier and one of the oldest and safest airlines in aviation history. Affectionately known as the 'Flying Kangaroo', Qantas connects Australia with North America via non-stop flights from Sydney (SYD), Melbourne (MEL), and Brisbane (BNE) to Los Angeles, San Francisco, Dallas, and New York. Featuring Neil Perry chef dining, spacious Airbus A380 and Boeing 787 cabins, and oneworld alliance benefits.",
    hubs: ["Sydney (SYD)", "Melbourne (MEL)", "Brisbane (BNE)"],
    popularRoutes: ["Los Angeles (LAX) to Sydney (SYD)", "Dallas (DFW) to Melbourne (MEL)", "San Francisco (SFO) to Sydney (SYD)"],
    features: ["Impeccable aviation safety record", "Menus curated by Australian celebrity chef Neil Perry", "Oneworld alliance benefits"],
    cabins: ["Economy", "Premium Economy", "Business Suite", "First Class (A380)"],
    baggagePolicy:
      "Economy on transpacific routes includes 2 checked bags up to 23kg each and 1 carry-on up to 7kg. Business Class includes 2 checked bags up to 32kg each.",
    amenities: ["Seatback high-definition touchscreens", "Australian wine and gourmet dining", "Comfort packs and noise-canceling headsets", "Spacious Dreamliner cabin humidity control"],
    startingFareEstimate: 890,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Sydney (SYD)", flightNo: "QF 12", departure: "10:30 PM", arrival: "06:20 AM (+2)", duration: "14h 50m", cabin: "Premium Economy & A380 First" },
      { route: "Dallas (DFW) to Melbourne (MEL)", flightNo: "QF 22", departure: "08:10 PM", arrival: "05:45 AM (+2)", duration: "17h 35m", cabin: "Business Suite & Economy" }
    ],
    airlineFaqs: [
      {
        question: "Can I earn American Airlines miles when flying Qantas?",
        answer: "Yes, as a oneworld alliance member and partner of American Airlines, Qantas flights earn AAdvantage miles and count toward elite status qualification."
      },
      {
        question: "What is Project Sunrise by Qantas?",
        answer: "Project Sunrise will introduce ultra-long-haul non-stop flights connecting Sydney and Melbourne directly to New York and London on custom Airbus A350-1000s."
      }
    ]
  },
  {
    id: "air-new-zealand",
    slug: "air-new-zealand",
    aliases: ["airnewzealand", "nz"],
    code: "NZ",
    name: "Air New Zealand",
    country: "New Zealand",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Award-winning Kiwi airline renowned for warm hospitality, innovative Skycouch, and safety videos.",
    description:
      "Air New Zealand is celebrated worldwide for its innovative passenger comfort, warm Kiwi hospitality, and creative safety demonstrations. Flying non-stop from North American gateways like Los Angeles, San Francisco, Houston, and New York directly into Auckland (AKL), the airline features the groundbreaking Economy Skycouch (turning three seats into a flat couch), fine New Zealand wines, and Star Alliance rewards.",
    hubs: ["Auckland (AKL)", "Wellington (WLG)", "Christchurch (CHC)"],
    popularRoutes: ["Los Angeles (LAX) to Auckland (AKL)", "San Francisco (SFO) to Auckland (AKL)", "Houston (IAH) to Auckland (AKL)"],
    features: ["Economy Skycouch option turning three seats into a flat bed", "World-famous creative inflight safety videos", "Fine Marlborough and Central Otago wine lists"],
    cabins: ["Economy", "Economy Skycouch", "Premium Economy", "Business Premier"],
    baggagePolicy:
      "Standard transpacific Economy includes 1 checked bag up to 23kg and 1 carry-on up to 7kg plus personal item. Business Premier includes 3 checked bags up to 23kg each.",
    amenities: ["Seat-to-seat chat and touchscreen entertainment", "New Zealand artisan food and wine", "Complimentary gate-to-gate Wi-Fi on select jets", "Lie-flat beds with memory foam mattress toppers"],
    startingFareEstimate: 870,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Auckland (AKL)", flightNo: "NZ 5", departure: "09:50 PM", arrival: "05:45 AM (+2)", duration: "12h 55m", cabin: "Skycouch & Business Premier" },
      { route: "San Francisco (SFO) to Auckland (AKL)", flightNo: "NZ 7", departure: "09:00 PM", arrival: "05:10 AM (+2)", duration: "13h 10m", cabin: "Premium Economy & Business" }
    ],
    airlineFaqs: [
      {
        question: "What is the Economy Skycouch on Air New Zealand?",
        answer: "The Skycouch is a row of three economy seats with footrests that lift up to create a flat, flexible surface to lie down, stretch out, or snuggle with a partner or child."
      },
      {
        question: "Can I earn United MileagePlus miles on Air New Zealand?",
        answer: "Yes, Air New Zealand is a Star Alliance member and joint venture partner with United Airlines, allowing full frequent flyer mile earning."
      }
    ]
  },
  {
    id: "malaysia-airlines",
    slug: "malaysia-airlines",
    aliases: ["malaysian-airlines", "mh"],
    code: "MH",
    name: "Malaysia Airlines",
    country: "Malaysia",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Flagship oneworld carrier delivering genuine Malaysian hospitality and satay dining across Asia.",
    description:
      "Malaysia Airlines is Malaysia's national carrier and a proud member of oneworld. Operating from its base at Kuala Lumpur International Airport (KUL), Malaysia Airlines connects travelers across Asia, Australia, and Europe. Known for its world-famous signature chicken and beef satay with peanut sauce, warm Malaysian hospitality, and modern Airbus A350 and A330 aircraft.",
    hubs: ["Kuala Lumpur (KUL)"],
    popularRoutes: ["London (LHR) to Kuala Lumpur (KUL)", "Kuala Lumpur (KUL) to Tokyo (NRT)", "Kuala Lumpur (KUL) to Sydney (SYD)"],
    features: ["Signature freshly grilled chicken and beef satay", "Warm 'Malaysian Hospitality' service ethos", "Oneworld alliance global connectivity"],
    cabins: ["Economy", "Economy Extra Legroom", "Business Class", "Business Suite"],
    baggagePolicy:
      "Economy Basic includes 20kg checked luggage, while Flex fares include 35kg and 1 carry-on bag up to 7kg. Business Class includes 40kg checked baggage.",
    amenities: ["MHstudio inflight entertainment system", "Free Wi-Fi across all cabins on enabled aircraft", "Halal certified gourmet dining", "Lie-flat Business Class suites"],
    startingFareEstimate: 590,
    sampleSchedules: [
      { route: "London (LHR) to Kuala Lumpur (KUL)", flightNo: "MH 1", departure: "08:45 PM", arrival: "05:30 PM (+1)", duration: "12h 45m", cabin: "Business Suite & Economy" },
      { route: "Kuala Lumpur (KUL) to Tokyo (NRT)", flightNo: "MH 88", departure: "11:35 PM", arrival: "07:10 AM (+1)", duration: "6h 35m", cabin: "Business Class & Economy" }
    ],
    airlineFaqs: [
      {
        question: "Does Malaysia Airlines offer free Wi-Fi?",
        answer: "Yes, Malaysia Airlines offers complimentary unlimited Wi-Fi to all passengers (including Economy) on Wi-Fi enabled aircraft."
      },
      {
        question: "What is Malaysia Airlines' signature dish?",
        answer: "Their signature dish is fresh chicken and beef satay skewers charcoal-grilled and served with authentic spicy peanut sauce and cucumber."
      }
    ]
  },
  {
    id: "japan-airlines",
    slug: "japan-airlines",
    aliases: ["jal", "jl"],
    code: "JL",
    name: "Japan Airlines",
    country: "Japan",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Five-star Japanese hospitality, award-winning Sky Suite seating, and Michelin-rated culinary craft.",
    description:
      "Japan Airlines (JAL) is Japan's premier flag carrier, renowned globally for 'Omotenashi' (heartfelt Japanese hospitality) and pristine operational punctuality. Operating extensive non-stop services from Tokyo Haneda (HND) and Tokyo Narita (NRT) to major US cities, JAL consistently wins awards for the world's best economy seat pitch and features stunning Airbus A350-1000 suites with private doors and Safran sound-integrated headrests.",
    hubs: ["Tokyo Haneda (HND)", "Tokyo Narita (NRT)", "Osaka Kansai (KIX)"],
    popularRoutes: ["New York (JFK) to Tokyo (HND)", "Los Angeles (LAX) to Tokyo (HND)", "Chicago (ORD) to Tokyo (NRT)"],
    features: ["Voted Best Economy Class Airline Seat in the world", "Omotenashi authentic Japanese hospitality", "Airbus A350-1000 flagship luxury suites"],
    cabins: ["Economy Class (JAL Sky Wider)", "Premium Economy", "JAL Sky Suite (Business)", "First Class"],
    baggagePolicy:
      "Economy includes 2 checked bags up to 23kg each and 1 carry-on up to 10kg on US-Japan routes. Business and First include 3 checked bags up to 32kg each.",
    amenities: ["Seatback 4K screens with extensive global movies", "Gourmet Japanese dining and Soba noodles", "Free Wi-Fi access on flagship A350 aircraft", "Shiatsu massage functions in premium cabins"],
    startingFareEstimate: 740,
    sampleSchedules: [
      { route: "New York (JFK) to Tokyo (HND)", flightNo: "JL 5", departure: "01:30 PM", arrival: "05:10 PM (+1)", duration: "14h 40m", cabin: "Sky Suite Business & First" },
      { route: "Los Angeles (LAX) to Tokyo (HND)", flightNo: "JL 15", departure: "01:45 PM", arrival: "05:25 PM (+1)", duration: "11h 40m", cabin: "JAL Sky Wider & Business" }
    ],
    airlineFaqs: [
      {
        question: "Why is JAL Economy Class ranked #1 in the world?",
        answer: "JAL's Sky Wider Economy seats provide up to 34 inches of legroom (nearly 3-4 inches more than competitors) and a 2x4x2 configuration on Boeing 787s instead of the cramped 3x3x3."
      },
      {
        question: "Can I earn American Airlines AAdvantage miles on JAL?",
        answer: "Yes, as a core oneworld alliance member and joint business partner of American Airlines, JAL flights earn AAdvantage miles and elite loyalty points."
      }
    ]
  },
  {
    id: "ana-all-nippon-airways",
    slug: "ana-all-nippon-airways",
    aliases: ["ana", "all-nippon", "nh"],
    code: "NH",
    name: "All Nippon Airways (ANA)",
    country: "Japan",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Japan's largest 5-star airline famous for 'The Room' business class and impeccable Star Alliance service.",
    description:
      "All Nippon Airways (ANA) is Japan's largest airline and has held a continuous Skytrax 5-Star rating for over a decade. Operating out of Tokyo Haneda (HND) and Narita (NRT), ANA connects North America, Europe, and Asia with supreme comfort. World-famous for 'The Room' — one of the widest business class suites in the sky with full sliding doors — and 'The Suite' in First Class, ANA offers exquisite Kaiseki Japanese dining and Star Alliance reciprocity.",
    hubs: ["Tokyo Haneda (HND)", "Tokyo Narita (NRT)"],
    popularRoutes: ["New York (JFK) to Tokyo (HND)", "San Francisco (SFO) to Tokyo (HND)", "Chicago (ORD) to Tokyo (HND)"],
    features: ["'The Room' groundbreaking wide business class suite", "Consecutive 10+ year Skytrax 5-Star Airline", "Authentic Kaiseki multi-course dining by master chefs"],
    cabins: ["Economy Class", "Premium Economy", "The Room (Business Class)", "The Suite (First Class)"],
    baggagePolicy:
      "Transpacific Economy includes 2 checked bags (23kg each) and 1 carry-on (up to 10kg). Business Class includes 2 checked bags up to 32kg each.",
    amenities: ["Seatback high-resolution touchscreens with Japanese & global media", "Authentic Ippudo ramen snacks on demand in premium cabins", "Free Wi-Fi messaging on connected aircraft", "Nishikawa Air luxury bedding in The Room"],
    startingFareEstimate: 730,
    sampleSchedules: [
      { route: "New York (JFK) to Tokyo (HND)", flightNo: "NH 109", departure: "04:55 PM", arrival: "09:10 PM (+1)", duration: "14h 15m", cabin: "The Room Business & The Suite" },
      { route: "San Francisco (SFO) to Tokyo (HND)", flightNo: "NH 107", departure: "12:20 PM", arrival: "03:45 PM (+1)", duration: "11h 25m", cabin: "Economy & The Room" }
    ],
    airlineFaqs: [
      {
        question: "What is 'The Room' on ANA?",
        answer: "'The Room' is ANA's business class suite on Boeing 777-300ERs, offering nearly double the seat width of traditional business class seats, privacy doors, and 24-inch 4K screens."
      },
      {
        question: "Can I earn United MileagePlus miles on ANA?",
        answer: "Yes, ANA is a Star Alliance member and joint venture partner of United Airlines, allowing full mileage earning and premier status benefits."
      }
    ]
  },
  {
    id: "korean-air",
    slug: "korean-air",
    aliases: ["korean-airlines", "korean", "ke"],
    code: "KE",
    name: "Korean Air",
    country: "South Korea",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "South Korea's flagship carrier offering Prestige Suites and bibimbap dining via Seoul Incheon.",
    description:
      "Korean Air is South Korea's flagship airline and a founding member of the SkyTeam alliance. Headquartered at Seoul's futuristic Incheon International Airport (ICN), Korean Air operates an expansive network connecting the Americas, Europe, and Asia. Famous for its award-winning onboard Korean bibimbap meals, spacious Prestige Class suites, and its seamless transatlantic/transpacific joint venture with Delta Air Lines.",
    hubs: ["Seoul Incheon (ICN)", "Seoul Gimpo (GMP)"],
    popularRoutes: ["Los Angeles (LAX) to Seoul (ICN)", "New York (JFK) to Seoul (ICN)", "San Francisco (SFO) to Seoul (ICN)"],
    features: ["Award-winning inflight Korean bibimbap dining", "Prestige Class lie-flat suites with direct aisle access", "SkyTeam founding member with Delta partnership"],
    cabins: ["Economy Class", "Prestige Class (Business)", "First Class Kosmo Suites"],
    baggagePolicy:
      "Transpacific Economy includes 2 checked bags (23kg each) and 1 carry-on bag (up to 10kg). Prestige Class includes 2 checked bags up to 32kg each.",
    amenities: ["Seatback beyond entertainment with Korean dramas and Hollywood films", "High-speed in-flight Wi-Fi", "Atelier Cologne luxury amenity kits", "In-seat power and USB ports in all cabins"],
    startingFareEstimate: 710,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Seoul (ICN)", flightNo: "KE 12", departure: "11:30 PM", arrival: "04:30 AM (+2)", duration: "13h 00m", cabin: "Prestige Class & First" },
      { route: "New York (JFK) to Seoul (ICN)", flightNo: "KE 82", departure: "01:40 PM", arrival: "05:55 PM (+1)", duration: "15h 15m", cabin: "Economy & Prestige Suites" }
    ],
    airlineFaqs: [
      {
        question: "Can I earn Delta SkyMiles on Korean Air flights?",
        answer: "Yes, Delta and Korean Air operate a transpacific joint venture, providing full reciprocal SkyMiles earning, medallion upgrades, and lounge access."
      },
      {
        question: "What is Korean Air's signature onboard meal?",
        answer: "Korean Air's signature meal is traditional Korean Bibimbap, served with fresh vegetables, seasoned beef, gochujang chili paste, and sesame oil."
      }
    ]
  },
  {
    id: "swiss-international-air-lines",
    slug: "swiss-international-air-lines",
    aliases: ["swiss", "swiss-air", "lx"],
    code: "LX",
    name: "Swiss International Air Lines",
    country: "Switzerland",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "The airline of Switzerland offering Alpine hospitality, Swiss chocolate, and Star Alliance luxury.",
    description:
      "Swiss International Air Lines (SWISS) embodies classic Swiss values: precision, quality, and warm hospitality. Operating through Zurich (ZRH) and Geneva (GVA), SWISS connects travelers between North America and key European destinations. Passengers enjoy complimentary Swiss chocolate, regional cheese specialties, SWISS Senses redesigned cabin interiors, and seamless Star Alliance connections.",
    hubs: ["Zurich (ZRH)", "Geneva (GVA)"],
    popularRoutes: ["New York (JFK) to Zurich (ZRH)", "Chicago (ORD) to Zurich (ZRH)", "Miami (MIA) to Zurich (ZRH)"],
    features: ["Complimentary Swiss chocolates for every passenger", "Redesigned SWISS Senses cabin suites", "Zurich Airport easy single-terminal transfers"],
    cabins: ["Economy Class", "SWISS Premium Economy", "SWISS Business", "SWISS First"],
    baggagePolicy:
      "Classic Economy fares include 1 checked bag up to 23kg and 1 carry-on up to 8kg. Light fares permit hand luggage only. Business Class includes 2 checked bags up to 32kg each.",
    amenities: ["Free messaging Wi-Fi for all passengers", "SWISS Taste of Switzerland culinary menus", "Victorinox and Zimmerli luxury travel kits", "Seatback high-definition touchscreen monitors"],
    startingFareEstimate: 510,
    sampleSchedules: [
      { route: "New York (JFK) to Zurich (ZRH)", flightNo: "LX 15", departure: "09:10 PM", arrival: "11:05 AM (+1)", duration: "7h 55m", cabin: "Premium Economy & SWISS First" },
      { route: "Miami (MIA) to Zurich (ZRH)", flightNo: "LX 65", departure: "07:50 PM", arrival: "11:00 AM (+1)", duration: "9h 10m", cabin: "Economy & SWISS Business" }
    ],
    airlineFaqs: [
      {
        question: "Does SWISS really give out Swiss chocolates on flights?",
        answer: "Yes, every passenger on every SWISS flight receives complimentary Swiss milk chocolate bars before landing as a hallmark tradition."
      },
      {
        question: "Can I earn United MileagePlus miles when flying SWISS?",
        answer: "Yes, SWISS is a member of the Star Alliance and Lufthansa Group, allowing full mileage accrual and status recognition with United Airlines."
      }
    ]
  },
  {
    id: "asiana-airlines",
    slug: "asiana-airlines",
    aliases: ["asiana", "oz"],
    code: "OZ",
    name: "Asiana Airlines",
    country: "South Korea",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "South Korea's 5-star Star Alliance carrier famous for Business Smartium lie-flat seats.",
    description:
      "Asiana Airlines is a leading South Korean full-service carrier and member of Star Alliance. Based at Seoul Incheon International Airport (ICN), Asiana links major US gateway cities including Los Angeles, San Francisco, Seattle, and New York with Seoul and key business centers across East Asia. Featuring Business Smartium lie-flat seating, Korean culinary classics like ssambap, and Star Alliance rewards.",
    hubs: ["Seoul Incheon (ICN)", "Seoul Gimpo (GMP)"],
    popularRoutes: ["Los Angeles (LAX) to Seoul (ICN)", "San Francisco (SFO) to Seoul (ICN)", "New York (JFK) to Seoul (ICN)"],
    features: ["Business Smartium full lie-flat suites", "Authentic Korean Ssambap culinary dining", "Star Alliance network benefits"],
    cabins: ["Economy", "Economy Smartium (Extra Legroom)", "Business Smartium"],
    baggagePolicy:
      "Transpacific Economy includes 2 checked bags (23kg each) and 1 carry-on up to 10kg. Business Smartium includes 2 checked bags up to 32kg each.",
    amenities: ["Seatback personal screens with Hollywood and K-content", "Inflight Wi-Fi on Airbus A350 aircraft", "L'Occitane luxury travel amenity kits", "180-degree flat-bed seating in Business Smartium"],
    startingFareEstimate: 695,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Seoul (ICN)", flightNo: "OZ 201", departure: "12:10 PM", arrival: "05:35 PM (+1)", duration: "13h 25m", cabin: "Economy & Business Smartium" },
      { route: "San Francisco (SFO) to Seoul (ICN)", flightNo: "OZ 211", departure: "11:30 PM", arrival: "04:30 AM (+2)", duration: "13h 00m", cabin: "Economy & Business Smartium" }
    ],
    airlineFaqs: [
      {
        question: "Can I earn Star Alliance miles on Asiana Airlines?",
        answer: "Yes, Asiana Airlines is a Star Alliance member, allowing passengers to earn United MileagePlus, Air Canada Aeroplan, and other alliance miles."
      },
      {
        question: "What is Business Smartium on Asiana?",
        answer: "Business Smartium is Asiana's flagship business class featuring full 180-degree lie-flat beds, direct aisle access in a staggered 1-2-1 layout, and privacy partitions."
      }
    ]
  },
  {
    id: "ethiopian-airlines",
    slug: "ethiopian-airlines",
    aliases: ["ethiopian", "et"],
    code: "ET",
    name: "Ethiopian Airlines",
    country: "Ethiopia",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Africa's largest and most awarded airline connecting the world to 130+ destinations via Addis Ababa.",
    description:
      "Ethiopian Airlines is the undisputed flagship carrier of Africa, operating the youngest and most modern fleet on the continent. As a proud Star Alliance member, Ethiopian connects North America (New York, Washington D.C., Chicago, and Atlanta) through its hub at Addis Ababa Bole International Airport (ADD) to over 130 destinations across Africa, the Middle East, and Asia. Famous for its Cloud Nine business class and authentic Ethiopian hospitality.",
    hubs: ["Addis Ababa Bole (ADD)"],
    popularRoutes: ["Washington (IAD) to Addis Ababa (ADD)", "New York (JFK) to Addis Ababa (ADD)", "Chicago (ORD) to Addis Ababa (ADD)"],
    features: ["Africa's largest and most awarded airline", "Modern fleet of Boeing 787s and Airbus A350s", "Star Alliance network spanning 60+ African cities"],
    cabins: ["Economy Class", "Cloud Nine (Business Class)"],
    baggagePolicy:
      "Generous allowance: Economy includes 2 checked bags up to 23kg each and 1 carry-on up to 7kg on international routes. Cloud Nine includes 2 checked bags up to 32kg each.",
    amenities: ["Seatback high-definition personal entertainment", "Authentic Ethiopian Injera cuisine and traditional coffee", "Free transit hotel for qualifying layovers", "Cloud Nine fully flat-bed seating"],
    startingFareEstimate: 650,
    sampleSchedules: [
      { route: "Washington (IAD) to Addis Ababa (ADD)", flightNo: "ET 501", departure: "10:15 AM", arrival: "07:10 AM (+1)", duration: "12h 55m", cabin: "Cloud Nine & Economy" },
      { route: "New York (JFK) to Addis Ababa (ADD)", flightNo: "ET 509", departure: "09:00 PM", arrival: "07:45 PM (+1)", duration: "14h 45m", cabin: "Cloud Nine & Economy" }
    ],
    airlineFaqs: [
      {
        question: "Does Ethiopian Airlines provide free transit hotels in Addis Ababa?",
        answer: "Yes, for international connecting flights with a layover between 8 and 24 hours (when no earlier flight exists), Ethiopian provides a complimentary transit hotel, transfers, and meals."
      },
      {
        question: "Can I earn United MileagePlus miles on Ethiopian Airlines?",
        answer: "Yes, Ethiopian Airlines is a Star Alliance member, allowing you to earn and redeem United MileagePlus miles on all flights."
      }
    ]
  },
  {
    id: "norse-atlantic-airways",
    slug: "norse-atlantic-airways",
    aliases: ["norse", "norse-atlantic", "n0"],
    code: "N0",
    name: "Norse Atlantic Airways",
    country: "Norway",
    type: "Low Cost",
    logoAccent: "secondary",
    summary: "Affordable low-cost transatlantic carrier flying modern Boeing 787 Dreamliners between the US and Europe.",
    description:
      "Norse Atlantic Airways is an innovative European low-cost long-haul carrier pioneering affordable transatlantic flights. Flying exclusively modern, fuel-efficient Boeing 787 Dreamliner aircraft, Norse connects top US markets including New York (JFK), Los Angeles (LAX), Miami (MIA), and Orlando (MCO) with London Gatwick (LGW), Paris (CDG), Rome (FCO), and Oslo (OSL). Features low base fares and spacious Norse Premium recliner seats.",
    hubs: ["London Gatwick (LGW)", "Paris (CDG)", "Oslo (OSL)", "Rome (FCO)"],
    popularRoutes: ["New York (JFK) to London (LGW)", "New York (JFK) to Paris (CDG)", "Los Angeles (LAX) to London (LGW)"],
    features: ["All flights operated on modern Boeing 787 Dreamliners", "Low-cost transatlantic non-stop fares", "Norse Premium class with 43-inch seat pitch"],
    cabins: ["Economy Light", "Economy Classic", "Economy Plus", "Norse Premium"],
    baggagePolicy:
      "Economy Light includes 1 personal item. Economy Classic includes a carry-on and 1 checked bag (23kg). Norse Premium fares include 2 checked bags.",
    amenities: ["Seatback high-definition personal touchscreens", "Dimming Dreamliner windows and quieter cabin pressure", "Buy-on-board dining & bar snacks", "Generous 43-inch recline in Norse Premium"],
    startingFareEstimate: 199,
    sampleSchedules: [
      { route: "New York (JFK) to London (LGW)", flightNo: "N0 1", departure: "06:30 PM", arrival: "06:40 AM (+1)", duration: "7h 10m", cabin: "Economy & Norse Premium" },
      { route: "New York (JFK) to Paris (CDG)", flightNo: "N0 301", departure: "11:55 PM", arrival: "01:25 PM (+1)", duration: "7h 30m", cabin: "Economy & Norse Premium" }
    ],
    airlineFaqs: [
      {
        question: "What is Norse Premium class?",
        answer: "Norse Premium offers 43 inches of seat pitch and 12 inches of recline (more than traditional US domestic first class), along with 2 complimentary meals and priority boarding."
      },
      {
        question: "Does Norse Atlantic use older airplanes?",
        answer: "No, Norse Atlantic operates an ultra-modern fleet exclusively composed of state-of-the-art Boeing 787 Dreamliners."
      }
    ]
  },
  {
    id: "saudia",
    slug: "saudia",
    aliases: ["saudia-airlines", "saudi-airlines", "sv"],
    code: "SV",
    name: "Saudia",
    country: "Saudi Arabia",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Saudi Arabia's national airline delivering warm Arabian hospitality and SkyTeam global routes.",
    description:
      "Saudia (Saudi Arabian Airlines) is the flag carrier of Saudi Arabia and a member of SkyTeam. Operating from major hubs at King Abdulaziz International Airport in Jeddah (JED) and King Khalid International Airport in Riyadh (RUH), Saudia connects North America with the Middle East, Indian subcontinent, and Southeast Asia. Features modern Boeing 777 and 787 fleets, warm Arabic coffee and dates, and comfortable Business Class suites.",
    hubs: ["Jeddah (JED)", "Riyadh (RUH)"],
    popularRoutes: ["New York (JFK) to Jeddah (JED)", "Washington (IAD) to Riyadh (RUH)", "Jeddah (JED) to Dubai (DXB)"],
    features: ["Traditional Arabic coffee and date welcome service", "SkyTeam alliance global connectivity", "Modern Boeing 787 Dreamliner fleet"],
    cabins: ["Guest Class (Economy)", "Business Class", "First Suite"],
    baggagePolicy:
      "Economy includes 2 checked bags up to 23kg each and 1 carry-on up to 7kg. Business and First include 2 checked bags up to 32kg each.",
    amenities: ["Seatback high-definition touchscreen entertainment", "Complimentary multi-course halal dining", "In-flight Wi-Fi connectivity", "Lie-flat Business Class suites"],
    startingFareEstimate: 630,
    sampleSchedules: [
      { route: "New York (JFK) to Jeddah (JED)", flightNo: "SV 20", departure: "06:00 PM", arrival: "12:15 PM (+1)", duration: "11h 15m", cabin: "Guest Class & Business" },
      { route: "Washington (IAD) to Riyadh (RUH)", flightNo: "SV 34", departure: "08:15 PM", arrival: "03:45 PM (+1)", duration: "12h 30m", cabin: "Guest Class & Business" }
    ],
    airlineFaqs: [
      {
        question: "Can I transit through Saudi Arabia without a visa?",
        answer: "Saudi Arabia offers a 96-hour Transit/Stopover Visa that is issued automatically with your Saudia flight ticket, allowing you to explore the country for up to 4 days."
      },
      {
        question: "Can I earn Delta SkyMiles on Saudia flights?",
        answer: "Yes, as a member of the SkyTeam alliance, Saudia flights allow you to earn and redeem Delta SkyMiles."
      }
    ]
  },
  {
    id: "iberia",
    slug: "iberia",
    aliases: ["iberia-airlines", "ib"],
    code: "IB",
    name: "Iberia",
    country: "Spain",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Spain's flagship carrier leading transatlantic connectivity between Europe and Latin America.",
    description:
      "Iberia is Spain's flag carrier, headquartered at Adolfo Suárez Madrid-Barajas Airport (MAD). As a core member of oneworld and part of International Airlines Group (IAG), Iberia is the premier bridge between Europe, Latin America, and North America. Boasting modern Airbus A350 aircraft with spacious cabins, fine Spanish regional cuisine, Rioja wines, and seamless transfers through Terminal 4 in Madrid.",
    hubs: ["Madrid-Barajas (MAD)"],
    popularRoutes: ["New York (JFK) to Madrid (MAD)", "Madrid (MAD) to Mexico City (MEX)", "Miami (MIA) to Madrid (MAD)"],
    features: ["The leading European carrier to Latin America", "Terminal 4 at Madrid Barajas award-winning hub", "Oneworld partnership with American Airlines & BA"],
    cabins: ["Economy", "Premium Economy", "Business Plus (Lie-Flat)"],
    baggagePolicy:
      "Standard transatlantic Economy includes 1 checked bag up to 23kg and 1 carry-on up to 10kg. Business Plus includes 2 checked bags up to 32kg each.",
    amenities: ["Seatback high-resolution touchscreens with 1,000+ titles", "Spanish tapas and curated Iberian wines", "High-speed satellite Wi-Fi", "Fully flat bed suites in Business Plus"],
    startingFareEstimate: 460,
    sampleSchedules: [
      { route: "New York (JFK) to Madrid (MAD)", flightNo: "IB 6250", departure: "05:40 PM", arrival: "06:55 AM (+1)", duration: "7h 15m", cabin: "Premium Economy & Business" },
      { route: "Madrid (MAD) to Mexico City (MEX)", flightNo: "IB 6403", departure: "01:30 PM", arrival: "06:25 PM", duration: "11h 55m", cabin: "Economy & Business Plus" }
    ],
    airlineFaqs: [
      {
        question: "Can I earn American Airlines AAdvantage miles on Iberia?",
        answer: "Yes, Iberia is an integral oneworld partner and joint venture member with American Airlines, allowing full frequent flyer mile accrual and redemption."
      },
      {
        question: "Does Iberia fly non-stop to Mexico City?",
        answer: "Yes, Iberia operates up to three daily non-stop flights connecting Madrid (MAD) and Mexico City (MEX) on Airbus A350 aircraft."
      }
    ]
  },
  {
    id: "thai-airways",
    slug: "thai-airways",
    aliases: ["thai", "thai-air", "tg"],
    code: "TG",
    name: "Thai Airways",
    country: "Thailand",
    type: "Full Service",
    logoAccent: "secondary",
    summary: "Smooth as Silk flagship carrier showcasing rich Thai hospitality and Bangkok connectivity.",
    description:
      "Thai Airways International is Thailand's national carrier and a founding member of Star Alliance. Operating out of Bangkok Suvarnabhumi Airport (BKK), Thai Airways embodies its motto 'Smooth as Silk' with genuine Thai hospitality, beautiful cabin aesthetics, authentic Royal Thai cuisine, and extensive flight routes connecting Europe, Australia, and Asia.",
    hubs: ["Bangkok Suvarnabhumi (BKK)"],
    popularRoutes: ["London (LHR) to Bangkok (BKK)", "Frankfurt (FRA) to Bangkok (BKK)", "Bangkok (BKK) to Tokyo (NRT)"],
    features: ["'Smooth as Silk' renowned Thai hospitality", "Authentic Royal Thai culinary cuisine", "Star Alliance global connectivity"],
    cabins: ["Economy Class", "Royal Silk Class (Business)", "Royal First Class"],
    baggagePolicy:
      "Economy includes 20kg to 30kg checked baggage depending on fare tier plus 1 carry-on up to 7kg. Royal Silk Class includes 40kg checked baggage.",
    amenities: ["Interactive seatback entertainment system", "In-flight Wi-Fi connectivity", "Royal Thai culinary specialties like Pad Thai and Massaman curry", "Full lie-flat Royal Silk suites"],
    startingFareEstimate: 610,
    sampleSchedules: [
      { route: "London (LHR) to Bangkok (BKK)", flightNo: "TG 911", departure: "12:30 PM", arrival: "06:00 AM (+1)", duration: "11h 30m", cabin: "Royal Silk & Economy" },
      { route: "Frankfurt (FRA) to Bangkok (BKK)", flightNo: "TG 921", departure: "02:45 PM", arrival: "06:25 AM (+1)", duration: "10h 40m", cabin: "Royal Silk & Economy" }
    ],
    airlineFaqs: [
      {
        question: "Can I earn Star Alliance miles when flying Thai Airways?",
        answer: "Yes, as a founding Star Alliance member, Thai Airways allows you to earn miles with United MileagePlus, Air Canada Aeroplan, and Singapore KrisFlyer."
      },
      {
        question: "What is Royal Silk Class on Thai Airways?",
        answer: "Royal Silk Class is Thai Airways' business class offering 180-degree lie-flat beds, direct aisle access, premium Champagne, and authentic Thai menus."
      }
    ]
  },
  {
    id: "eva-air",
    slug: "eva-air",
    aliases: ["eva", "eva-airlines", "br"],
    code: "BR",
    name: "EVA Air",
    country: "Taiwan",
    type: "Full Service",
    logoAccent: "primary",
    summary: "Skytrax 5-Star Taiwanese carrier celebrated for Royal Laurel business class and safety excellence.",
    description:
      "EVA Air is Taiwan's premier international carrier, consistently rated a 5-Star Airline by Skytrax and ranking among the world's safest carriers year after year. Operating from Taipei Taoyuan Airport (TPE), EVA Air provides extensive non-stop services to North American gateways like Los Angeles, San Francisco, Seattle, Chicago, New York, and Houston. Celebrated for pioneering Premium Economy and its lavish Royal Laurel Business Class featuring Rimowa/Salvatore Ferragamo amenity kits and Din Tai Fung dining.",
    hubs: ["Taipei Taoyuan (TPE)"],
    popularRoutes: ["Los Angeles (LAX) to Taipei (TPE)", "San Francisco (SFO) to Taipei (TPE)", "New York (JFK) to Taipei (TPE)"],
    features: ["Pioneered the world's first Premium Economy cabin", "Skytrax certified 5-Star airline for 8+ consecutive years", "Din Tai Fung culinary partnerships onboard"],
    cabins: ["Economy Class", "Premium Economy", "Royal Laurel Class (Business)"],
    baggagePolicy:
      "Transpacific Economy includes 2 checked bags (23kg each) and 1 carry-on up to 7kg. Royal Laurel Class includes 2 checked bags up to 32kg each.",
    amenities: ["Seatback 4K screens with Star Gallery entertainment", "High-speed inflight Wi-Fi", "Salvatore Ferragamo and Georg Jensen luxury amenities", "Complimentary Din Tai Fung beef noodle soup on select flights"],
    startingFareEstimate: 710,
    sampleSchedules: [
      { route: "Los Angeles (LAX) to Taipei (TPE)", flightNo: "BR 11", departure: "11:55 PM", arrival: "05:40 AM (+2)", duration: "14h 45m", cabin: "Premium Economy & Royal Laurel" },
      { route: "San Francisco (SFO) to Taipei (TPE)", flightNo: "BR 17", departure: "11:45 PM", arrival: "05:35 AM (+2)", duration: "14h 50m", cabin: "Economy & Royal Laurel" }
    ],
    airlineFaqs: [
      {
        question: "Can I earn United MileagePlus miles when flying EVA Air?",
        answer: "Yes, EVA Air is a Star Alliance member, allowing you to earn and redeem United MileagePlus miles on all flights between the US and Asia."
      },
      {
        question: "What is Royal Laurel Class on EVA Air?",
        answer: "Royal Laurel Class is EVA Air's premium business class featuring direct aisle access in a reverse herringbone configuration, luxury lie-flat beds, Krug/Veuve Clicquot Champagne, and Din Tai Fung gourmet dining."
      }
    ]
  }
];

export function findAirline(slug: string): Airline | undefined {
  const normalized = slug.toLowerCase().trim();
  return airlines.find(
    (airline) =>
      airline.slug === normalized ||
      airline.id === normalized ||
      (airline.aliases && airline.aliases.includes(normalized))
  );
}
