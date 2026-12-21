import { AcquisitionContactPage } from "@/components/site/icp/contact-page";
import { localizedMetadata } from "@/lib/acquisition/metadata";
export const metadata = localizedMetadata({ title: "Contact", description: "Contact Eryze Studio about a website, digital product or business process automation.", path: "/contact", en: "/contact", bg: "/bg/contact" });
export default function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <AcquisitionContactPage locale="en" searchParams={searchParams} />;
}
