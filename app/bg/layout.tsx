import { Noto_Sans } from "next/font/google";
import { SiteDocument, siteMetadata } from "@/components/site/site-document";
import "@/components/site/icp/icp.css";
const bulgarian = Noto_Sans({ subsets: ["cyrillic", "latin"], variable: "--font-bg-family", display: "swap" });
export const metadata = { ...siteMetadata, alternates: { canonical: "/bg" } };
export default function BulgarianLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="bg" fontClassName={bulgarian.variable}>{children}</SiteDocument>;
}
