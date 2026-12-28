import type { IcpCopy, IcpId, Locale } from "./registry";

type HeroCopy = Pick<IcpCopy, "title" | "description">;
type CampaignVariant = { profile: IcpId; hero: Record<Locale, HeroCopy> };

export const campaignVariants = {
  "business-websites-quote": {
    profile: "business-websites",
    hero: {
      bg: { title: "Получавайте запитвания с нужните подробности.", description: "Нов сайт, който показва услугите Ви и задава важните въпроси още при първия контакт." },
      en: { title: "Get inquiries with the details you need.", description: "A new site that shows your services and asks the right questions at first contact." },
    },
  },
  "business-websites-plan": {
    profile: "business-websites",
    hero: {
      bg: { title: "Вижте какво Ви е нужно, преди да поръчате сайт.", description: "Вижте кои страници и функции биха били полезни за Вашия бизнес." },
      en: { title: "Know what you need before you commission a website.", description: "Find out which pages and features would serve your business." },
    },
  },
  "property-developers-availability": {
    profile: "property-developers",
    hero: {
      bg: { title: "Покажете кои жилища са свободни.", description: "Един сайт за наличностите на проекта. Вие решавате дали да показвате цени." },
      en: { title: "Show buyers which homes are available.", description: "One site for your development’s availability. You decide whether to show prices." },
    },
  },
  "property-developers-team": {
    profile: "property-developers",
    hero: {
      bg: { title: "Всички запитвания за проекта на едно място.", description: "Екипът Ви вижда кой купувач за кой имот е писал." },
      en: { title: "See all inquiries for the development in one place.", description: "Your team can see which home each buyer asked about." },
    },
  },
} satisfies Record<string, CampaignVariant>;

export type CampaignVariantId = keyof typeof campaignVariants;

export function getCampaignVariant(slug: string): CampaignVariant | undefined {
  return Object.hasOwn(campaignVariants, slug) ? campaignVariants[slug as CampaignVariantId] : undefined;
}
