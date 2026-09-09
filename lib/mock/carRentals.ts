export type CarBrand = {
  id: string;
  slug: string;
  /** Two-letter chip shown on the card. */
  code: string;
  name: string;
  /** Coverage label on the card, e.g. "USA / Global". */
  coverage: string;
  logoAccent: "primary" | "secondary" | "accent";
  /** One-liner for the grid card. */
  summary: string;
  /** Lead paragraph on the brand guide page. */
  intro: string;
  /** What this brand is genuinely known for, versus the others. */
  knownFor: string;
  /** Who it tends to suit. */
  bestFor: string[];
  /** Fleet character - kept descriptive, never a promise of a specific car. */
  fleetNote: string;
  /** Loyalty or counter-experience note, where the brand has a distinctive one. */
  programNote: string;
  pickupLocations: string[];
  faqs: { question: string; answer: string }[];
};

/**
 * Guides to well-known rental companies.
 *
 * IMPORTANT: Travelzeo is not affiliated with, endorsed by, or an agent of these
 * companies, and nothing here should imply otherwise. Brand names are used only
 * to describe whose vehicles a request relates to, and every page carries the
 * trademark notice in `carRentalDisclaimer`. Keep descriptions to widely
 * documented characteristics - never invent rates, inclusions or guarantees.
 */
