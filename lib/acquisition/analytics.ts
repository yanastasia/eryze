import { sanitizeAttribution, withAttribution, type Attribution } from "./attribution";
import type { AcquisitionEvent } from "./events";

export function measurementId(value: unknown): string | undefined {
  return typeof value === "string" && /^G-[A-Z0-9]{6,16}$/.test(value) ? value : undefined;
}

export function analyticsPage(path: string, origin: string, referrer: string, attribution: Attribution) {
  // Send public route paths and bounded campaign labels only. Drop the raw search and referrer path.
  const pagePath = /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?)?$/i.test(path) ? path : "/";
  const { utm_term: _keyword, ...campaign } = sanitizeAttribution(attribution);
  let referrerOrigin = "";
  try {
    const url = new URL(referrer);
    if (url.protocol === "https:" || url.protocol === "http:") referrerOrigin = url.origin;
  } catch { /* Absent or invalid referrer. */ }
  return { page_location: origin + withAttribution(pagePath, campaign), page_referrer: referrerOrigin };
}

const names = {
  cta_click: "cta_click",
  inquiry_started: "inquiry_started",
  inquiry_submitted: "generate_lead",
  callback_requested: "generate_lead",
  booking_click: "booking_click",
  call_click: "call_click",
} as const;

export function analyticsAction(event: AcquisitionEvent) {
  if (event.name === "landing_view" || !Object.hasOwn(names, event.name)) return;
  return {
    name: names[event.name],
    fields: {
      language: event.locale === "bg" ? "bg" : "en",
      ...(event.placement && /^[a-z-]{1,20}$/.test(event.placement) ? { placement: event.placement } : {}),
      ...(event.target && /^[a-z-]{1,20}$/.test(event.target) ? { target: event.target } : {}),
      ...(event.name === "inquiry_submitted" || event.name === "callback_requested"
        ? { lead_type: event.name === "callback_requested" ? "callback" : "inquiry" }
        : {}),
    },
  };
}
