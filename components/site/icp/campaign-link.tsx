"use client";
import Link from "next/link";
import { withAttribution } from "@/lib/acquisition/attribution";
import { useAcquisition } from "./acquisition-provider";
import type { AcquisitionEvent } from "@/lib/acquisition/events";
export function CampaignLink({ href, children, className, placement = "body", target = "contact" }: {
  href: string; children: React.ReactNode; className?: string; placement?: string; target?: AcquisitionEvent["target"];
}) {
  const { attribution, track } = useAcquisition();
  const onClick = () => track("cta_click", { placement, target });
  if (href.startsWith("#")) {
    return <a className={className} href={href} onClick={onClick}>{children}</a>;
  }
  return <Link className={className} href={withAttribution(href, attribution)} onClick={onClick}>{children}</Link>;
}
