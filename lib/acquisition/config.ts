export type PublicContactConfig = { bookingUrl?: string; phone?: string };
export function getPublicContactConfig(): PublicContactConfig {
  const config: PublicContactConfig = {};
  // An explicit verified flag prevents an unreviewed URL/number from becoming a public CTA.
  if (process.env.BOOKING_VERIFIED === "true" && process.env.BOOKING_URL) {
    try {
      const url = new URL(process.env.BOOKING_URL);
      if (url.protocol === "https:" && ["calendar.google.com", "calendar.app.google"].includes(url.hostname) && !url.username && !url.password) config.bookingUrl = url.toString();
    } catch { /* Invalid optional configuration stays hidden. */ }
  }
  if (process.env.BUSINESS_PHONE_VERIFIED === "true" && /^\+[1-9]\d{7,14}$/.test(process.env.BUSINESS_PHONE ?? "")) config.phone = process.env.BUSINESS_PHONE;
  return config;
}
