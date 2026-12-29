import type { Metadata } from "next";
import { absoluteUrl, createPageMetadata } from "@/lib/metadata";
import { searchCopy } from "@/content/icp/search-copy";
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
  const search = searchCopy[profile.id][locale];
  const canonical = icpPath(profile.id, locale);
  const variant = slug !== profile.id;
  const metadata = localizedMetadata({
    title: variant ? copy.title.replace(/[.!?]$/, "") : search.title,
    description: variant ? copy.description : search.description,
    path: canonical,
    en: icpPath(profile.id, "en"),
    bg: icpPath(profile.id, "bg"),
    draft: profile.status === "preview",
    imagePath: canonical + "/opengraph-image",
  });

  if (variant) {
    return {
      ...metadata,
      alternates: { canonical },
      robots: { index: false, follow: true },
      openGraph: { ...metadata.openGraph, url: absoluteUrl(locale === "bg" ? `/bg/${slug}` : `/${slug}`), alternateLocale: [] },
    };
  }
  return metadata;
}
