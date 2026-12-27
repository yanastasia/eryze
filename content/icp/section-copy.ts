import type { IcpId, Locale } from "./registry";
type SectionCopy = { pains: string; modules: string; faq: string; inquiry: string };
export const sectionCopy: Record<IcpId, Record<Locale, SectionCopy>> = {
  "property-developers": {
    bg: { pains: "Плановете, наличностите и запитванията често остават на различни места.", modules: "Какво може да включва сайтът", faq: "Въпроси за сайта", inquiry: "Заявете анализ на проекта." },
    en: { pains: "Floor plans, availability and inquiries often live in separate places.", modules: "What the site can include", faq: "Questions about the site", inquiry: "Request a project assessment." },
  },
  "business-websites": {
    bg: { pains: "Какво трябва да може да направи клиентът на сайта?", modules: "Какво може да включва сайтът", faq: "Въпроси за изработката", inquiry: "Заявете анализ за сайта." },
    en: { pains: "What should a customer be able to do?", modules: "What the site can include", faq: "Questions about the build", inquiry: "Request a website assessment." },
  },
  "real-estate": {
    bg: { pains: "Обявата е обновена. Информацията в CRM и порталите също ли е актуална?", modules: "Управление на обяви и разпределяне на запитвания към брокери.", faq: "Импорт на обяви, права на брокерите и връзка с CRM.", inquiry: "Как управлявате обявите и запитванията в агенцията си?" },
    en: { pains: "The listing is updated. Is the CRM and portal information current too?", modules: "Listing management and inquiries routed to agents.", faq: "Listing imports, agent permissions and your existing CRM.", inquiry: "How does your agency manage listings and inquiries?" },
  },
  automation: {
    bg: { pains: "Колко пъти въвеждате едни и същи данни?", modules: "Свързване на системи, обработка на заявки и контрол на грешките.", faq: "Достъп до данни, човешко одобрение и работа с текущия Ви софтуер.", inquiry: "Коя повтаряща се задача отнема време на екипа Ви?" },
    en: { pains: "How many times does your team enter the same information?", modules: "System connections, request processing and exception handling.", faq: "Data access, human approval and the software you already use.", inquiry: "Which recurring task takes up your team’s time?" },
  },
  "professional-services": {
    bg: { pains: "Разбират ли посетителите каква услуга да потърсят от Вас?", modules: "Страници за услугите и форма за първо запитване.", faq: "Съдържание, поверителност и уговаряне на срещи.", inquiry: "Кои услуги искате да представите по-добре?" },
    en: { pains: "Can visitors tell which of your services they need?", modules: "Service pages and a first-inquiry form.", faq: "Content, confidentiality and scheduling.", inquiry: "Which services should your website explain better?" },
  },
  hospitality: {
    bg: { pains: "Могат ли гостите да сравнят стаите и да изпратят запитване от телефона си?", modules: "Стаи, оферти и връзка с резервационната Ви система.", faq: "Резервационен доставчик, цени и наличности.", inquiry: "Как получавате директните запитвания за Вашия обект?" },
    en: { pains: "Can guests compare rooms and inquire from their phone?", modules: "Rooms, offers and your booking-provider connection.", faq: "Your booking provider, prices and availability.", inquiry: "How do guests make direct inquiries today?" },
  },
  "fitness-wellness": {
    bg: { pains: "Промяната в графика стига ли навреме до клиентите?", modules: "График на заниманията и записване през текущата Ви система.", faq: "Членства, резервации и свързване със софтуера Ви.", inquiry: "Как клиентите Ви избират и резервират занимания?" },
    en: { pains: "Do schedule changes reach your members in time?", modules: "Class schedules and booking through your existing system.", faq: "Memberships, reservations and software connections.", inquiry: "How do members find and book a class?" },
  },
  startups: {
    bg: { pains: "Какво трябва да може първата версия на продукта?", modules: "Проучване, прототип и разработка на първата версия.", faq: "Първи етап, бюджет, срокове и собственост на продукта.", inquiry: "Какъв проблем ще решава Вашият продукт?" },
    en: { pains: "What does the first version actually need to do?", modules: "Discovery, prototype and first-release development.", faq: "The first engagement, budget, milestones and ownership.", inquiry: "What problem will your product solve?" },
  },
};
