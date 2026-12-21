import { AcquisitionContactPage } from "@/components/site/icp/contact-page";
import { localizedMetadata } from "@/lib/acquisition/metadata";
export const metadata = localizedMetadata({ title: "Контакт", description: "Свържете се с Eryze Studio за уебсайт, дигитален продукт или автоматизация на бизнес процес.", path: "/bg/contact", en: "/contact", bg: "/bg/contact" });
export default function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <AcquisitionContactPage locale="bg" searchParams={searchParams} />;
}
