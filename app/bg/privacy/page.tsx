import { InquiryPrivacyPage } from "@/components/site/icp/privacy-page";
import { localizedMetadata } from "@/lib/acquisition/metadata";
// Intake and booking settings come from the deployed runtime.
export const dynamic = "force-dynamic";
export const metadata = { ...localizedMetadata({ title: "Данни за запитвания", description: "Данни за запитвания и настройки за измерване.", path: "/bg/privacy", en: "/privacy", bg: "/bg/privacy" }), robots: { index: false, follow: true } };
export default function PrivacyPage() { return <InquiryPrivacyPage locale="bg" />; }