export const carBrands: CarBrand[] = [
  {
    id: "hertz",
    slug: "hertz",
    code: "HZ",
    name: "Hertz",
    coverage: "USA / Global",
    logoAccent: "secondary",
    summary:
      "A long-established global operator with a broad airport network and a well-known loyalty programme.",
    intro:
      "Hertz is one of the oldest names in vehicle rental and operates across airports and city locations worldwide. It tends to suit travellers who value a predictable counter experience and a fleet that spans everyday saloons through to specialist collections.",
    knownFor:
      "Wide airport coverage and a loyalty programme that regular renters use to skip the queue. The brand also runs speciality vehicle collections, which is unusual at this scale.",
    bestFor: ["Airport pick-ups", "Frequent renters", "Business travel"],
    fleetNote:
      "Ranges from compact everyday cars to larger SUVs, with premium and speciality options at selected locations. What is actually on the lot varies by branch and date.",
    programNote:
      "Regular renters often join the loyalty scheme to go straight to the vehicle rather than queue at a desk. Worth asking about if you rent more than once or twice a year.",
    pickupLocations: ["Cancun Airport", "Mexico City Airport", "Los Angeles", "Dallas Fort Worth", "New York JFK", "Miami"],
    faqs: [
      {
        question: "Does Travelzeo work directly with Hertz?",
        answer:
          "No. We are an independent travel agency and are not affiliated with Hertz. We take your requirements, look at what is available for your dates, and arrange the booking on your behalf.",
      },
      {
        question: "Can I collect at the airport and drop off in the city?",
        answer:
          "Often yes, though one-way rentals usually carry an additional fee and are not offered on every route. Tell us both locations and we will check before you commit.",
      },
      {
        question: "Will I be guaranteed the exact car shown?",
        answer:
          "No rental company guarantees a specific model. You book a vehicle category, and you receive a car from that category or occasionally an upgrade if the category is unavailable.",
      },
    ],
  },
  {
    id: "enterprise",
    slug: "enterprise",
    code: "ET",
    name: "Enterprise",
    coverage: "USA / Global",
    logoAccent: "primary",
    summary:
      "Known for customer service and an unusually large number of neighbourhood branches away from airports.",
    intro:
      "Enterprise built its reputation on off-airport branches and a service-led counter experience. If you are not flying in, or you want to avoid airport surcharges, its neighbourhood network is often the practical choice.",
    knownFor:
      "A far larger footprint of non-airport branches than most competitors, and a service culture that consistently rates well with renters.",
    bestFor: ["Off-airport pick-ups", "Longer local rentals", "Replacement vehicles"],
    fleetNote:
      "A broad, mainstream fleet of cars, SUVs and small vans. Less focused on speciality vehicles, more focused on having a sensible car available where you need it.",
    programNote:
      "Some neighbourhood branches will collect you locally, which can save a taxi if you are not renting from an airport. Ask us and we will check whether your branch offers it.",
    pickupLocations: ["Cancun", "Merida", "Dallas", "Chicago", "Seattle", "Boston"],
    faqs: [
      {
        question: "Is an off-airport branch cheaper than the airport?",
        answer:
          "Frequently, because airport locations carry concession fees that neighbourhood branches do not. Whether the saving beats the cost of getting there depends on your trip, and we will compare both.",
      },
      {
        question: "What are the opening hours?",
        answer:
          "Neighbourhood branches usually keep shorter hours than airport desks and many close on Sundays. We check the hours for your specific branch against your arrival time.",
      },
      {
        question: "Can I add a second driver?",
        answer:
          "Usually yes, subject to a fee and the second driver meeting the same licence and age requirements. Mention it when you send your request so it is priced in from the start.",
      },
    ],
  },
  {
    id: "alamo",
    slug: "alamo",
    code: "AL",
    name: "Alamo",
    coverage: "USA / Global",
    logoAccent: "accent",
    summary:
      "Leisure-focused and built around self-service kiosks, which suits families arriving on holiday.",
    intro:
      "Alamo is oriented towards leisure travellers rather than corporate accounts, and leans on self-service check-in to move people through quickly. It is a common choice for families landing at a holiday airport with luggage and tired children.",
    knownFor:
      "Self-service kiosks that let you bypass the desk queue, and pricing aimed at holiday travellers rather than business accounts.",
    bestFor: ["Family holidays", "Airport arrivals", "Longer leisure trips"],
    fleetNote:
      "Weighted towards larger cars, SUVs and people carriers that suit families and luggage, alongside the usual compact options.",
    programNote:
      "The kiosk process works best if you complete your details before you travel. We will tell you what to prepare so you are not filling in forms at the airport.",
    pickupLocations: ["Cancun Airport", "Los Cabos", "Orlando", "Las Vegas", "Phoenix", "Denver"],
    faqs: [
      {
        question: "Do I still need to visit a desk?",
        answer:
          "Often not, if you have completed check-in in advance and the location supports kiosk collection. Some airports still require a desk visit for documents.",
      },
      {
        question: "Can I fit four adults and luggage?",
        answer:
          "Not reliably in a compact car. Tell us your group size and how many cases you have and we will size the category properly rather than leaving you to guess.",
      },
      {
        question: "Are child seats available?",
        answer:
          "Usually, for an additional daily charge, but availability is not guaranteed at every branch. Request them early and we will confirm before you travel.",
      },
    ],
  },
  {
    id: "avis",
    slug: "avis",
    code: "AV",
    name: "Avis",
    coverage: "USA / Global",
    logoAccent: "secondary",
    summary:
      "Long-standing brand oriented towards business travel, with expedited pick-up for regular renters.",
    intro:
      "Avis has a strong corporate following and an established presence at major airports. Its processes are built around getting a familiar traveller in and out quickly, which also benefits anyone who rents regularly.",
    knownFor:
      "Business-travel focus, expedited collection for loyalty members, and consistent standards across its main airport locations.",
    bestFor: ["Business trips", "Airport pick-ups", "Repeat renters"],
    fleetNote:
      "A well-maintained mainstream fleet with a reasonable spread of premium options at larger branches.",
    programNote:
      "Loyalty members can often go directly to the vehicle. If you rent a few times a year it is usually worth signing up before your trip rather than after.",
    pickupLocations: ["Mexico City", "Cancun", "New York", "Chicago", "Atlanta", "San Francisco"],
    faqs: [
      {
        question: "Do I need a corporate account to rent?",
        answer:
          "No. Corporate rates exist, but anyone can rent. If your employer has a negotiated rate, mention it and we will factor it in.",
      },
      {
        question: "What documents should I bring?",
        answer:
          "A full driving licence held for the required minimum period, a payment card in the main driver's name for the security hold, and your passport if renting abroad.",
      },
      {
        question: "Can I extend the rental mid-trip?",
        answer:
          "Usually, subject to availability and the rate for the extra days. Contact us as early as you can rather than after the return time has passed.",
      },
    ],
  },
  {
    id: "budget",
    slug: "budget",
    code: "BD",
    name: "Budget",
    coverage: "USA / Global",
    logoAccent: "accent",
    summary:
      "Value-oriented brand popular with leisure travellers, with cars, SUVs and moving trucks.",
    intro:
      "Budget positions itself on price rather than premium service, and is a sensible option when the vehicle simply needs to do a job. It also rents moving trucks in some markets, which most competitors do not.",
    knownFor:
      "Competitive headline pricing for leisure renters, plus a moving-truck arm alongside the passenger fleet.",
    bestFor: ["Cost-conscious trips", "Leisure travel", "Moving and hauling"],
    fleetNote:
      "Mainstream cars and SUVs, generally a little older on average than the premium brands, which is part of how the pricing works.",
    programNote:
      "Because the headline rate is the selling point, it is worth checking what is excluded. We set out the extras before you commit so the final figure is not a surprise.",
    pickupLocations: ["Cancun", "Guadalajara", "Houston", "Los Angeles", "Orlando", "Philadelphia"],
    faqs: [
      {
        question: "Why is the advertised rate lower than the final price?",
        answer:
          "Headline rates typically exclude taxes, airport fees, insurance and extras. We quote you the realistic total rather than the teaser figure.",
      },
      {
        question: "Is the cheapest option always the best value?",
        answer:
          "Not always. A slightly higher rate with fuel and insurance included can work out cheaper than a low base rate with everything added at the counter. We will show you both.",
      },
      {
        question: "Can I rent a moving truck?",
        answer:
          "In some markets, yes. Availability varies considerably by country and branch, so ask us and we will check your specific location.",
      },
    ],
  },
  {
    id: "national",
    slug: "national",
    code: "NA",
    name: "National",
    coverage: "USA / Global",
    logoAccent: "primary",
    summary:
      "Aimed at frequent business renters, best known for letting members choose their own car from a designated aisle.",
    intro:
      "National is built around frequent business travellers who want to skip the counter entirely. Its distinguishing feature is letting eligible members walk to a designated area and pick whichever car they like from it.",
    knownFor:
      "Choose-your-own-car collection for members, and a consistently quick airport process.",
    bestFor: ["Frequent business travel", "Airport pick-ups", "Short turnarounds"],
    fleetNote:
      "Focused on mid-size and above, which is what the choose-your-own aisle concept depends on. Less oriented towards the smallest economy categories.",
    programNote:
      "The main benefit only applies to members, so joining before you travel matters more with this brand than most. We will flag it when we set up your booking.",
    pickupLocations: ["Dallas Fort Worth", "Chicago", "New York", "Mexico City", "Cancun", "Toronto"],
    faqs: [
      {
        question: "Do I have to be a member to rent?",
        answer:
          "No, but the choose-your-own-car benefit that makes this brand distinctive applies to members, so it is worth joining first if that is why you picked it.",
      },
      {
        question: "Can I really take any car from the aisle?",
        answer:
          "Within the designated area for your booked category, generally yes. Which cars are sitting there depends entirely on the branch and the time of day.",
      },
      {
        question: "Is it worth it for a one-off holiday?",
        answer:
          "Honestly, often not. For a single leisure trip a leisure-focused brand usually prices better, and we will tell you when that is the case.",
      },
    ],
  },
  {
    id: "dollar",
    slug: "dollar",
    code: "DL",
    name: "Dollar",
    coverage: "USA / Global",
    logoAccent: "accent",
    summary:
      "Value brand with a straightforward process, concentrated around major airport locations.",
    intro:
      "Dollar keeps things simple and prices for travellers who want a reliable vehicle without paying for a premium counter experience. Its network is weighted towards airports rather than neighbourhood branches.",
    knownFor:
      "Affordable airport rentals and a no-frills process that suits travellers who know what they want.",
    bestFor: ["Airport arrivals", "Value seekers", "Straightforward trips"],
    fleetNote:
      "Practical mainstream vehicles across the common categories, with fewer premium or speciality options than the higher-priced brands.",
    programNote:
      "The counter is where value brands tend to offer add-ons. Decide on insurance and fuel options before you arrive and the process is much faster.",
    pickupLocations: ["Cancun Airport", "Las Vegas", "Orlando", "Phoenix", "Miami", "Los Angeles"],
    faqs: [
      {
        question: "Are there queues at the airport counter?",
        answer:
          "At busy arrival times, often yes, and value brands are frequently housed in off-terminal centres. We will tell you where the desk actually is and how you get there.",
      },
      {
        question: "What is a security hold?",
        answer:
          "Rental companies place a temporary hold on your card for the excess and fuel. It is not a charge, but it does reduce your available balance until released after return.",
      },
      {
        question: "Can I pay with a debit card?",
        answer:
          "Policies vary by brand, country and branch, and many require a credit card in the main driver's name. We check this before booking because it catches people out.",
      },
    ],
  },
  {
    id: "thrifty",
    slug: "thrifty",
    code: "TH",
    name: "Thrifty",
    coverage: "USA / Global",
    logoAccent: "secondary",
    summary:
      "Geared to leisure renters, with a wide category spread that works well for holidays and road trips.",
    intro:
      "Thrifty targets holiday travellers and road trippers rather than corporate accounts. It is a reasonable option when you want a decent car for a week or two without paying premium-brand rates.",
    knownFor:
      "Leisure pricing across a wide spread of vehicle categories, particularly on longer rentals.",
    bestFor: ["Road trips", "Week-long holidays", "Leisure travel"],
    fleetNote:
      "Mainstream cars and SUVs, with weekly rates that often work out better per day than short rentals.",
    programNote:
      "If your trip is close to a week, ask us to compare the weekly rate against daily pricing. The crossover point sometimes makes a longer rental cheaper than a shorter one.",
    pickupLocations: ["Cancun", "Los Cabos", "Orlando", "Denver", "San Diego", "Tampa"],
    faqs: [
      {
        question: "Is a weekly rate really cheaper than five days?",
        answer:
          "Sometimes, yes. Rental pricing is not linear, and a seven-day booking can undercut a five-day one. We check both rather than assuming.",
      },
      {
        question: "Is there a mileage limit?",
        answer:
          "Many rentals include unlimited mileage, but not all, and capped-mileage rates catch out road trippers. We confirm the limit before you book if you are covering distance.",
      },
      {
        question: "Can I take the car across a border?",
        answer:
          "Cross-border travel is restricted or prohibited on many rentals and usually needs prior authorisation. Tell us your route in advance and we will check.",
      },
    ],
  },
  {
    id: "sixt",
    slug: "sixt",
    code: "SX",
    name: "Sixt",
    coverage: "USA / Global",
    logoAccent: "primary",
    summary:
      "European-founded brand with a growing US presence and a fleet that skews towards premium marques.",
    intro:
      "Sixt is a European operator that has expanded steadily in North America, and it is known for carrying a higher proportion of premium German vehicles than most competitors at comparable price points.",
    knownFor:
      "A fleet weighted towards premium marques, and branch design that feels closer to a showroom than a rental desk.",
    bestFor: ["Premium vehicles", "City breaks", "Special occasions"],
    fleetNote:
      "Noticeably more premium and sports models than the average operator, alongside standard categories. Availability of the higher categories is very branch-dependent.",
    programNote:
      "If a specific class of vehicle matters for your trip, ask early. Premium categories are the first to go and cannot be guaranteed at short notice.",
    pickupLocations: ["Miami", "Los Angeles", "New York", "Las Vegas", "Cancun", "Mexico City"],
    faqs: [
      {
        question: "Can I request a particular premium model?",
        answer:
          "You can state a preference and we will pass it on, but rentals are booked by category, not model. No operator will guarantee a specific car.",
      },
      {
        question: "Is the excess higher on premium categories?",
        answer:
          "Typically yes, and so is the security hold. We will tell you the figures for your category before you agree to anything.",
      },
      {
        question: "Are younger drivers accepted on premium vehicles?",
        answer:
          "Premium and sports categories usually carry a higher minimum age than standard cars. Give us the driver's age and we will confirm eligibility first.",
      },
    ],
  },
  {
    id: "payless",
    slug: "payless",
    code: "PL",
    name: "Payless",
    coverage: "USA / Global",
    logoAccent: "accent",
    summary:
      "Deep-discount brand for price-sensitive travellers, operating mainly in major tourist markets.",
    intro:
      "Payless competes almost entirely on price and operates in the busier tourist markets. It suits travellers whose priority is the lowest workable rate and who are comfortable with a more basic experience.",
    knownFor:
      "Low headline rates in high-volume holiday destinations.",
    bestFor: ["Tight budgets", "Short rentals", "Tourist destinations"],
    fleetNote:
      "Basic, functional vehicles across the common categories. Expect older cars and higher mileage than the premium brands.",
    programNote:
      "With deep-discount brands the counter conversation matters most. We go through the fuel policy, excess and extras with you beforehand so you can decline confidently.",
    pickupLocations: ["Cancun", "Orlando", "Las Vegas", "Miami", "Los Angeles", "Phoenix"],
    faqs: [
      {
        question: "What is the catch with very low rates?",
        answer:
          "Usually the extras: insurance excess, fuel policy, additional driver fees and airport surcharges. There is no catch if you know the total up front, which is what we give you.",
      },
      {
        question: "Should I take the counter insurance?",
        answer:
          "That depends on what your own policy or card already covers. We will explain what the waiver does and does not do, then leave the decision to you.",
      },
      {
        question: "How long does collection take?",
        answer:
          "Discount operators are often located off-airport with a shuttle, so allow more time than a terminal desk. We will tell you what to expect.",
      },
    ],
  },
  {
    id: "fox",
    slug: "fox",
    code: "FX",
    name: "Fox Rent A Car",
    coverage: "USA",
    logoAccent: "secondary",
    summary:
      "Discount operator focused on major US airports, with aggressive pricing on longer rentals.",
    intro:
      "Fox is a US discount operator concentrated around major airports. It prices keenly, particularly on longer bookings, and works best for travellers who plan ahead and read the terms.",
    knownFor:
      "Competitive pricing at large US airports, especially on rentals of a week or more.",
    bestFor: ["US airport rentals", "Longer bookings", "Budget road trips"],
    fleetNote:
      "A functional fleet across standard categories, with the mix varying considerably between branches.",
    programNote:
      "Pick-up is usually via shuttle from the terminal rather than in the arrivals hall. Factor in the extra twenty to thirty minutes when planning your first day.",
    pickupLocations: ["Los Angeles", "Las Vegas", "San Francisco", "Orlando", "Denver", "Dallas"],
    faqs: [
      {
        question: "Is Fox available outside the US?",
        answer:
          "Its network is concentrated in the United States. For Mexico and other destinations we will suggest operators that actually cover your route.",
      },
      {
        question: "How does the shuttle work?",
        answer:
          "You collect the shuttle from the designated rental pick-up area at the terminal. We will tell you where that is for your airport so you are not hunting for it on arrival.",
      },
      {
        question: "Are one-way rentals available?",
        answer:
          "On some routes, with a drop-off fee. Give us both ends of the journey and we will check whether it is permitted before you plan around it.",
      },
    ],
  },
  {
    id: "ace",
    slug: "ace",
    code: "AC",
    name: "Ace Rent A Car",
    coverage: "USA / Global",
    logoAccent: "primary",
    summary:
      "A network of independently operated locations, which tends to mean a more local, personal service.",
    intro:
      "Ace operates as a network of independently run locations rather than a single corporate chain. That means the experience varies more between branches, but it often comes with more personal service and flexibility.",
    knownFor:
      "Independently operated branches, affordable rates, and a service style closer to a local business than a corporate desk.",
    bestFor: ["Local knowledge", "Affordable rates", "Smaller markets"],
    fleetNote:
      "Varies branch to branch, since locations are independently run. We check what your specific branch actually offers rather than assuming a standard fleet.",
    programNote:
      "Because standards differ between franchised locations, this is a brand where it genuinely helps to have someone check the specific branch first. That is the part we handle.",
    pickupLocations: ["Cancun", "Orlando", "Las Vegas", "Denver", "Seattle", "Houston"],
    faqs: [
      {
        question: "Does the experience vary between locations?",
        answer:
          "More than with a corporate chain, yes, because branches are independently operated. We look at the specific location for your dates rather than the brand in general.",
      },
      {
        question: "Are the terms the same everywhere?",
        answer:
          "Not necessarily. Deposit amounts, accepted payment methods and age policies can differ by branch, so we confirm the terms for yours before booking.",
      },
      {
        question: "Is it a good option outside big cities?",
        answer:
          "Often, yes. Independent networks sometimes cover smaller markets that the major chains do not serve directly.",
      },
    ],
  },
];

