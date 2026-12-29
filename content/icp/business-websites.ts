import type { IcpProfile } from "./registry";

export const businessWebsites: IcpProfile = {
  id: "business-websites",
  status: "published",
  proof: "concept",
  copy: {
    bg: {
      label: "Сайтове за бизнеса",
      seoTitle: "Изработка на бизнес сайт",
      title: "Бизнес сайт, през който клиентите могат да поискат оферта.",
      description: "Показваме какво правите и улесняваме клиентите да ви пишат, да поръчат или да запазят час.",
      cta: "Заявете видео преглед",
      offerNote: "Изпратете линк към сайта си. До два работни дни ще ви върнем кратко видео с идеи какво да подобрите.",
      solutionTitle: "Първо решаваме какво трябва да прави сайтът.",
      solution: "Гледаме как клиентите намират услугите ви и как се свързват с вас. После предлагаме какво да включим в сайта и с какво да започнем.",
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
      seoTitle: "New websites for service businesses",
      title: "A new business website with a clear path to inquiry.",
      description: "Show what you offer and make it easy for customers to order, inquire or book.",
      cta: "Request a video review",
      offerNote: "We’ll email you a short video with what to change or include on your site within two business days.",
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
