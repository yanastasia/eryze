import { ArrowUpRight } from "lucide-react";
import { ImageResponse } from "next/og";
import type { IcpProfile, Locale } from "@/content/icp/registry";
export function industryImage(profile: IcpProfile, locale: Locale) {
  const c = profile.copy[locale];
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: locale === "bg" ? 65 : 70, background: "#0b0a15", color: "#f3f1fc", width: 1200, height: 630 }}><div style={{ display: "flex", fontSize: locale === "bg" ? 28 : 30 }}>Eryze Studio · {c.label}</div><div style={{ display: "flex", fontSize: locale === "bg" ? 48 : 60, lineHeight: 1.15 }}>{c.title}</div><div style={{ display: "flex", color: "#c49cff", fontSize: locale === "bg" ? 26 : 28 }}>{c.cta}<ArrowUpRight size={32} strokeWidth={1.5} /></div></div>, { width: 1200, height: 630 });
}