export function findCarBrand(slug: string): CarBrand | undefined {
  return carBrands.find((brand) => brand.slug === slug);
}

/** Pick-up points offered by the search widget. */
export const carPickupLocations: string[] = [
  "Cancun Airport (CUN)",
  "Cancun City",
  "Mexico City Airport (MEX)",
  "Los Cabos Airport (SJD)",
  "Guadalajara Airport (GDL)",
  "Merida Airport (MID)",
  "Dallas Fort Worth (DFW)",
  "Los Angeles (LAX)",
  "New York JFK",
  "Miami (MIA)",
  "Orlando (MCO)",
  "Las Vegas (LAS)",
  "Chicago O'Hare (ORD)",
  "Denver (DEN)",
  "Seattle (SEA)",
  "Houston (IAH)",
];

/**
 * Shown on every car rental page. Required: using these brand names without a
 * clear non-affiliation notice risks both trademark complaints and a Google Ads
 * misrepresentation review.
 */
export const carRentalDisclaimer =
  "Travelzeo is an independent travel agency. We are not affiliated with, endorsed by, or an authorised agent of the rental companies named on this page, and all trademarks belong to their respective owners. These guides are provided for information only. Vehicle availability, rates and rental terms are set by the rental company and confirmed with you before any booking is made.";

