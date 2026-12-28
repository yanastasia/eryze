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
    const response = await this.request(this.url, { method: "POST", redirect: "manual", signal: AbortSignal.timeout(8000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${this.token}`, "Idempotency-Key": envelope.dedupeKey }, body: JSON.stringify(envelope), cache: "no-store" });
    if (response.status === 429) throw new IntakeError(429, "rate_limited");
    if (response.status === 409) throw new IntakeError(409, "idempotency_conflict");
    // Manual redirects leave unexpected 3xx responses here without forwarding the request.
    if (!response.ok) throw new IntakeError(503, "unavailable");
    return readAcceptance(await response.json(), envelope.dedupeKey);
  }
}

function readAcceptance(ack: unknown, dedupeKey: string): Acceptance {
  if (!ack || typeof ack !== "object" || Reflect.get(ack, "accepted") !== true || Reflect.get(ack, "durable") !== true ||
    typeof Reflect.get(ack, "leadId") !== "string" || !uuidPattern.test(String(Reflect.get(ack, "leadId"))) ||
    Reflect.get(ack, "dedupeKey") !== dedupeKey || typeof Reflect.get(ack, "duplicate") !== "boolean") {
    throw new IntakeError(503, "unverified_acceptance");
  }
  return ack as Acceptance;
}

export class AppsScriptLeadSink implements LeadSink {
  constructor(private url: URL, private token: string, private request: typeof fetch = fetch) {
    if (url.origin !== "https://script.google.com" || !/^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname) ||
      url.username || url.password || url.hash || url.search || !token) throw new IntakeError(503, "unconfigured");
  }

  async accept(envelope: LeadEnvelope): Promise<Acceptance> {
    const body = JSON.stringify({ token: this.token, envelope });
    try {
      return await this.readReceipt(body, envelope.dedupeKey);
    } catch (error) {
      if (error instanceof IntakeError && [400, 403, 409, 429].includes(error.status)) throw error;
      // A lost Google response can follow a committed row. The exact same envelope
      // makes Apps Script return the existing receipt without adding a row or sending again.
      const receipt = await this.readReceipt(body, envelope.dedupeKey);
      return receipt.leadId === envelope.leadId ? { ...receipt, duplicate: false } : receipt;
    }
  }

  private async readReceipt(body: string, dedupeKey: string): Promise<Acceptance> {
    const signal = AbortSignal.timeout(14000);
    const initial = await this.request(this.url, {
      method: "POST", redirect: "manual", signal, cache: "no-store",
      headers: { "Content-Type": "application/json" }, body,
    });
    let response = initial;
    if (initial.status === 302 || initial.status === 303) {
      const redirected = new URL(initial.headers.get("Location") ?? "", this.url);
      if (redirected.origin !== "https://script.googleusercontent.com" || redirected.pathname !== "/macros/echo" ||
        redirected.username || redirected.password || redirected.hash) throw new IntakeError(503, "unverified_acceptance");
      response = await this.request(redirected, { method: "GET", redirect: "manual", signal, cache: "no-store" });
    }
    // Manual redirects leave unexpected 3xx responses here without forwarding the request.
    if (!response.ok) throw new IntakeError(503, "unavailable");
    const ack: unknown = await response.json();
    if (ack && typeof ack === "object") {
      const error = Reflect.get(ack, "error");
      if (error === "unauthorized") throw new IntakeError(403, "receiver_unauthorized");
      if (error === "invalid") throw new IntakeError(400, "receiver_rejected");
      if (error === "rate_limited") throw new IntakeError(429, error);
      if (error === "idempotency_conflict") throw new IntakeError(409, error);
    }
    return readAcceptance(ack, dedupeKey);
  }
}

export function configuredSink(): LeadSink {
  const { LEAD_INTAKE_URL, LEAD_INTAKE_TOKEN, LEAD_INTAKE_VERIFIED } = process.env;
  if (!LEAD_INTAKE_URL || !LEAD_INTAKE_TOKEN || LEAD_INTAKE_VERIFIED !== "true") throw new IntakeError(503, "unconfigured");
  const url = new URL(LEAD_INTAKE_URL);
  return url.origin === "https://script.google.com"
    ? new AppsScriptLeadSink(url, LEAD_INTAKE_TOKEN)
    : new HttpLeadSink(LEAD_INTAKE_URL, LEAD_INTAKE_TOKEN);
}
export async function createEnvelope(inquiry: Inquiry): Promise<LeadEnvelope> {
  const { idempotencyKey, company, name, email, message, website, contactMethod, phone, contactTime, ...context } = inquiry;
  const contact = { company, name, email, message, website, contactMethod, phone, contactTime };
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify({ contact, context })));
  return { version: 1, leadId: crypto.randomUUID(), timestamp: new Date().toISOString(), dedupeKey: idempotencyKey,
    payloadHash: Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join(""),
    type: contactMethod === "callback" ? "callback_requested" : "inquiry_submitted", status: "new", context, contact };
}
