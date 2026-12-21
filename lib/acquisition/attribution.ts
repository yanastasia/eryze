export const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type CampaignKey = (typeof campaignKeys)[number];
export type Attribution = Partial<Record<CampaignKey, string>>;
export type Consent = "necessary" | "measurement";
// Campaign identifiers only: exclude email addresses, URLs, whitespace and arbitrary parameters.
export function sanitizeAttribution(value: unknown): Attribution {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: Attribution = {};
  for (const key of campaignKeys) {
    const entry: unknown = Reflect.get(value, key);
    if (typeof entry === "string" && /^[\p{L}\p{N}_.-]{1,80}$/u.test(entry) && !/^\d{7,}$/.test(entry)) result[key] = entry;
  }
  return result;
}
export function attributionFromSearch(search: string): Attribution {
  return sanitizeAttribution(Object.fromEntries(new URLSearchParams(search)));
}
export function withAttribution(href: string, attribution: Attribution): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const url = new URL(href, "https://eryze.com");
  for (const [key, value] of Object.entries(sanitizeAttribution(attribution))) url.searchParams.set(key, value);
  return `${url.pathname}${url.search}${url.hash}`;
}
