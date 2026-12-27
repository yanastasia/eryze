import type { IcpProfile } from "./registry";

export const businessWebsites: IcpProfile = {
  id: "business-websites",
  status: "published",
  proof: "concept",
  copy: {
    bg: {
      label: "Уебсайтове за бизнес",
      seoTitle: "Изработка на фирмен уебсайт | Eryze Studio",
      title: "Нов фирмен сайт с ясен път до запитване.",
      description: "Показваме какво предлагате и улесняваме поръчката, запитването или резервацията.",
      cta: "Заявете анализ за сайта",
      offerNote: "Започваме с 15-минутен разговор. След него получавате кратък план за сайта.",
      solutionTitle: "Първо уточняваме какво Ви е нужно.",
      solution: "Преглеждаме как клиентите Ви избират и се свързват с Вас. Получавате предложение за нужните страници, функции и приоритети.",
      modules: [
        { title: "Страници", description: "Услуги, примери и отговори на важните въпроси." },
        { title: "Действие", description: "Запитване, поръчка или резервация според бизнеса Ви." },
        { title: "Дизайн и редакция", description: "Сайт за телефон и компютър с достъп за редакция." },
      ],
      faq: [
        { question: "Кога ще получа цена?", answer: "След анализа получавате оферта за уточнения обхват." },
        { question: "Трябва ли вече да имам сайт?", answer: "Можем да започнем с описание на бизнеса и целта Ви." },
        { question: "Мога ли да запазя домейна си?", answer: "Да. Уточняваме достъпите и прехвърлянето при планиране." },
        { question: "Ще мога ли да редактирам сайта?", answer: "Уточняваме кои части ще редактирате и предаваме указания." },
      ],
      visual: { title: "От услуга до запитване", steps: ["Избор на услуга", "Преглед на примери", "Запитване за оферта"], detail: "Пример за сайт за услуги." },
    },
    en: {
      label: "Business websites",
      seoTitle: "New websites for service businesses | Eryze Studio",
      title: "A new business website with a clear path to inquiry.",
      description: "Show what you offer and make it easy for customers to order, inquire or book.",
      cta: "Request a website assessment",
      offerNote: "Start with a 15-minute call. We’ll send a short outline of what the site needs.",
      solutionTitle: "Work out what your site needs first.",
      solution: "We review how customers choose and contact you. You get recommended pages, features and priorities.",
      modules: [
        { title: "Pages", description: "Services, examples and answers to key questions." },
        { title: "Customer action", description: "An inquiry, order or booking flow that fits your business." },
        { title: "Design and editing", description: "A mobile and desktop site with editing access." },
      ],
      faq: [
        { question: "When will I get a price?", answer: "We quote for the agreed scope after the assessment." },
        { question: "Do I need an existing website?", answer: "We can start with your business and the goal for the site." },
        { question: "Can I keep my domain?", answer: "Yes. We agree on access and migration during planning." },
        { question: "Can I edit the site?", answer: "We agree what you need to edit and hand over instructions." },
      ],
      visual: { title: "From service to inquiry", steps: ["Choose a service", "See examples", "Request a quote"], detail: "An example for a service business." },
    },
  },
};
