import type { Inquiry } from "./validation";
import { uuidPattern } from "./validation";
export type LeadEnvelope = {
  version: 1; leadId: string; timestamp: string; dedupeKey: string; payloadHash: string;
  type: "inquiry_submitted" | "callback_requested"; status: "new";
  context: Pick<Inquiry, "pagePath" | "icpId" | "locale" | "offer" | "consent" | "attribution">;
  contact: Pick<Inquiry, "company" | "name" | "email" | "message" | "website" | "contactMethod" | "phone" | "contactTime">;
};
export type Acceptance = { accepted: true; durable: true; leadId: string; duplicate: boolean; dedupeKey: string };
export class IntakeError extends Error { constructor(public status: number, public code: string) { super(code); } }
export interface LeadSink { accept(envelope: LeadEnvelope): Promise<Acceptance> }
export class HttpLeadSink implements LeadSink {
  constructor(private url: string, private token: string, private request: typeof fetch = fetch) {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.username || parsed.password || parsed.hash || parsed.search || !token || /[\r\n]/.test(token)) throw new IntakeError(503, "unconfigured");
  }
  async accept(envelope: LeadEnvelope): Promise<Acceptance> {
    const response = await this.request(this.url, { method: "POST", redirect: "error", signal: AbortSignal.timeout(8000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${this.token}`, "Idempotency-Key": envelope.dedupeKey }, body: JSON.stringify(envelope), cache: "no-store" });
    if (response.status === 429) throw new IntakeError(429, "rate_limited");
    if (response.status === 409) throw new IntakeError(409, "idempotency_conflict");
    if (!response.ok) throw new IntakeError(503, "unavailable");
    const ack: unknown = await response.json();
    if (!ack || typeof ack !== "object" || Reflect.get(ack, "accepted") !== true || Reflect.get(ack, "durable") !== true ||
      typeof Reflect.get(ack, "leadId") !== "string" || !uuidPattern.test(String(Reflect.get(ack, "leadId"))) ||
      Reflect.get(ack, "dedupeKey") !== envelope.dedupeKey || typeof Reflect.get(ack, "duplicate") !== "boolean") throw new IntakeError(503, "unverified_acceptance");
    return ack as Acceptance;
  }
}
export function configuredSink(): LeadSink {
  if (!process.env.LEAD_INTAKE_URL || !process.env.LEAD_INTAKE_TOKEN || process.env.LEAD_INTAKE_VERIFIED !== "true") throw new IntakeError(503, "unconfigured");
  return new HttpLeadSink(process.env.LEAD_INTAKE_URL, process.env.LEAD_INTAKE_TOKEN);
}
export async function createEnvelope(inquiry: Inquiry): Promise<LeadEnvelope> {
  const { idempotencyKey, company, name, email, message, website, contactMethod, phone, contactTime, ...context } = inquiry;
  const contact = { company, name, email, message, website, contactMethod, phone, contactTime };
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify({ contact, context })));
  return { version: 1, leadId: crypto.randomUUID(), timestamp: new Date().toISOString(), dedupeKey: idempotencyKey,
    payloadHash: Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join(""),
    type: contactMethod === "callback" ? "callback_requested" : "inquiry_submitted", status: "new", context, contact };
}