/**
 * General rental mechanics that are the same whichever brand you choose.
 * Kept in one place deliberately - repeating it as if it were brand-specific
 * would be both inaccurate and thin, duplicated content.
 */
export const rentalEssentials: { title: string; detail: string; icon: "request" | "shield" | "tag" | "users" }[] = [
  {
    title: "What you need to collect a car",
    detail:
      "A full driving licence held for the operator's minimum period, a payment card in the main driver's name for the security hold, and photo ID or a passport when renting abroad. Some countries also ask for an International Driving Permit alongside your home licence.",
    icon: "request",
  },
  {
    title: "How insurance and excess work",
    detail:
      "Rentals include basic cover with an excess - the amount you are liable for if the car is damaged. You can reduce it at the counter, through a separate policy, or sometimes through your own credit card. We explain the options; the choice stays yours.",
    icon: "shield",
  },
  {
    title: "Fuel policies",
    detail:
      "Full-to-full is usually the fairest: you collect a full tank and return it full. Prepaid fuel only pays off if you return the car close to empty. We tell you which policy applies before you book.",
    icon: "tag",
  },
  {
    title: "Driver age and extra drivers",
    detail:
      "Drivers under 25 often face a young-driver surcharge and are restricted from larger or premium categories. Additional drivers must be registered and usually carry a daily fee. Tell us who is driving and we will price it properly.",
    icon: "users",
  },
];
