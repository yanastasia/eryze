import type { IcpProfile } from "./registry";

export const businessWebsites: IcpProfile = {
  id: "business-websites",
  status: "published",
  proof: "concept",
  copy: {
    bg: {
      label: "Уебсайтове за бизнес",
      seoTitle: "Изработка на фирмен уебсайт | Eryze Studio",
      title: "Нов сайт, на който клиентите знаят какво да направят.",
      description: "Изработваме фирмени сайтове, които обясняват какво предлагате и водят клиента до следващата стъпка. Той може да избере услуга, да поиска оферта или да запази час според начина Ви на работа.",
      cta: "Заявете 15-минутен разговор",
      offerNote: "Кажете ни какво искате клиентите да могат да правят на сайта. В първия разговор ще уточним какво трябва да включва новият сайт.",
      pains: ["Клиентите питат какво включва услугата и как да започнат.", "За да дадете цена, често трябва да поискате още подробности.", "Хората Ви намират от телефон и искат да могат да направят следващата стъпка оттам."],
      solutionTitle: "Избираме най-важното действие и изграждаме сайта около него.",
      solution: "Ако най-често давате оферти, показваме услуги и примери и добавяме форма с въпросите, които Ви трябват за първи отговор. За резервации можем да проектираме път до инструмента, който вече използвате.",
      modules: [
        { title: "Страници за услугите Ви", description: "Подреждаме какво предлагате, за кого е подходящо и как протича работата." },
        { title: "Дизайн за телефон и компютър", description: "Показваме подредбата и основното действие в прототип, преди да започнем разработката." },
        { title: "Запитване или резервация", description: "Изграждаме договорения път от интерес до първи контакт." },
        { title: "Предаване и редакция", description: "Тестваме основния процес и предаваме достъпите и указанията за обновяване." },
      ],
      faq: [
        { question: "Колко струва нов сайт?", answer: "Цената зависи от страниците, съдържанието и нужните връзки със системи. Получавате обхват и цена преди разработката." },
        { question: "Можем ли да използваме сегашния си домейн?", answer: "Обсъждаме домейна, достъпите и прехвърлянето на важното съдържание при уточняване на обхвата." },
        { question: "Как да се подготвим за разговора?", answer: "Посочете едно действие, което клиентите трябва да могат да извършат. Ако вече имате сайт, можете да споделите адреса му." },
        { question: "Ще можем ли сами да обновяваме сайта?", answer: "Уточняваме кои части искате да редактирате и как ще предадем достъпите и указанията." },
      ],
      visual: { title: "Как клиентът стига до оферта", steps: ["Намира подходящата услуга", "Вижда как протича работата", "Изпраща подробности за оферта"], detail: "Примерен път през сайт за услуги." },
    },
    en: {
      label: "Business websites",
      seoTitle: "New websites for service businesses | Eryze Studio",
      title: "A new website that makes the next step clear.",
      description: "We build business websites that explain what you do and guide customers to the next step, whether that’s choosing a service, asking for a quote or booking.",
      cta: "Request a 15-minute call",
      offerNote: "Tell us what customers should be able to do on your site. In the first call, we’ll clarify what the new website needs to include.",
      pains: ["Customers ask what’s included and how to get started.", "You often need another round of questions before you can quote.", "People find you on their phones and want to take the next step there."],
      solutionTitle: "We build the site around the action your customers need.",
      solution: "If you rely on quotes, we bring your services and examples together with an inquiry form that asks for the details you need. For bookings, we can design a path to the tool you already use.",
      modules: [
        { title: "Service pages", description: "Explain what you offer, who it’s for and how the work happens." },
        { title: "Mobile and desktop design", description: "Review the content and main action in a prototype before development." },
        { title: "Inquiries or bookings", description: "Build the agreed path from interest to first contact." },
        { title: "Handoff", description: "Test the main journey and hand over access and instructions for updates." },
      ],
      faq: [
        { question: "How much will a new website cost?", answer: "The price depends on the pages, content and integrations. We share a scope and price before development begins." },
        { question: "Can we keep our current domain?", answer: "We discuss the domain, access and migration of important content during scoping." },
        { question: "What should we bring to the first call?", answer: "One action customers should be able to take. If you already have a website, you can share the address." },
        { question: "Can we update the website ourselves?", answer: "We agree which parts you want to edit and how we will hand over access and instructions." },
      ],
      visual: { title: "How a customer requests a quote", steps: ["Find the right service", "See how the work happens", "Share the details for a quote"], detail: "An example customer journey for a service business." },
    },
  },
};
