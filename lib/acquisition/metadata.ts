import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { icpPath, type IcpProfile, type Locale } from "@/content/icp/registry";
export function localizedMetadata({ title, description, path, en, bg, draft = false, imagePath }: {
  title: string; description: string; path: string; en: string; bg: string; draft?: boolean; imagePath?: string;
}): Metadata {
  const base = createPageMetadata({ title, description, path, imagePath });
  return { ...base, alternates: { canonical: path, ...(draft ? {} : { languages: { en, bg, "x-default": en } }) },
    robots: draft ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { ...base.openGraph, locale: path.startsWith("/bg") ? "bg_BG" : "en_US", alternateLocale: draft ? [] : [path.startsWith("/bg") ? "en_US" : "bg_BG"] },
  };
}
export function icpMetadata(profile: IcpProfile, locale: Locale, slug: string = profile.id) {
  const copy = profile.copy[locale];
  const metadata = localizedMetadata({ title: copy.seoTitle, description: copy.description, path: icpPath(profile.id, locale), en: icpPath(profile.id, "en"), bg: icpPath(profile.id, "bg"), draft: profile.status === "preview", imagePath: `${icpPath(profile.id, locale)}/opengraph-image` });
  return slug === profile.id ? metadata : { ...metadata, robots: { index: false, follow: true } };
}
