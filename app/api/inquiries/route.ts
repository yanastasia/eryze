import { handleInquiry } from "@/lib/acquisition/handler";
export const dynamic = "force-dynamic";
// Read-only release check. It does not call Google or expose any intake settings.
export function GET() {
  return Response.json({ receiptProtocol: 2 }, { headers: { "Cache-Control": "no-store" } });
}
export async function POST(request: Request) { return handleInquiry(request); }
