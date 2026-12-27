import { Container } from "@/components/site/container";
import { configuredMeasurementId } from "@/lib/acquisition/analytics-config";
import type { Locale } from "@/content/icp/registry";
import "./icp.css";

const controllerEmail = "anastasia@eryze.com";

const copy = {
  bg: {
    title: "Поверителност и данни за запитвания",
    controller: "Администратор на данните е ERYZE EOOD. За въпроси се свържете с Анастасия Якимовска на",
    inquiries: "Запитвания",
    collection: "Събираме име, фирма, служебен имейл и съобщение. Уебсайтът е по избор. Ако поискате обратно обаждане, обработваме и телефона Ви и предпочитаното време, ако го посочите. Нуждаем се от данни за контакт, за да Ви отговорим. Моля, не изпращайте чувствителни данни.",
    purpose: "Използваме данните, за да отговорим, да прегледаме сайта или проекта Ви и да уговорим разговор при интерес. Прилагаме чл. 6, пар. 1, б. „б“ от GDPR, когато предприемаме стъпки по Ваша заявка преди договор с Вас, и б. „е“, когато отговаряме на представител на фирма въз основа на легитимния ни интерес да обработваме делови запитвания.",
    providers: "Съхранение и получатели",
    handling: "За хостинг използваме Cloudflare. За прием на запитвания, потвърждения по имейл и записване на разговори използваме Google Workspace. Доставчиците могат да обработват данни извън ЕИП при приложимите гаранции по GDPR. За информация за конкретните гаранции пишете на посочения имейл.",
    retention: "Пазим запитвания, по които не е започнал проект, до 90 дни от получаването им. Ако започнем проект, пазим необходимите данни според договора и приложимите законови задължения.",
    measurement: "Измерване по избор",
    tracking: "Формата работи и без измерване. Ако дадете съгласие, запазваме означенията на кампанията за сесията и ги прилагаме към изпратеното запитване. Те се пазят заедно с него. Можете да оттеглите съгласието си за бъдещо измерване от „Настройки за измерване“. Не зареждаме рекламни пиксели и не събираме идентификатори на рекламни кликове.",
    analytics: "Ако разрешите измерване, използваме Google Analytics, за да измерваме посещенията, източниците, натисканията на бутони и получените запитвания. Google обработва технически данни и може да използва аналитични бисквитки. Не изпращаме данни от формата и рекламните функции са изключени. Можете да спрете бъдещото измерване от настройките на сайта.",
    rights: "Вашите права",
    requests: "Можете да поискате достъп, корекция, изтриване или ограничаване на обработването. При приложимите условия можете да възразите, да поискате преносимост или да оттеглите съгласието си. Можете да подадете жалба до компетентен надзорен орган, включително Комисията за защита на личните данни в България.",
    preview: "Проект на политика за преглед. Описаното приемане на онлайн запитвания се активира след потвърждение на настройките и срока за съхранение.",
  },
  en: {
    title: "Privacy and inquiry data",
    controller: "ERYZE EOOD is the data controller. For questions, contact Anastasia Yakimovska at",
    inquiries: "Inquiries",
    collection: "We collect your name, company, work email and message. A website address is optional. If you request a callback, we also process your phone number and any preferred time you give us. We need contact details to reply. Please avoid sending sensitive information.",
    purpose: "We use your information to reply, review your website or project and arrange a call if you are interested. We rely on GDPR Article 6(1)(b) for steps you request before a contract with you, and Article 6(1)(f) for our legitimate interest in responding to business inquiries from company representatives.",
    providers: "Storage and recipients",
    handling: "We use Cloudflare for hosting and Google Workspace for intake, email confirmations and scheduling. Providers may process data outside the EEA subject to applicable GDPR safeguards. Email us for information about the specific safeguards.",
    retention: "We keep inquiries that do not become projects for up to 90 days from receipt. If a project starts, relevant records are kept according to the contract and applicable legal obligations.",
    measurement: "Optional measurement",
    tracking: "The form works without measurement. If you consent, we retain campaign labels for the session and attach them to the inquiry when you submit it. The labels follow the inquiry’s retention period. Use Measurement preferences to withdraw consent for future measurement. We do not load advertising pixels or collect ad click identifiers.",
    analytics: "If you allow measurement, we use Google Analytics to count visits, sources, button clicks and accepted inquiries. Google processes technical data and may use analytics cookies. We do not send form details, and advertising features are disabled. You can stop future measurement in the site preferences.",
    rights: "Your rights",
    requests: "You can request access, correction, erasure or restriction. Where applicable, you can object, ask for portability or withdraw consent. You can lodge a complaint with the relevant supervisory authority, including Bulgaria’s Commission for Personal Data Protection.",
    preview: "Draft notice for review. Online intake will be enabled after the service configuration and retention period are confirmed.",
  },
};

export function InquiryPrivacyPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const verified = process.env.LEAD_INTAKE_VERIFIED === "true";
  return <Container className="icp-page icp-privacy">
    <h1>{t.title}</h1>
    {verified ? null : <p>{t.preview}</p>}
    <p>{t.controller} <a href={`mailto:${controllerEmail}`}>{controllerEmail}</a>.</p>
    <h2>{t.inquiries}</h2>
    <p>{t.collection}</p>
    <p>{t.purpose}</p>
    <h2>{t.providers}</h2>
    <p>{t.handling}</p>
    <p>{t.retention}</p>
    <h2>{t.measurement}</h2>
    <p>{t.tracking}</p>
    {configuredMeasurementId() ? <p>{t.analytics}</p> : null}
    <h2>{t.rights}</h2>
    <p>{t.requests}</p>
  </Container>;
}
