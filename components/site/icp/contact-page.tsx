import { Container } from "@/components/site/container";
import { JsonLd } from "@/components/seo/json-ld";
import { getPageStructuredData, getBreadcrumbStructuredData } from "@/lib/structured-data";
import { getProfile, canViewProfile, type Locale } from "@/content/icp/registry";
import { LeadForm } from "./lead-form";
import { BookingCTA } from "./booking-cta";
import { getPublicContactConfig } from "@/lib/acquisition/config";
import "./icp.css";
export async function AcquisitionContactPage({ locale, searchParams }: { locale: Locale; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const search = await searchParams, bg = locale === "bg", path = bg ? "/bg/contact" : "/contact";
  const candidate = typeof search.icp === "string" ? getProfile(search.icp) : undefined;
  const profile = candidate && canViewProfile(candidate) ? candidate : undefined;
  const offer = search.offer === "assessment" ? "assessment" : "inquiry";
  const videoReview = offer === "assessment";
  const title = videoReview ? (bg ? "Заявете видео преглед." : "Request a video review.") : bg ? "Разкажете ни за Вашия проект." : "What would you like to build?";
  return <article className="icp-page"><JsonLd data={[
    { ...getPageStructuredData({ title, description: title, path, pageType: "ContactPage" }), inLanguage: locale },
    getBreadcrumbStructuredData([{ name: bg ? "Начало" : "Home", path: bg ? "/bg" : "/" }, { name: bg ? "Контакт" : "Contact", path }]),
  ]} /><Container><section className="icp-section icp-inquiry"><div><h1>{title}</h1><p>{videoReview ? (bg ? "Споделете целта си и адреса на сайта, ако имате такъв. Ще получите кратко видео по имейл до два работни дни." : "Share your goal and website if you have one. We’ll email you a short video within two business days.") : bg ? "Какво искате да разработим и как работите в момента? Опишете задачата накратко и ще Ви отговорим по имейл." : "Tell us about your business and your goal. We’ll discuss a useful next step by email."}</p>{profile ? <p>{profile.copy[locale].label}</p> : null}{!videoReview ? <BookingCTA locale={locale} config={getPublicContactConfig()} /> : null}</div><LeadForm locale={locale} icpId={profile?.id} offer={offer} pagePath={path} intakeReady={process.env.LEAD_INTAKE_VERIFIED === "true" && Boolean(process.env.LEAD_INTAKE_URL && process.env.LEAD_INTAKE_TOKEN)} /></section></Container></article>;
}
