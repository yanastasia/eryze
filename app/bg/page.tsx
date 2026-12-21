import { PautaliaResults } from "@/components/site/pautalia-results";
import { ArrowIcon } from "@/components/site/arrow-icon";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/site/container";
import { CampaignLink } from "@/components/site/icp/campaign-link";
import { registry, icpPath } from "@/content/icp/registry";
import { localizedMetadata } from "@/lib/acquisition/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { getPageStructuredData } from "@/lib/structured-data";
const description = "Eryze Studio проектира и разработва уебсайтове, дигитални продукти и автоматизации според нуждите на Вашия бизнес.";
export const metadata = localizedMetadata({ title: "Уебсайтове, дигитални продукти и автоматизация", description, path: "/bg", en: "/", bg: "/bg" });
export default function BulgarianOverview() {
  return <article className="icp-page"><JsonLd data={{ ...getPageStructuredData({ title: "Eryze Studio", description, path: "/bg" }), inLanguage: "bg" }} /><Container>
    <section className="icp-overview-hero"><h1>Разработваме сайтове, платформи и автоматизации за бизнеса.</h1><p className="icp-intro">Имате нужда от сайт за нов имотен проект, управление на запитвания или връзка между бизнес системите си? Проектираме и разработваме решението, включително интерфейса, обработката на данни и нужните интеграции.</p><div className="icp-actions"><CampaignLink className="icp-button" href="/bg/contact" placement="overview">Обсъдете Вашия проект <ArrowIcon /></CampaignLink><Link className="icp-text-link" href="/studio"><span className="icp-link-label">Проекти от портфолиото (EN) </span><ArrowIcon direction="right" /></Link></div></section>
    <section className="icp-section"><div className="icp-section-heading"><h2>Сайтове за имотни проекти и агенции. Автоматизация за екипи.</h2><p>Вижте какво можем да разработим за Вашата работа.</p></div><div className="icp-sector-list">{registry.filter(p => p.status === "published").map((profile, i) => <CampaignLink key={profile.id} className="icp-sector-link" href={icpPath(profile.id, "bg")} placement="overview"><span className="icp-small-label">0{i+1}</span><h3>{profile.copy.bg.label}</h3><p>{profile.copy.bg.description}</p><ArrowIcon /></CampaignLink>)}</div></section>
    <section className="icp-proof"><div className="icp-proof-image"><Image src="/work/pautalia-exterior.jpg" alt="Pautalia Residence — проект от портфолиото на Eryze" width={1600} height={1131} sizes="(max-width: 900px) 100vw, 45vw" /></div><div><h2>Pautalia Residence</h2><p>От избор на апартамент до запитване към търговския екип. За Pautalia разработихме двуезична платформа с интерактивни планове и проследяване на интереса към имотите.</p><PautaliaResults locale="bg" /><Link className="icp-text-link" href="/studio/pautalia"><span className="icp-link-label">Разгледайте проекта (EN) </span><ArrowIcon /></Link></div></section>
    <section className="icp-section icp-two-column"><h2>Как ще разработим проекта Ви.</h2><div><p className="icp-body-large">Първо уточняваме задачата, съдържанието и системите, с които решението трябва да работи. Подготвяме предложение за функции и етапи, след което преминаваме към дизайн и разработка. Преди предаването тестваме основните действия и подготвяме документацията.</p><CampaignLink className="icp-button" href="/bg/contact" placement="overview-footer">Разкажете ни за проекта <ArrowIcon /></CampaignLink></div></section>
  </Container></article>;
}
