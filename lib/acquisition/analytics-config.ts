import { measurementId } from "./analytics";

export function configuredMeasurementId() {
  return process.env.GA4_ENABLED === "true" ? measurementId(process.env.GA4_MEASUREMENT_ID) : undefined;
}
