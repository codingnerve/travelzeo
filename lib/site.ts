/**
 * Central site configuration.
 *
 * Business details that have not been provided yet are left as `null` so the UI
 * can hide them rather than display invented information. Fill these in (or move
 * them to environment variables) once the real company details are confirmed.
 */

export const siteConfig = {
  name: "Travelzeo",
  tagline: "Find Your Flight. Start Your Journey.",
  description:
    "Search and compare flight options and send a booking request to the Travelzeo team.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://travelzeo.com",
  locale: "en_US",
  /** Set once confirmed. `null` means the UI omits the detail entirely. */
  contact: {
    supportHours: null as string | null,
  },
} as const;

/**
 * Public contact mailbox. Single source of truth - import it rather than typing
 * the address into a component or legal page.
 */
export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@travelzeo.com";

/** Ready-made mailto: href for the contact mailbox. */
export const contactEmailHref = `mailto:${contactEmail}`;

/**
 * Registered business address. Single source of truth - never retype it into a
 * component or a legal page, import it instead, so a future change is one edit.
 */
export const businessAddress = {
  street: "30 N Gould St Ste R",
  city: "Sheridan",
  region: "WY",
  postalCode: "82801",
  country: "United States",
  /** Stacked form, for footer and contact blocks. */
  lines: ["30 N Gould St Ste R", "Sheridan, WY 82801", "United States"],
  /** Single-line form, for running prose and legal copy. */
  oneLine: "30 N Gould St Ste R, Sheridan, WY 82801, United States",
} as const;

/**
 * Sales line shown in the call banners and CTAs.
 * `href` is what `tel:` dials; `display` is what a visitor reads.
 */
const rawPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+18446542581";

export const salesPhone = {
  href: `tel:${rawPhone.replace(/[^\d+]/g, "")}`,
  display: process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY ?? "+1 (844) 654-2581",
  /** True once a real number has been configured. */
  isConfigured: Boolean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
} as const;

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export const primaryNav: NavLink[] = [
  { label: "Airlines", href: "/airlines" },
  { label: "Vuelos", href: "/vuelos" },
  { label: "Trains", href: "/trains" },
  { label: "Car Rental", href: "/car-rental" },
  { label: "Destinations", href: "/destinations" },
  { label: "Deals", href: "/deals" },
  { label: "Support", href: "/support" },
];

export const utilityNav: NavLink[] = [
  { label: "My Trips", href: "/my-trips" },
  { label: "Sign In", href: "/sign-in" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Travelzeo",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Flights",
    links: [
      { label: "Flight Search", href: "/flights" },
      { label: "Popular Routes", href: "/flights#popular-routes" },
      { label: "Destinations", href: "/destinations" },
      { label: "Airlines", href: "/airlines" },
      { label: "Vuelos", href: "/vuelos" },
      { label: "Trains", href: "/trains" },
      { label: "Car Rental", href: "/car-rental" },
      { label: "Deals", href: "/deals" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Cancellation", href: "/cancellation-policy" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];
