import { businessWebsites } from "./business-websites";

export type Locale = "en" | "bg";
export const icpIds = ["property-developers", "business-websites", "real-estate", "automation", "professional-services", "hospitality", "fitness-wellness", "startups"] as const;
export type IcpId = (typeof icpIds)[number];
export type Module = { title: string; description: string; optional?: boolean };
export type IcpCopy = {
  label: string; title: string; description: string; cta: string; seoTitle: string;
  offerNote?: string;
  pains: [string, string, string]; solutionTitle: string; solution: string;
  modules: Module[]; faq: { question: string; answer: string }[];
  visual: { title: string; steps: [string, string, string]; detail: string };
};
export type IcpProfile = { id: IcpId; status: "published" | "preview"; proof: "pautalia" | "concept"; copy: Record<Locale, IcpCopy> };
const ownership = {
  en: { question: "Who owns the work, and what happens after handoff?", answer: "Ownership, access, documentation and support are defined in the project agreement. We discuss maintenance separately, so you can decide what ongoing help you need." },
  bg: { question: "Кой притежава разработката и какво следва след предаването?", answer: "Собствеността, достъпите, документацията и поддръжката се уточняват в договора. Обсъждаме последващата поддръжка отделно, според нуждите Ви." },
};
const cost = {
  en: { question: "How is the cost assessed?", answer: "We start with your goals, current systems and content. After discovery, you receive a defined scope and estimate. Phased delivery can be discussed before committing to a larger build." },
  bg: { question: "Как се определя цената?", answer: "Започваме с целите Ви, наличните системи и съдържанието. След уточняване на нуждите подготвяме обхват и оценка. При необходимост обсъждаме реализация на етапи." },
};
function faq(locale: Locale, questions: { question: string; answer: string }[]) { return [...questions, cost[locale], ownership[locale]]; }
export const profiles: readonly IcpProfile[] = [
  {
    id: "property-developers", status: "published", proof: "pautalia",
    copy: {
      en: {
        label: "For property developers", seoTitle: "Sales websites for residential developments",
        title: "Get inquiries that tell you which home the buyer wants.",
        description: "A new sales website for one residential development. Buyers see availability, choose a home and send an inquiry with its reference attached.",
        cta: "Request a 15-minute call",
        offerNote: "€4,500 excl. VAT for one development, including €500 for scoping. After scoping, you can stop and keep the scope and quote.",
        pains: ["Buyers check separate documents to compare homes.", "Availability changes before the website gets an update.", "Inquiries arrive without the property details your team needs."],
        solutionTitle: "Show what’s available. Keep control of how you share prices.",
        solution: "Your team decides who updates availability and whether to publish prices or share them on request. Each inquiry carries the selected home’s reference into a single inquiry list.",
        modules: [
          { title: "Homes and availability", description: "A unit list showing the status of each home in one development." },
          { title: "Property-specific inquiries", description: "The form carries the selected home’s reference to your team." },
          { title: "Inquiry tracking", description: "A simple record of inquiries for your sales team." },
          { title: "Two languages and review rounds", description: "Bulgarian and English, with two rounds of revisions." },
          { title: "Interactive floor selection and CRM", description: "We assess integrations and interactive floor selection separately.", optional: true },
        ],
        visual: { title: "Pautalia Residence", steps: ["Explore the building", "Compare floor plans", "Inquire about a home"], detail: "Portfolio example · product design, frontend architecture and integration" },
        faq: [
          { question: "What does the offer cost?", answer: "€4,500 excl. VAT for the stated scope. Pay €500 before scoping, €1,750 at signing, €1,350 at the working demo and €900 at written acceptance. Additional features are quoted separately." },
          { question: "Can we stop after scoping?", answer: "Yes. You keep the scope and quote and decide whether to continue." },
          { question: "Can the project have its own website?", answer: "Yes. We build a new site for one development and agree how it will connect to your company’s existing channels." },
          { question: "Who updates availability?", answer: "We agree the source and the people responsible for keeping it current during scoping." },
          ownership.en,
        ],
      },
      bg: {
        label: "За строителни инвеститори", seoTitle: "Сайт за продажби на жилищен проект",
        title: "Получавайте запитвания за конкретно жилище.",
        description: "Нов сайт за продажби на един жилищен проект. Купувачът вижда кои имоти са свободни, избира жилище и изпраща запитване с номера му.",
        cta: "Заявете 15-минутен разговор",
        offerNote: "4 500 € без ДДС за един жилищен проект, включително 500 € за задание. След заданието можете да спрете и да запазите документа и офертата.",
        pains: ["Купувачите отварят отделни документи, за да сравнят жилищата.", "Наличностите се променят, преди сайтът да бъде обновен.", "Запитванията пристигат без уточнение за кой имот се интересува купувачът."],
        solutionTitle: "Показвате наличностите и Вие решавате как да споделяте цените.",
        solution: "Уточняваме кой от екипа ще обновява наличностите и дали цените ще се виждат на сайта, или ще се дават при запитване. Номерът на избрания имот влиза в общия списък със запитвания.",
        modules: [
          { title: "Жилища и наличности", description: "Списък със статус за всяко жилище в един проект." },
          { title: "Запитване за конкретен имот", description: "Формата изпраща номера на избрания имот към екипа Ви." },
          { title: "Проследяване на запитванията", description: "Справка с получените запитвания за търговския екип." },
          { title: "Два езика и два кръга корекции", description: "Български и английски, с два кръга корекции." },
          { title: "Интерактивен избор на етаж и CRM", description: "Оценяваме интеграциите и интерактивния избор на етаж отделно.", optional: true },
        ],
        visual: { title: "Pautalia Residence", steps: ["Разгледайте сградата", "Сравнете плановете", "Изпратете запитване"], detail: "Пример от портфолиото · продуктов дизайн, фронтенд архитектура и интеграция" },
        faq: [
          { question: "Каква е цената?", answer: "4 500 € без ДДС за описания обхват. Плащате 500 € преди заданието, 1 750 € при подписване, 1 350 € при работеща демонстрация и 900 € при писмено приемане. Допълнителните функции се оценяват отделно." },
          { question: "Можем ли да спрем след заданието?", answer: "Да. Запазвате заданието и офертата и сами решавате дали да продължите." },
          { question: "Може ли проектът да има собствен сайт?", answer: "Да. Изработваме нов сайт за един жилищен проект и уточняваме как ще го свържем със съществуващите Ви канали." },
          { question: "Кой обновява наличностите?", answer: "В заданието уточняваме източника на данни и кой отговаря за обновяването им." },
          ownership.bg,
        ],
      },
    },
  },
  businessWebsites,
  {
    id: "real-estate", status: "published", proof: "concept",
    copy: {
      en: {
        label: "For real estate agencies", seoTitle: "Real estate agency websites & inquiry workflows",
        title: "Turn listing views into inquiries for your agents.",
        description: "A website and inquiry workflow tailored to your agency, from finding a property to putting the right inquiry in the right agent's hands.", cta: "Get a proposal for your agency",
        pains: ["A property's details change, but updating every listing still takes manual work.", "Calls and emails arrive in different places, making it harder to assign a clear next step.", "Your team copies the same information between a website, spreadsheets and a CRM."],
        solutionTitle: "A listing should lead to a clear next step.",
        solution: "Design the public search experience and the team's workflow together. Agree how listings enter the system, who can update them and how each inquiry reaches an agent. The illustration shows a possible workflow, not an existing agency deployment.",
        modules: [
          { title: "Property search", description: "Filters and listing details based on the data your agency actually maintains." },
          { title: "Listing administration", description: "Content editing, property status and team permissions defined around your operations." },
          { title: "Inquiry routing", description: "Assign an inquiry to an agent with listing context and a clear follow-up state." },
          { title: "CRM & feed integration", description: "Import, sync and reporting assessed against available APIs and data quality.", optional: true },
        ],
        visual: { title: "A connected agency", steps: ["Search & property details", "Inquiry to assigned agent", "Follow-up & next action"], detail: "Illustrative workflow · proposed scope, not a delivered agency system" },
        faq: faq("en", [
          { question: "Can you import our listings or connect our CRM?", answer: "We review available feeds, APIs, access permissions and data quality first. The integration scope depends on what your current providers support." },
          { question: "Can different agents have different permissions?", answer: "Roles, listing ownership and inquiry visibility can be specified during discovery, with access matched to the team's responsibilities." },
          { question: "What about migration and mobile browsing?", answer: "We plan content migration and redirects before replacing a site. Search and inquiry flows are designed for mobile use from the start." },
        ]),
      },
      bg: {
        label: "За агенции за недвижими имоти", seoTitle: "Сайтове и управление на запитвания за имотни агенции",
        title: "Дайте на всяка обява директен път към Вашите брокери.",
        description: "Разработваме търсене на имоти, страници на обявите и форми, които предават запитването с информация за имота. Връзката с Вашия CRM се проверява преди оферта.", cta: "Поискайте предложение за агенцията",
        pains: ["Данните за имота се променят, но обновяването на всяка обява все още изисква ръчна работа.", "Обажданията и имейлите пристигат на различни места и следващата стъпка остава неясна.", "Екипът копира една и съща информация между сайта, таблици и CRM."],
        solutionTitle: "От обявата до брокера, който отговаря за имота.",
        solution: "Посетителят търси по важните за него критерии и изпраща запитване от страницата на имота. Брокерът получава данните за контакт и номера на обявата. За Вашия екип уточняваме начин за добавяне на имоти, права за редакция и проследяване на отговорите.",
        modules: [
          { title: "Търсене на имоти", description: "Филтри и страници на обявите според данните, които поддържа Вашата агенция." },
          { title: "Управление на обяви", description: "Редакция, статус на имота и права за достъп, съобразени с екипа." },
          { title: "Разпределяне на запитвания", description: "Предаване към брокер с контекст за имота и ясна следваща задача." },
          { title: "Връзка с CRM и импорт", description: "Оценка на синхронизацията и справките според достъпните API и качеството на данните.", optional: true },
        ],
        visual: { title: "Свързана агенция", steps: ["Търсене и детайли за имота", "Запитване към брокер", "Проследяване и действие"], detail: "Примерен процес за агенция" },
        faq: faq("bg", [
          { question: "Може ли да импортираме обявите и да свържем CRM?", answer: "Първо преглеждаме източниците, API, правата за достъп и качеството на данните. Обхватът зависи от възможностите на текущите доставчици." },
          { question: "Може ли брокерите да имат различни права?", answer: "Ролите, собствеността на обявите и видимостта на запитванията се уточняват според отговорностите в екипа." },
          { question: "Какво се случва с миграцията и мобилната версия?", answer: "Планираме прехвърлянето на съдържанието и пренасочванията предварително. Търсенето и формите се проектират за работа от телефон." },
        ]),
      },
    },
  },
  {
    id: "automation", status: "published", proof: "concept",
    copy: {
      en: {
        label: "For business owners & operations teams", seoTitle: "Business process automation & internal software",
        title: "Put repetitive admin on an automated workflow.",
        description: "Start with one recurring process. Build a reliable automation or internal tool around your team, your systems and the decisions that need a human.", cta: "Get a workflow assessment",
        pains: ["The same details are copied from incoming emails into spreadsheets or other systems.", "Follow-ups depend on someone remembering to check several separate queues.", "Recurring reports take time to assemble, even when the underlying information already exists."],
        solutionTitle: "One bounded process. A more dependable way to run it.",
        solution: "Map the process, identify the repeatable steps and make exceptions visible. Add integrations or AI only where they solve a defined problem. Human approval, monitoring and recovery belong in the design from the beginning.",
        modules: [
          { title: "Workflow discovery", description: "A map of inputs, decisions, process owners and the exceptions that matter." },
          { title: "Structured records & integrations", description: "Connect agreed systems and define which one owns each piece of information." },
          { title: "Human review & exceptions", description: "A clear approval queue, audit history and recovery path when something needs attention." },
          { title: "Monitoring & handoff", description: "Documented operation, alerts and responsibilities for maintaining the workflow." },
          { title: "AI-assisted triage", description: "Considered only after assessing usefulness, data access and the need for human approval.", optional: true },
        ],
        visual: { title: "Inquiry → reviewed action", steps: ["Receive & structure", "Human review", "Approved action & audit"], detail: "Workflow concept · no autonomous decisions or client data shown" },
        faq: faq("en", [
          { question: "Do we need AI for this?", answer: "Often, no. Rules, integrations or a small internal tool may be more reliable. We assess the process before choosing the technology." },
          { question: "How do security and human approval work?", answer: "We scope access, data handling and retention with you. Sensitive or consequential actions can require a named reviewer, with exceptions and audit records defined in advance." },
          { question: "Can you work with our existing tools?", answer: "We review supported APIs, permissions and limits. If a reliable integration is unavailable, we discuss a narrower workflow or a manual handoff." },
        ]),
      },
      bg: {
        label: "За собственици и оперативни екипи", seoTitle: "Автоматизация на бизнес процеси и вътрешен софтуер",
        title: "Автоматизирайте заявките, отчетите и обмена на данни.",
        description: "Свързваме софтуера, който използвате, и разработваме вътрешни инструменти за повтарящите се задачи. Започваме с един процес, като обработка на входящи заявки или изготвяне на периодичен отчет.", cta: "Поискайте оценка на Вашия процес",
        pains: ["Едни и същи данни се преписват от входящи имейли в таблици или други системи.", "Последващите действия зависят от това някой да провери няколко отделни списъка.", "Периодичните отчети отнемат време, въпреки че информацията вече е налична."],
        solutionTitle: "Данните се прехвърлят автоматично. Изключенията отиват за преглед.",
        solution: "Уточняваме откъде идва информацията, как се проверява и в коя система трябва да попадне. Разработваме обмена на данни и отделяме случаите, които изискват решение от човек. При грешка процесът трябва да я отчете и да позволи повторна обработка. AI се добавя само ако има конкретна задача, за която е подходящ.",
        modules: [
          { title: "Анализ на процеса", description: "Карта на входящите данни, решенията, отговорностите и важните изключения." },
          { title: "Обмен на данни между системи", description: "Свързване на договорените системи и ясен източник за всеки вид информация." },
          { title: "Одобрение и обработка на грешки", description: "Ясен списък за одобрение, история на действията и път за възстановяване." },
          { title: "Известия, документация и поддръжка", description: "Документирана работа, известия и разпределени отговорности за поддръжка." },
          { title: "Разпределяне на заявки с AI", description: "Само след оценка на ползата, достъпа до данни и необходимото човешко одобрение.", optional: true },
        ],
        visual: { title: "Запитване → одобрено действие", steps: ["Получаване и подреждане", "Преглед от човек", "Действие и история"], detail: "Пример: обработка на входящо запитване с одобрение от човек" },
        faq: faq("bg", [
          { question: "Необходим ли е AI?", answer: "Често не. Правила, интеграции или малък вътрешен инструмент може да са по-надеждни. Първо оценяваме процеса, после избираме технологията." },
          { question: "Как се осигуряват сигурност и човешки контрол?", answer: "Уточняваме достъпите, обработката и съхранението на данни. За чувствителни действия може да е необходимо одобрение от определен човек, с предварително описани изключения и история." },
          { question: "Можете ли да работите с текущите ни инструменти?", answer: "Преглеждаме API, правата и ограниченията. Ако няма надеждна интеграция, обсъждаме по-тесен обхват или ръчно предаване на информацията." },
        ]),
      },
    },
  },
];

