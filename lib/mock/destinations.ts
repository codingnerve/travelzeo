import type { ImageRef } from "@/lib/images";

export type Destination = {
  slug: string;
  city: string;
  country: string;
  airportCode: string;
  summary: string;
  highlights: string[];
  image: ImageRef;
  rating: string;
  duration: string;
  checklistPoints: string[];
};

export const destinations: Destination[] = [
  {
    slug: "cancun",
    city: "Cancún",
    country: "Mexico",
    airportCode: "CUN",
    summary: "Caribbean beaches, turquoise waters, and luxury resort getaways.",
    highlights: ["Beaches", "Resorts", "Family travel"],
    image: { src: "/images/destinations/cancun.jpg", alt: "Cancún beach coastline", accent: "secondary" },
    rating: "4.8",
    duration: "4 Days | 3 Nights",
    checklistPoints: [
      "White sand Caribbean beaches",
      "Mayan ruins & cenote tours",
      "Luxury beachfront all-inclusive resorts",
      "Snorkeling & water sports"
    ]
  },
  {
    slug: "mexico-city",
    city: "Mexico City",
    country: "Mexico",
    airportCode: "MEX",
    summary: "A vibrant metropolis with world-class museums, dining, and colonial architecture.",
    highlights: ["Culture", "Food", "City breaks"],
    image: { src: "/images/destinations/mexico-city.jpg", alt: "Mexico City Zócalo plaza", accent: "primary" },
    rating: "4.7",
    duration: "4 Days | 3 Nights",
    checklistPoints: [
      "World-class museums in Chapultepec",
      "Colonial Zócalo & historic center",
      "Culinary dining in Roma & Condesa",
      "Xochimilco colorful boat tours"
    ]
  },
  {
    slug: "cabo-san-lucas",
    city: "Cabo San Lucas",
    country: "Mexico",
    airportCode: "SJD",
    summary: "Dramatic Pacific coastal scenery, desert beaches, and outdoor adventures.",
    highlights: ["Beaches", "Resorts", "Water sports"],
    image: { src: "/images/destinations/cabo-san-lucas.jpg", alt: "Cabo San Lucas Arch", accent: "accent" },
    rating: "4.8",
    duration: "3 Days | 2 Nights",
    checklistPoints: [
      "El Arco rock arch boat excursions",
      "Pacific ocean whale watching",
      "Baja desert ATV adventures",
      "Beachfront dining & nightlife"
    ]
  },
  {
    slug: "miami",
    city: "Miami",
    country: "United States",
    airportCode: "MIA",
    summary: "Art Deco nightlife, tropical South Beach sands, and Latin dining.",
    highlights: ["Beaches", "Nightlife", "Food"],
    image: { src: "/images/destinations/miami.jpg", alt: "Miami South Beach", accent: "primary" },
    rating: "4.7",
    duration: "3 Days | 2 Nights",
    checklistPoints: [
      "South Beach Art Deco architecture",
      "Wynwood Walls street art & galleries",
      "Bayside Cuban dining & nightlife",
      "Key Biscayne coastal beaches"
    ]
  },
  {
    slug: "guadalajara",
    city: "Guadalajara",
    country: "Mexico",
    airportCode: "GDL",
    summary: "The cultural heart of Mexico, known for Mariachi, tequila, and historic architecture.",
    highlights: ["Culture", "History", "Food"],
    image: { src: "/images/destinations/guadalajara.jpg", alt: "Guadalajara cathedral", accent: "primary" },
    rating: "4.7",
    duration: "3 Days | 2 Nights",
    checklistPoints: [
      "Historic cathedral & Hospicio Cabañas",
      "Tequila valley distillery tours",
      "Mariachi music in Plaza Mariachis",
      "Traditional Jalisco cuisine"
    ]
  },
  {
    slug: "puerto-vallarta",
    city: "Puerto Vallarta",
    country: "Mexico",
    airportCode: "PVR",
    summary: "Cobblestone streets, Pacific ocean sunsets, and lush mountain backdrops.",
    highlights: ["Beaches", "Culture", "Resorts"],
    image: { src: "/images/destinations/puerto-vallarta.jpg", alt: "Puerto Vallarta boardwalk", accent: "secondary" },
    rating: "4.8",
    duration: "4 Days | 3 Nights",
    checklistPoints: [
      "Scenic Malecón beachfront boardwalk",
      "Marietas Islands hidden beach tours",
      "Zona Romántica dining & galleries",
      "Lush Sierra Madre jungle adventures"
    ]
  },
  {
    slug: "new-york",
    city: "New York",
    country: "United States",
    airportCode: "JFK",
    summary: "Iconic global city with round-the-clock theatre, dining, and culture.",
    highlights: ["City breaks", "Shopping", "Theatre"],
    image: { src: "/images/destinations/new-york.jpg", alt: "New York skyline", accent: "secondary" },
    rating: "4.9",
    duration: "4 Days | 3 Nights",
    checklistPoints: [
      "Broadway shows & Central Park",
      "Empire State & SUMMIT Vanderbilt",
      "Fifth Avenue shopping",
      "World-class dining in Manhattan"
    ]
  },
  {
    slug: "los-angeles",
    city: "Los Angeles",
    country: "United States",
    airportCode: "LAX",
    summary: "Sunny West Coast beaches, entertainment, and vibrant urban culture.",
    highlights: ["City breaks", "Beaches", "Entertainment"],
    image: { src: "/images/destinations/los-angeles.jpg", alt: "Los Angeles coastline", accent: "accent" },
    rating: "4.6",
    duration: "3 Days | 2 Nights",
    checklistPoints: [
      "Santa Monica Pier & Venice Beach",
      "Hollywood Walk of Fame",
      "Griffith Observatory skyline view",
      "Beverly Hills shopping"
    ]
  }
];

export function findDestination(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}
