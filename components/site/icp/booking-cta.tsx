"use client";
import { ArrowIcon } from "@/components/site/arrow-icon";
import type { Locale } from "@/content/icp/registry";
import type { PublicContactConfig } from "@/lib/acquisition/config";
import { useAcquisition } from "./acquisition-provider";
export function BookingCTA({ locale, config }: { locale: Locale; config: PublicContactConfig }) {
  const { track } = useAcquisition();
  if (!config.bookingUrl && !config.phone) return null;
  return <div className="icp-contact-options">
    {config.bookingUrl ? <><a className="icp-text-link" href={config.bookingUrl} rel="noopener noreferrer" target="_blank" onClick={() => track("booking_click", { placement: "inquiry", target: "booking" })}><span className="icp-link-label">{locale === "bg" ? "Изберете час в Google Calendar" : "Choose a time in Google Calendar"}</span><ArrowIcon /></a><p>{locale === "bg" ? "Часовата зона и условията се показват при резервацията. Срещата е потвърдена само след потвърждение от Google Calendar." : "Review the timezone and booking details in Google Calendar. A meeting is confirmed only by the provider’s confirmation."}</p></> : null}
    {config.phone ? <a className="icp-text-link" href={`tel:${config.phone}`} onClick={() => track("call_click", { placement: "inquiry", target: "phone" })}>{locale === "bg" ? "Обадете се" : "Call"}: {config.phone}</a> : null}
  </div>;
}
