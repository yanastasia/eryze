import type { Attribution } from "./attribution";
import type { IcpId, Locale } from "../../content/icp/registry";
export type AcquisitionEventName = "landing_view" | "cta_click" | "inquiry_started" | "inquiry_submitted" | "callback_requested" | "booking_click" | "call_click";
export type AcquisitionEvent = {
  version: 1; eventId: string; name: AcquisitionEventName; timestamp: string;
  pagePath: string; locale: Locale; icpId?: IcpId; placement?: string;
  target?: "contact" | "assessment" | "booking" | "phone" | "locale";
  leadId?: string; attribution: Attribution;
};
// No vendor script or network request. An owner-approved, consent-aware adapter may subscribe later.
export function emitAcquisitionEvent(event: AcquisitionEvent, consent: boolean) {
  if (!consent || typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<AcquisitionEvent>("eryze:acquisition", { detail: event }));
}