const draftDefinitions: { id: IcpId; en: Pick<IcpCopy, "label" | "title" | "description" | "cta" | "pains" | "solutionTitle" | "solution" | "visual">; bg: Pick<IcpCopy, "label" | "title" | "description" | "cta" | "pains" | "solutionTitle" | "solution" | "visual">; modules: { en: Module; bg: Module }[]; integration: Record<Locale, { question: string; answer: string }[]> }[] = [
  {
    id: "professional-services",
    en: { label: "For professional service firms", title: "Make it easier for prospective clients to understand your services and get in touch.", description: "A professional website and structured inquiry intake built around how your firm earns trust and starts client conversations.", cta: "Discuss your website", pains: ["Your services have evolved, but the website still describes an older business.", "Prospective clients struggle to see which service fits their situation.", "Scheduling and early questions are handled across scattered emails."], solutionTitle: "Clarity before the first conversation.", solution: "Connect clear service pages, approved evidence and a short intake flow. Sensitive information stays out of the initial form; any specialist or regulated workflow needs a separate review.", visual: { title: "From interest to introduction", steps: ["Understand the service", "Share a business goal", "Agree a conversation"], detail: "Illustrative client intake · no sector-specific deployment claimed" } },
    bg: { label: "За компании с професионални услуги", title: "Сайт, който обяснява услугите Ви и приема запитвания от клиенти.", description: "Професионален сайт и подреден прием на запитвания, съобразени с начина, по който Вашата фирма изгражда доверие.", cta: "Обсъдете Вашия сайт", pains: ["Услугите Ви се развиват, но сайтът все още описва по-стар етап на бизнеса.", "Потенциалните клиенти трудно разбират коя услуга отговаря на нуждите им.", "Уговарянето на срещи и първите въпроси остават в разпръснати имейли."], solutionTitle: "Яснота преди първия разговор.", solution: "Свързваме ясно представени услуги, одобрени доказателства и кратка форма за запитване. В началния формуляр не се събира чувствителна информация. Специализирани или регулирани процеси изискват отделен преглед.", visual: { title: "От интерес до първи разговор", steps: ["Разбиране на услугата", "Споделяне на бизнес цел", "Уточняване на разговор"], detail: "Примерен прием на запитвания · без твърдение за секторно внедряване" } },
    modules: [
      { en: { title: "Service pages", description: "A clear offer, audience and next step for each service." }, bg: { title: "Страници за услуги", description: "Ясно предложение, аудитория и следваща стъпка за всяка услуга." } },
      { en: { title: "Approved evidence", description: "Your authorized credentials, project examples and team information." }, bg: { title: "Одобрени доказателства", description: "Ваши разрешени за публикуване квалификации, проекти и информация за екипа." } },
      { en: { title: "Inquiry intake", description: "Short qualification questions without collecting sensitive case details." }, bg: { title: "Прием на запитвания", description: "Кратки уточняващи въпроси без събиране на чувствителни подробности." } },
      { en: { title: "Scheduling handoff", description: "A connection to your verified booking tool, assessed during discovery.", optional: true }, bg: { title: "Уговаряне на срещи", description: "Връзка с потвърден инструмент за срещи, оценена при анализа.", optional: true } },
    ],
    integration: { en: [{ question: "Can our existing scheduling tool stay?", answer: "We review supported links and integrations before proposing a handoff." }, { question: "Can clients submit confidential case details?", answer: "The initial inquiry should contain business context only. Secure specialist intake requires a separate data and compliance review." }], bg: [{ question: "Можем ли да запазим инструмента си за срещи?", answer: "Преглеждаме поддържаните връзки и интеграции, преди да предложим решение." }, { question: "Могат ли клиентите да изпращат поверителни детайли?", answer: "Първото запитване съдържа само бизнес контекст. Сигурният специализиран прием изисква отделен преглед на данните и приложимите изисквания." }] },
  },
  {
    id: "hospitality",
    en: { label: "For independent hotels & guesthouses", title: "Make direct bookings easier for your guests.", description: "A clear, multilingual property website with a direct inquiry or verified booking-engine handoff, designed for mobile guests.", cta: "Discuss your property", pains: ["Guests have to search several pages to compare rooms and amenities.", "Direct inquiries arrive without dates or room preferences.", "The journey from the website to your booking provider feels disconnected."], solutionTitle: "Let the stay begin with a clearer website.", solution: "Bring rooms, amenities and offers into a useful browsing flow. Connect the guest to an existing booking engine only after checking the provider's capabilities. This is a proposed guest journey, not a new property management system.", visual: { title: "A considered guest journey", steps: ["Explore rooms & amenities", "Choose dates & preferences", "Verified booking handoff"], detail: "Guest journey concept · no booking provider connected in this demo" } },
    bg: { label: "За независими хотели и къщи за гости", title: "Сайт за хотела Ви със стаи, оферти и директни запитвания.", description: "Ясен многоезичен сайт с директно запитване или връзка с проверена резервационна система, удобен за гости от телефон.", cta: "Обсъдете Вашия хотел", pains: ["Гостите търсят в няколко страници, за да сравнят стаите и удобствата.", "Директните запитвания пристигат без дати или предпочитан тип стая.", "Преходът от сайта към резервационната система изглежда несвързан."], solutionTitle: "Нека престоят започне с по-ясен сайт.", solution: "Подреждаме стаите, удобствата и офертите в удобен път за разглеждане. Свързването с резервационен доставчик се планира след проверка на възможностите му. Това е примерен път на госта, а не нова хотелска система.", visual: { title: "Обмислен път на госта", steps: ["Стаи и удобства", "Дати и предпочитания", "Към резервационната система"], detail: "Концепция за госта · в примера няма свързан резервационен доставчик" } },
    modules: [
      { en: { title: "Rooms & amenities", description: "Clear room comparisons using your approved photography and descriptions." }, bg: { title: "Стаи и удобства", description: "Ясно сравнение с Ваши одобрени снимки и описания." } },
      { en: { title: "Multilingual offers", description: "Room and offer content adapted for your guest audiences." }, bg: { title: "Многоезични оферти", description: "Съдържание за стаи и оферти според аудиториите Ви." } },
      { en: { title: "Direct inquiry", description: "A mobile-friendly route to contact your team with useful stay context." }, bg: { title: "Директно запитване", description: "Удобен мобилен път към екипа Ви с контекст за престоя." } },
      { en: { title: "Booking engine connection", description: "Integration scoped against an existing verified provider.", optional: true }, bg: { title: "Връзка с резервационна система", description: "Интеграция според проверен съществуващ доставчик.", optional: true } },
    ],
    integration: { en: [{ question: "Will this replace our PMS?", answer: "The offer covers your public website and guest handoff. Property management remains with your existing provider." }, { question: "Can it show live prices and availability?", answer: "Only if the verified booking provider supports an appropriate integration. We confirm this before scoping." }], bg: [{ question: "Ще замени ли хотелската ни система?", answer: "Предложението обхваща публичния сайт и прехода на госта. Управлението на обекта остава в текущата Ви система." }, { question: "Може ли да показва актуални цени и наличности?", answer: "Само ако провереният резервационен доставчик поддържа подходяща интеграция. Уточняваме това преди оценката." }] },
  },
  {
    id: "fitness-wellness",
    en: { label: "For gyms, studios & wellness teams", title: "Connect classes, bookings and your members’ digital experience.", description: "A member-facing website and booking workflow designed around your schedule, your team and the tools you already use.", cta: "Discuss your gym or studio", pains: ["Schedule changes need to be repeated across several channels.", "Staff manage class reservations in messages or separate lists.", "Members switch between disconnected tools to find a class and reserve a place."], solutionTitle: "A clearer path from schedule to session.", solution: "Design class discovery and booking as one journey. Review the membership and booking systems already in place before scoping integrations or a portal. The example is a concept, not a commissioned fitness project.", visual: { title: "One class, one clear journey", steps: ["Find a class", "Reserve through your provider", "Review booking details"], detail: "Membership experience concept · no commissioned gym deployment claimed" } },
    bg: { label: "За фитнеси, студиа и уелнес екипи", title: "График и записване за занимания в сайта на Вашето студио.", description: "Сайт за клиентите и процес за резервации, съобразени с графика, екипа и инструментите, които вече използвате.", cta: "Обсъдете Вашия фитнес или студио", pains: ["Промените в графика трябва да се повтарят в няколко канала.", "Екипът управлява резервации за занимания в съобщения или отделни списъци.", "Клиентите преминават между несвързани инструменти, за да намерят и запазят час."], solutionTitle: "По-ясен път от графика до заниманието.", solution: "Проектираме откриването и резервирането като едно преживяване. Преглеждаме наличните системи за членства и резервации, преди да предложим интеграции или портал. Примерът е концепция, а не възложен фитнес проект.", visual: { title: "Едно занимание, ясен път", steps: ["Избор на занимание", "Резервация при доставчика", "Преглед на резервацията"], detail: "Концепция за клиентско преживяване · без твърдение за възложено внедряване" } },
    modules: [
      { en: { title: "Class schedules", description: "A readable mobile schedule with the details members need." }, bg: { title: "Графици", description: "Четим мобилен график с необходимите подробности за заниманията." } },
      { en: { title: "Booking journey", description: "A clear connection to your existing reservation process." }, bg: { title: "Резервации", description: "Ясна връзка с текущия Ви процес за записване." } },
      { en: { title: "System integrations", description: "Assess supported APIs, access and responsibilities with your providers.", optional: true }, bg: { title: "Системни интеграции", description: "Оценка на API, достъпите и отговорностите с доставчиците Ви.", optional: true } },
      { en: { title: "Member portal", description: "A scoped concept for member information, subject to discovery.", optional: true }, bg: { title: "Клиентски портал", description: "Концепция с определен обхват след анализ на нуждите.", optional: true } },
    ],
    integration: { en: [{ question: "Can we keep our membership software?", answer: "We start by reviewing its supported integrations. Replacing membership administration is a separate decision." }, { question: "Does this include payment processing?", answer: "Payments require a separately agreed provider, integration and scope. No payment service is implied by the concept." }], bg: [{ question: "Можем ли да запазим софтуера за членства?", answer: "Започваме с преглед на поддържаните интеграции. Замяната на управлението на членства е отделно решение." }, { question: "Включени ли са плащания?", answer: "Плащанията изискват отделно договорен доставчик, интеграция и обхват. Концепцията не предполага налична платежна услуга." }] },
  },
  {
    id: "startups",
    en: { label: "For founders with a defined product problem", title: "From a product idea to a working first version.", description: "Start with discovery, agree a focused first release, then design and build the product around a problem worth solving.", cta: "Discuss your MVP", pains: ["The idea is clear to you, but the first product scope keeps expanding.", "A prototype shows the vision without answering the riskiest product questions.", "Development estimates are hard to compare without agreed requirements."], solutionTitle: "Make the first version a deliberate choice.", solution: "A discovery sprint clarifies users, assumptions and constraints. A prototype and technical scope follow before implementation. Each phase informs the next; timelines and investment depend on the agreed scope.", visual: { title: "A focused first release", steps: ["Problem & discovery", "Prototype & technical scope", "Build, test & handoff"], detail: "Product development method · no guaranteed launch or funding outcome" } },
    bg: { label: "За основатели с конкретен продуктов проблем", title: "Разработете първа версия, с която да проверите продуктовата си идея.", description: "Започнете с анализ, уточнете фокусирана първа версия и разработете продукт около проблем, който си заслужава да бъде решен.", cta: "Обсъдете Вашата идея", pains: ["Идеята Ви е ясна, но обхватът на първата версия продължава да расте.", "Прототипът показва визията, без да проверява най-рисковите предположения.", "Оценките за разработка трудно се сравняват без общи изисквания."], solutionTitle: "Нека първата версия бъде обмислен избор.", solution: "Кратък етап на анализ уточнява потребителите, предположенията и ограниченията. Следват прототип и технически обхват преди реализацията. Всеки етап насочва следващия; срокът и инвестицията зависят от договорения обхват.", visual: { title: "Фокусирана първа версия", steps: ["Проблем и анализ", "Прототип и технически обхват", "Разработка, тестове и предаване"], detail: "Метод за продуктова разработка · без гаранции за пускане или финансиране" } },
    modules: [
      { en: { title: "Discovery", description: "Define users, business goals, assumptions and a useful first scope." }, bg: { title: "Анализ", description: "Потребители, бизнес цели, предположения и полезен първоначален обхват." } },
      { en: { title: "Prototype & architecture", description: "Explore the key user journey and technical tradeoffs before building." }, bg: { title: "Прототип и архитектура", description: "Преглед на основния потребителски път и техническите решения преди разработка." } },
      { en: { title: "Implementation & testing", description: "Build and verify the agreed product flows and critical states." }, bg: { title: "Реализация и тестове", description: "Разработка и проверка на договорените процеси и критични състояния." } },
      { en: { title: "Handoff & next decisions", description: "Document access, operation and the evidence needed to choose the next iteration." }, bg: { title: "Предаване и следващи решения", description: "Документирани достъпи, експлоатация и данни за следващата итерация." } },
    ],
    integration: { en: [{ question: "Can you guarantee a launch date?", answer: "We agree milestones only after discovery and scope. Dependencies, review and testing shape the delivery plan." }, { question: "Can we start with discovery only?", answer: "Discovery can be scoped as a first engagement. The next phase is a separate decision based on its findings." }], bg: [{ question: "Можете ли да гарантирате дата за пускане?", answer: "Етапите се договарят след анализ и уточнен обхват. Зависимостите, прегледите и тестовете определят плана." }, { question: "Можем ли да започнем само с анализ?", answer: "Анализът може да бъде отделен първи ангажимент. Следващият етап се решава според резултатите от него." }] },
  },
];
export const registry: readonly IcpProfile[] = [...profiles, ...draftDefinitions.map((draft): IcpProfile => ({
  id: draft.id, status: "preview", proof: "concept", copy: {
    en: { ...draft.en, seoTitle: draft.en.label, modules: draft.modules.map(m => m.en), faq: faq("en", draft.integration.en) },
    bg: { ...draft.bg, seoTitle: draft.bg.label, modules: draft.modules.map(m => m.bg), faq: faq("bg", draft.integration.bg) },
  },
}))];
export function getProfile(slug: string) { return registry.find(profile => profile.id === slug); }
export function isIcpId(value: unknown): value is IcpId { return typeof value === "string" && icpIds.some(id => id === value); }
export function icpPath(id: IcpId, locale: Locale) { return `${locale === "bg" ? "/bg" : ""}/${id}`; }
// Drafts are available on local development only. A production build cannot accidentally expose them.
export function canViewProfile(profile: IcpProfile) { return profile.status === "published" || process.env.NODE_ENV === "development"; }
export function publishedPaths() { return registry.filter(p => p.status === "published").flatMap(p => [icpPath(p.id, "en"), icpPath(p.id, "bg")]); }
