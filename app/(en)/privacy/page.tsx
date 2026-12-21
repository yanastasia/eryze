import { InquiryPrivacyPage } from "@/components/site/icp/privacy-page";
import { localizedMetadata } from "@/lib/acquisition/metadata";
export const metadata = { ...localizedMetadata({ title: "Inquiry privacy", description: "Inquiry data and measurement preferences.", path: "/privacy", en: "/privacy", bg: "/bg/privacy" }), robots: { index: false, follow: true } };
export default function PrivacyPage() { return <InquiryPrivacyPage locale="en" />; }
