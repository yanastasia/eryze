import { createEnvelope, configuredSink, IntakeError, type LeadSink } from "./intake";
import { validateInquiry } from "./validation";
import { canViewProfile, getProfile } from "../../content/icp/registry";
const requestLimit = 16384;
// A bounded, process-local burst guard complements the durable receiver's atomic quotas.
const recent = new Map<string, { count: number; reset: number }>();
function burstAllowed(key: string) {
  const now = Date.now();
  for (const [id, state] of recent) if (state.reset <= now) recent.delete(id);
  const current = recent.get(key);
  if (current) { current.count += 1; return current.count <= 10; }
  if (recent.size >= 2000) return false;
  recent.set(key, { count: 1, reset: now + 60_000 }); return true;
}
function json(body: unknown, status: number) { return Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...(status === 429 ? { "Retry-After": "60" } : {}) } }); }
export async function handleInquiry(request: Request, sinkFactory: () => LeadSink = configuredSink): Promise<Response> {
  // Same-origin only; no CORS headers. Origin is checked against the request destination, never arbitrary input.
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin || request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "origin" }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json({ error: "content_type" }, 415);
  if (Number(request.headers.get("content-length")) > requestLimit) return json({ error: "too_large" }, 413);
  if (!burstAllowed(request.headers.get("cf-connecting-ip") || "local")) return json({ error: "rate_limited" }, 429);
  let data: unknown;
  try {
    // Read incrementally so a forged/missing Content-Length cannot force an unbounded allocation.
    const reader = request.body?.getReader(); if (!reader) return json({ error: "invalid" }, 400);
    let size = 0; const chunks: Uint8Array[] = [];
    for (;;) { const { value, done } = await reader.read(); if (done) break; size += value.byteLength; if (size > requestLimit) { await reader.cancel(); return json({ error: "too_large" }, 413); } chunks.push(value); }
    const bytes = new Uint8Array(size); let offset = 0; for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch { return json({ error: "invalid" }, 400); }
  const validated = validateInquiry(data);
  if (!validated.ok) return json({ error: "validation", fields: validated.errors }, 422);
  if (validated.value.icpId) {
    const profile = getProfile(validated.value.icpId);
    if (!profile || !canViewProfile(profile)) return json({ error: "invalid" }, 422);
  }
  try {
    const sink = sinkFactory();
    const envelope = await createEnvelope(validated.value);
    const accepted = await sink.accept(envelope);
    return json({ accepted: true, leadId: accepted.leadId, duplicate: accepted.duplicate,
      eventId: `lead:${accepted.leadId}`, type: envelope.type }, accepted.duplicate ? 200 : 201);
  } catch (error) {
    // Never expose provider messages, tokens or inquiry data in responses or logs.
    if (error instanceof IntakeError && (error.code === "receiver_unauthorized" || error.code === "receiver_rejected")) {
      return json({ error: "unavailable" }, 503);
    }
    const status = error instanceof IntakeError ? error.status : 503;
    return json({ error: error instanceof IntakeError ? error.code : "unavailable" }, status);
  }
}
