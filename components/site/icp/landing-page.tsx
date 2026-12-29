import { searchCopy } from "@/content/icp/search-copy";
import { ClientFeedback } from "@/components/site/client-feedback";
import { clientFeedback } from "@/content/client-feedback";
import { ArrowIcon } from "@/components/site/arrow-icon";
import { sectionCopy } from "@/content/icp/section-copy";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/site/container";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbStructuredData, getPageStructuredData } from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/metadata";
import { icpPath, type IcpProfile, type Locale } from "@/content/icp/registry";
import { CampaignLink } from "./campaign-link";
import { SolutionVisual } from "./solution-visual";
import { LeadForm } from "./lead-form";
import { BookingCTA } from "./booking-cta";
import { getPublicContactConfig } from "@/lib/acquisition/config";
import "./icp.css";
const deliverySteps = {
  en: [
    ["Discover", "Understand the people, systems and business goal."], ["Scope", "Agree the first useful release, responsibilities and estimate."],
    ["Build", "Design, implement and review the agreed work together."], ["Handoff", "Test, document and transfer access. Discuss support if needed."],
  ],
  bg: [
    ["Разбираме", "Уточняваме хората, системите и бизнес целта."], ["Планираме", "Договаряме първия полезен обхват, отговорностите и оценката."],
    ["Разработваме", "Проектираме, реализираме и преглеждаме работата заедно."], ["Предаваме", "Тестваме, документираме и предаваме достъпите. При нужда обсъждаме поддръжка."],
  ],
};
export function LandingPage({ profile, locale, slug = profile.id }: { profile: IcpProfile; locale: Locale; slug?: string }) {
  const c = profile.copy[locale], bg = locale === "bg", path = icpPath(profile.id, locale);
  const headings = sectionCopy[profile.id][locale];
  const search = searchCopy[profile.id][locale];
  const serviceId = absoluteUrl(path + "#service");
  const pageDescription = slug === profile.id ? search.description : c.description;
  const inquiryPath = `${bg ? "/bg" : ""}/${slug}`;
  const websiteCampaign = profile.id === "business-websites" || profile.id === "property-developers";
  const contactConfig = getPublicContactConfig();
  const contact = `${bg ? "/bg" : ""}/contact?icp=${profile.id}&offer=assessment`;
  return <article className="icp-page" lang={locale}>
    <JsonLd data={[
      { ...getPageStructuredData({ title: slug === profile.id ? search.title : c.title, description: pageDescription, path, aboutId: serviceId }), inLanguage: locale },
      getBreadcrumbStructuredData([{ name: bg ? "Начало" : "Home", path: bg ? "/bg" : "/" }, { name: c.label, path }]),
      { "@context": "https://schema.org", "@type": "Service", "@id": serviceId, name: search.title, serviceType: search.title, description: search.description, url: absoluteUrl(path), provider: { "@id": absoluteUrl("/#organization") } },
    ]} />
    {profile.status === "preview" ? <Container><p className="icp-draft">{bg ? "Предварителен преглед · не е одобрено за публикуване" : "Review draft · not approved for publication"}</p></Container> : null}
    <Container>
      <section className="icp-hero" aria-labelledby="icp-title">
        <div className="icp-hero-copy"><h1 id="icp-title">{c.title}</h1><p className="icp-intro">{c.description}</p>
          {c.offerNote ? <p className="icp-offer-note">{c.offerNote}</p> : null}
          <div className="icp-actions"><CampaignLink className="icp-button" href="#inquiry" placement="hero">{c.cta}<ArrowIcon /></CampaignLink>{!websiteCampaign ? <CampaignLink className="icp-text-link" href={contact} placement="hero" target="assessment"><span className="icp-link-label">{profile.id === "automation" ? (bg ? "Опишете задачата за автоматизация" : "Describe the task to automate") : (bg ? "Поискайте оценка на сайта" : "Request a website assessment")}</span><ArrowIcon direction="right" /></CampaignLink> : null}</div>

        </div>
        <SolutionVisual profile={profile} locale={locale} />
      </section>
      {c.pains ? <section className="icp-section icp-pains" aria-labelledby="icp-pains-title"><div><h2 id="icp-pains-title">{headings.pains}</h2></div><ol>{c.pains.map((pain, i) => <li key={pain}><span className="icp-small-label">0{i + 1}</span><p>{pain}</p></li>)}</ol></section> : null}
      <section className="icp-section icp-solution" aria-labelledby="icp-solution-title"><div className="icp-two-column"><h2 id="icp-solution-title">{c.solutionTitle}</h2><div><p className="icp-body-large">{c.solution}</p><CampaignLink href="#inquiry" className="icp-text-link" placement="solution"><span className="icp-link-label">{c.cta}</span><ArrowIcon /></CampaignLink></div></div></section>
      {profile.proof === "pautalia" ? <section className="icp-proof" aria-labelledby="icp-proof-title"><div className="icp-proof-image"><Image src="/work/pautalia-floorplan.jpg" alt={bg ? "План на Pautalia Residence от портфолиото" : "Pautalia Residence floor plan from the portfolio"} width={1200} height={800} sizes="(max-width: 768px) 100vw, 45vw" /></div><div><h2 id="icp-proof-title">{bg ? "Pautalia Residence" : "Pautalia Residence"}</h2><p>{bg ? "За Pautalia разработихме двуезична платформа, в която купувачите разглеждат сградата, избират апартамент и изпращат запитване. Екипът проследява интереса и получените запитвания в административно табло." : "We designed and built Pautalia’s bilingual property platform: building and apartment browsing, interactive floor plans and inquiry forms. An admin dashboard tracks property interest and recorded inquiries."}</p><Link className="icp-text-link" href="/studio/pautalia"><span className="icp-link-label">{bg ? "Разгледайте проекта (EN)" : "Explore the project"}</span><ArrowIcon /></Link></div></section> : <section className="icp-method-note"><span className="icp-small-label">{bg ? "Примерен процес" : "From concept to scope"}</span><p>{bg ? "Примерът показва как може да работи такъв процес. Интеграциите зависят от възможностите на Вашия софтуер и се проверяват преди оферта." : "The workflow shown is illustrative. Specific capabilities and integrations are confirmed after reviewing your systems. The concept is not presented as a delivered client project."}</p></section>}
      {profile.id === "business-websites" ? (
        <section className="icp-section" aria-labelledby="icp-example-title">
          <h2 id="icp-example-title">{bg ? "Пример от практиката" : "From our portfolio"}</h2>
          <p className="icp-body-large mt-4">{bg
            ? "За „Црвените Брегови“ направихме сайт на македонски, където читателите могат да разгледат книгата и да я поръчат с доставка."
            : "For Crvenite Bregovi, we built a Macedonian-language site where readers can learn about the book and order it for delivery."}</p>
          <Link className="icp-text-link" href="/studio/crvenite-bregovi"><span className="icp-link-label">{bg ? "Вижте проекта (EN)" : "View the book website project"}</span><ArrowIcon /></Link>
        </section>
      ) : null}
      {websiteCampaign ? (
        <section className="icp-section" aria-labelledby="icp-feedback-title">
          <h2 id="icp-feedback-title" className="mb-6">{bg ? "Какво казва клиентът" : "Client feedback"}</h2>
          <ClientFeedback {...clientFeedback[profile.id === "property-developers" ? "residential" : "publishing"]} />
        </section>
      ) : null}
      <section className="icp-section" aria-labelledby="icp-modules-title"><div className="icp-section-heading"><h2 id="icp-modules-title">{headings.modules}</h2>{!websiteCampaign ? <p>{bg ? "Преди оферта уточняваме кои функции са Ви нужни, какви данни ще използват и с кои системи трябва да работят." : "These modules illustrate a possible scope. Features and integrations are agreed after discovery."}</p> : null}</div><div className="icp-modules">{c.modules.map((module, i) => <div className="icp-module" key={module.title}><span className="icp-small-label">0{i + 1}{module.optional ? ` / ${bg ? "по избор" : "optional"}` : ""}</span><h3>{module.title}</h3><p>{module.description}</p></div>)}</div></section>
      {!websiteCampaign ? <section className="icp-section" aria-labelledby="icp-process-title"><div className="icp-section-heading"><h2 id="icp-process-title">{bg ? "Как ще разработим и предадем проекта Ви." : "How we develop and hand over your project."}</h2></div><ol className="icp-process">{deliverySteps[locale].map(([title, description], i) => <li key={title}><span className="icp-small-label">0{i + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol></section> : null}
      <section className="icp-section icp-faq" aria-labelledby="icp-faq-title"><div><h2 id="icp-faq-title">{headings.faq}</h2></div><div><details open><summary>{search.answer.question}<span aria-hidden="true">+</span></summary><p>{search.answer.text}</p></details>{c.faq.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section>
      <section id="inquiry" className="icp-section icp-inquiry" aria-labelledby="icp-inquiry-title"><div><h2 id="icp-inquiry-title">{headings.inquiry}</h2><p>{websiteCampaign ? (bg ? "Опишете целта си. Ако имате сайт, изпратете адреса му." : "Share your goal and your site address, if you have one.") : (bg ? "Опишете какво искате да промените и как работите сега. Ще Ви отговорим по имейл, за да уточним изискванията." : "Tell us about your goal and current setup. We’ll discuss a useful next step by email.")}</p>{!websiteCampaign ? <BookingCTA locale={locale} config={contactConfig} /> : null}</div><LeadForm locale={locale} icpId={profile.id} pagePath={inquiryPath} offer={websiteCampaign ? "assessment" : "inquiry"} intakeReady={Boolean(process.env.LEAD_INTAKE_URL && process.env.LEAD_INTAKE_TOKEN) && process.env.LEAD_INTAKE_VERIFIED === "true"} /></section>
    </Container>
  </article>;
}
