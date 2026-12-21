"use client";
import { usePathname } from "next/navigation";
import { getProfile, type Locale } from "@/content/icp/registry";
import { CampaignLink } from "./campaign-link";
export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const clean = pathname.replace(/^\/bg(?=\/|$)/, "") || "/";
  if (!["/", "/contact", "/privacy"].includes(clean) && !getProfile(clean.slice(1))) return null;
  return <CampaignLink className="icp-language-link" target="locale" placement="header" href={locale === "bg" ? clean : clean === "/" ? "/bg" : `/bg${clean}`}>{locale === "bg" ? "EN" : "БГ"}</CampaignLink>;
}
