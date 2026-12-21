import { SiteDocument, siteMetadata } from "@/components/site/site-document";
export const metadata = siteMetadata;
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
