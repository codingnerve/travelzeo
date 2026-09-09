export type Airport = {
  code: string;
  name: string;
  city: string;
  country: string;
};

/**
 * A small, hand-checked airport list used to power the search autocomplete.
 * Replace with a supplier-provided reference list when the flight API is wired up.
 */
export const airports: Airport[] = [
  { code: "JFK", name: "John F. Kennedy International", city: "New York", country: "United States" },
  { code: "LAX", name: "Los Angeles International", city: "Los Angeles", country: "United States" },
  { code: "MIA", name: "Miami International", city: "Miami", country: "United States" },
  { code: "ORD", name: "O'Hare International", city: "Chicago", country: "United States" },
  { code: "DFW", name: "Dallas/Fort Worth International", city: "Dallas", country: "United States" },
  { code: "SFO", name: "San Francisco International", city: "San Francisco", country: "United States" },
  { code: "IAH", name: "George Bush Intercontinental", city: "Houston", country: "United States" },
  { code: "CUN", name: "Cancún International", city: "Cancún", country: "Mexico" },
  { code: "MEX", name: "Benito Juárez International", city: "Mexico City", country: "Mexico" },
  { code: "SJD", name: "Los Cabos International", city: "Cabo San Lucas", country: "Mexico" },
  { code: "GDL", name: "Miguel Hidalgo y Costilla International", city: "Guadalajara", country: "Mexico" },
  { code: "PVR", name: "Lic. Gustavo Díaz Ordaz International", city: "Puerto Vallarta", country: "Mexico" },
  { code: "MTY", name: "Monterrey International", city: "Monterrey", country: "Mexico" },
];

export function findAirport(code: string): Airport | undefined {
  return airports.find((airport) => airport.code === code.toUpperCase());
}

/** Case-insensitive match across code, city, airport name and country. */
export function searchAirports(query: string, limit = 6): Airport[] {
  const q = query.trim().toLowerCase();
  if (!q) return airports.slice(0, limit);

  return airports
    .filter((airport) =>
      [airport.code, airport.city, airport.name, airport.country]
        .join(" ")
        .toLowerCase()
        .includes(q),
    )
    .slice(0, limit);
}
