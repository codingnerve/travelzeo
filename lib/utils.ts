/** Join conditional class names. Keeps components dependency-free. */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

/** Format a price using USD currency by default. */
export function formatPrice(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency === "INR" ? "USD" : currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
