import { configuredMeasurementId } from "@/lib/acquisition/analytics-config";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ measurementId: configuredMeasurementId() ?? null }, {
    headers: { "Cache-Control": "no-store" },
  });
}
