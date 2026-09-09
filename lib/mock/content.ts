/** Editorial content for the homepage. Kept out of page components. */

export type Benefit = {
  title: string;
  description: string;
  icon: "search" | "request" | "options" | "support" | "clarity";
};

export const benefits: Benefit[] = [
  {
    title: "Straightforward flight search",
    description:
      "Search one-way, return and multi-city trips with the passenger and cabin options you actually need.",
    icon: "search",
  },
  {
    title: "Multiple flight options",
    description:
      "Compare timings, stops and duration side by side before you decide which option suits your trip.",
    icon: "options",
  },
  {
    title: "Simple booking requests",
    description:
      "Send your details in a few steps. No online payment is taken on this website.",
    icon: "request",
  },
  {
    title: "Clear booking information",
    description:
      "Fares are shown as estimates until our team confirms availability and the final price with you.",
    icon: "clarity",
  },
  {
    title: "Help from a real team",
    description:
      "A Travelzeo representative reviews every request and gets in touch to confirm the details.",
    icon: "support",
  },
];

export type Step = {
  title: string;
  description: string;
};

export const howItWorks: Step[] = [
  {
    title: "Search flights",
    description:
      "Enter your route, dates, travellers and cabin class to see the options available for your trip.",
  },
  {
    title: "Choose your flight",
    description:
      "Compare timings, stops and estimated fares, then pick the option that works best for you.",
  },
  {
    title: "Submit passenger details",
    description:
      "Share traveller and contact information and send your booking request. No payment is taken online.",
  },
  {
    title: "Travelzeo confirms your booking",
    description:
      "Our team checks availability and the final fare, then contacts you to complete the booking.",
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const homeFaqs: Faq[] = [
  {
    question: "How do I search for a flight?",
    answer:
      "Enter your departure and arrival cities, your travel dates, the number of travellers and your preferred cabin class, then start the search. You can search one-way, return and multi-city trips.",
  },
  {
    question: "How do I submit a booking request?",
    answer:
      "Choose a flight from the results, add passenger and contact details, review the summary and submit the request. You will receive a booking reference for your records.",
  },
  {
    question: "How will my booking be confirmed?",
    answer:
      "Submitting the form creates a booking request, not a confirmed ticket. A Travelzeo representative reviews the request, checks availability and the current fare, and contacts you to confirm the booking.",
  },
  {
    question: "Can I cancel my booking request?",
    answer:
      "You can ask us to cancel a request that has not yet been confirmed by contacting our team with your booking reference. Once a ticket has been issued, the airline's own conditions apply.",
  },
  {
    question: "How does the refund process work?",
    answer:
      "Refunds depend on the fare conditions of the ticket issued by the airline. Our team explains the applicable conditions before anything is confirmed, so you know where you stand.",
  },
  {
    question: "Will Travelzeo contact me after I submit a request?",
    answer:
      "Yes. We use the email address and phone number on the request to get in touch about availability, the final fare and the next steps.",
  },
];

export type Deal = {
  id: string;
  title: string;
  routeLabel: string;
  routeSlug: string;
  description: string;
  indicativeFare: number;
  currency: string;
  travelWindow: string;
  tag: string;
};

/** Illustrative offers only. Replace once real, contracted fares are available. */
export const deals: Deal[] = [
  {
    id: "deal-jfk-cun",
    title: "New York to Cancún",
    routeLabel: "JFK → CUN",
    routeSlug: "new-york-to-cancun",
    description:
      "Non-stop flights connecting New York to Mexico's premier Caribbean resort destination.",
    indicativeFare: 299,
    currency: "USD",
    travelWindow: "Midweek departures",
    tag: "Popular",
  },
  {
    id: "deal-lax-mex",
    title: "Los Angeles to Mexico City",
    routeLabel: "LAX → MEX",
    routeSlug: "los-angeles-to-mexico-city",
    description:
      "Frequent daily flights connecting Southern California to Mexico's vibrant capital.",
    indicativeFare: 240,
    currency: "USD",
    travelWindow: "Return trips",
    tag: "Short haul",
  },
  {
    id: "deal-dfw-cun",
    title: "Dallas to Cancún",
    routeLabel: "DFW → CUN",
    routeSlug: "dallas-to-cancun",
    description:
      "Short direct non-stop flights from Texas to Cancún beach resorts.",
    indicativeFare: 199,
    currency: "USD",
    travelWindow: "Economy return",
    tag: "Short haul",
  },
  {
    id: "deal-ord-mex",
    title: "Chicago to Mexico City",
    routeLabel: "ORD → MEX",
    routeSlug: "chicago-to-mexico-city",
    description:
      "Direct flights with major airlines connecting the Midwest to Mexico City.",
    indicativeFare: 260,
    currency: "USD",
    travelWindow: "Shoulder season",
    tag: "Popular",
  },
  {
    id: "deal-mia-cun",
    title: "Miami to Cancún",
    routeLabel: "MIA → CUN",
    routeSlug: "miami-to-cancun",
    description:
      "Under 2-hour non-stop island hopping flight from Florida to Quintana Roo.",
    indicativeFare: 180,
    currency: "USD",
    travelWindow: "Midweek departures",
    tag: "Short haul",
  },
  {
    id: "deal-lax-sjd",
    title: "Los Angeles to Cabo San Lucas",
    routeLabel: "LAX → SJD",
    routeSlug: "los-angeles-to-cabo-san-lucas",
    description:
      "Direct coastal flight to Baja California Sur luxury resorts and beaches.",
    indicativeFare: 210,
    currency: "USD",
    travelWindow: "Advance bookings",
    tag: "Short haul",
  },
];

export type CategorizedFaqCategory = {
  id: string;
  title: string;
  faqs: Faq[];
};

export const categorizedFaqs: CategorizedFaqCategory[] = [
  {
    id: "booking-process",
    title: "Booking & Requests",
    faqs: [
      {
        question: "How do I submit a booking request on Travelzeo?",
        answer:
          "Search for your preferred route, pick your preferred dates and cabin class, and click 'Request Booking'. Provide passenger and contact details on the checkout form, then submit. A Travelzeo representative will process your request.",
      },
      {
        question: "Is my ticket instantly confirmed after submitting the form?",
        answer:
          "No. Submitting the request registers your trip details with Travelzeo. Our team manually verifies live seat availability and final fare prices before contacting you to finalize payment and ticket issuance.",
      },
      {
        question: "Why does Travelzeo operate on a booking request model?",
        answer:
          "Flight availability and airline pricing fluctuate constantly. Our representative model ensures human verification, avoiding accidental booking errors or hidden price changes before ticket confirmation.",
      },
      {
        question: "Can I make changes to passenger details after submitting?",
        answer:
          "Yes, as long as the ticket has not yet been issued by the airline. Simply contact our support team with your booking reference number as soon as possible.",
      },
    ],
  },
  {
    id: "fares-payment",
    title: "Fares & Payment",
    faqs: [
      {
        question: "Do I pay online when submitting a request?",
        answer:
          "No payment is taken online on this website during the request submission stage. You only pay after our representative confirms ticket availability and final fare details with you directly.",
      },
      {
        question: "Are taxes and fees included in indicative fares?",
        answer:
          "Indicative fares shown on route cards include estimated base fare and standard airport taxes, but final totals (including seat selection or extra baggage) are confirmed during agent consultation.",
      },
      {
        question: "What payment methods are accepted for final confirmation?",
        answer:
          "We support bank transfers, credit/debit cards, and secure payment links issued by our official support team during ticket confirmation.",
      },
    ],
  },
  {
    id: "cancellation-refunds",
    title: "Cancellations & Refunds",
    faqs: [
      {
        question: "Can I cancel a booking request before confirmation?",
        answer:
          "Yes. Unconfirmed booking requests can be cancelled immediately without any fees by contacting customer support.",
      },
      {
        question: "What is the cancellation policy after a ticket is issued?",
        answer:
          "Once a flight ticket has been officially issued, standard airline rules and fare conditions apply. Refundable tickets are subject to airline penalty fees and processing timelines.",
      },
      {
        question: "How long do refunds take to process?",
        answer:
          "Approved airline refunds are typically processed within 7 to 14 business days, depending on the airline and original payment method.",
      },
    ],
  },
  {
    id: "baggage-travel",
    title: "Baggage & Flight Details",
    faqs: [
      {
        question: "How much baggage is included with my flight?",
        answer:
          "Baggage allowance varies by airline, cabin class, and route type. Your Travelzeo representative will outline exact cabin and checked baggage allowances prior to ticket issuance.",
      },
      {
        question: "Can I request special meals or wheelchair assistance?",
        answer:
          "Yes! You can specify special requests (dietary requirements, seat preferences, assistance) during your consultation with our support agent.",
      },
    ],
  },
];

