import type { IcpId, Locale } from "./registry";

type SearchCopy = {
  title: string;
  description: string;
  answer: { question: string; text: string };
};

export const searchCopy: Record<IcpId, Record<Locale, SearchCopy>> = {
  "business-websites": {
    bg: {
      title: "Изработка и редизайн на бизнес сайт",
      description: "Бизнес сайтове за услуги, монтажи и ремонти. Покажете какво правите, добавете форма за запитвания и поискайте кратко видео с идеи за сайта ви.",
      answer: {
        question: "Какво трябва да има на сайт за монтажи или ремонти?",
        text: "Покажете какво предлагате, къде работите и как изглеждат завършените проекти. Във формата за оферта поискайте само нужните подробности за обекта и начин за връзка.",
      },
    },
    en: {
      title: "Website design and redesign for service businesses",
      description: "Custom websites for service businesses, installers and contractors. Show your work and make it easy for customers to request a quote.",
      answer: {
        question: "What should a contractor’s website include?",
        text: "Show the services you offer, where you work, and examples of finished projects. Keep the quote form short and ask for the job details your team needs to respond.",
      },
    },
  },
  "property-developers": {
    bg: {
      title: "Сайт за жилищен проект с налични апартаменти",
      description: "Сайтове за строителни инвеститори с наличности по апартаменти, етажни планове и запитвания за конкретен имот. Вижте примера с Pautalia Residence.",
      answer: {
        question: "Как работи запитването за конкретен апартамент?",
        text: "Купувачът избира жилище и изпраща запитване от страницата му. Формата предава номера на апартамента, за да знае търговският екип за кой имот да отговори.",
      },
    },
    en: {
      title: "Property development websites with unit availability",
      description: "Residential development websites with apartment availability, floor plans and unit-specific inquiries. See the Pautalia Residence example.",
      answer: {
        question: "How does a unit-specific property inquiry work?",
        text: "The buyer chooses a home and submits an inquiry from its page. The form includes the unit reference, so the sales team knows which property the buyer is asking about.",
      },
    },
  },
  "real-estate": {
    bg: {
      title: "Сайт за агенция за недвижими имоти",
      description: "Сайт за имотна агенция с търсене и филтри, страници за обявите и запитвания към правилния брокер. Оценяваме връзката с вашия CRM преди оферта.",
      answer: {
        question: "Как брокерът разбира за коя обява е запитването?",
        text: "Когато човек изпрати запитване от обявата, формата запазва номера ѝ и предава данните на брокера, който отговаря за имота. Уточняваме кой получава запитването, ако няма назначен брокер.",
      },
    },
    en: {
      title: "Real estate agency websites and listing search",
      description: "Build a real estate agency site with property search, listing pages and agent inquiry routing. Eryze checks your CRM and feeds before scoping integration.",
      answer: {
        question: "How can an agency send inquiries to the right agent?",
        text: "An inquiry submitted from a listing can carry the listing ID and route to its assigned agent. Decide who receives it when a listing has no assigned agent.",
      },
    },
  },
  automation: {
    bg: {
      title: "Автоматизация на бизнес процеси и вътрешен софтуер",
      description: "Автоматизирайте входящи заявки, отчети или обмен на данни между системи. Започваме с една конкретна задача, ясни проверки и преглед на изключенията.",
      answer: {
        question: "Коя задача е подходяща за първа автоматизация?",
        text: "Изберете задача, която се повтаря често и има ясен вход и резултат. Например заявка от имейл, която трябва да попадне в една система с определени полета.",
      },
    },
    en: {
      title: "Business workflow automation and internal tools",
      description: "Automate one recurring business process, from intake and data transfers to reporting. Define ownership and exception handling before connecting tools.",
      answer: {
        question: "Which business process should we automate first?",
        text: "Choose a frequent task with a clear input and expected result. Start with one source and one destination, such as turning incoming email requests into records with the right fields.",
      },
    },
  },
  "professional-services": {
    bg: {
      title: "Сайт за професионални услуги и консултанти",
      description: "Сайт с ясни страници за професионалните ви услуги, примери от практиката и кратка форма за първо запитване.",
      answer: {
        question: "Какво да пита формата за първи контакт?",
        text: "Попитайте за услугата, която интересува клиента, и как да се свържете с него. Оставете поверителните подробности за подходящ защитен канал.",
      },
    },
    en: {
      title: "Websites for professional services and consultancies",
      description: "Explain your consulting or professional services with dedicated pages, approved examples and a simple first inquiry form.",
      answer: {
        question: "What should a professional services inquiry form ask?",
        text: "Ask which service the client needs and how to reach them. Give them a separate secure channel for sensitive or confidential information.",
      },
    },
  },
  hospitality: {
    bg: {
      title: "Сайт за хотел или къща за гости",
      description: "Многоезичен сайт за хотел с отделни страници за стаите, запитвания от гости и връзка със съществуващата ви система за резервации.",
      answer: {
        question: "Какво е нужно за директни резервации през сайта?",
        text: "Покажете стаите и условията и дайте ясен начин за резервация от телефон. Ако вече използвате система за резервации, проверяваме как сайтът може да се свърже с нея.",
      },
    },
    en: {
      title: "Hotel and guesthouse websites for direct bookings",
      description: "Multilingual hotel and guesthouse websites with clear room pages, mobile inquiries and a connection to your existing booking engine if supported.",
      answer: {
        question: "What does a hotel website need for direct bookings?",
        text: "Show rooms and booking terms clearly on mobile, then give guests a direct next step. If you use a booking engine, check how the site can connect to it before scoping.",
      },
    },
  },
  "fitness-wellness": {
    bg: {
      title: "Сайт за фитнес или студио с график и записване",
      description: "Сайт за фитнес, студио или уелнес екип с график за занимания, ясни условия и записване през системата, която вече използвате.",
      answer: {
        question: "Как клиентите ще се записват за занимания?",
        text: "Клиентът избира занимание от графика и продължава към проверена форма или съществуващата система за записване. Уточняваме къде е актуалният график.",
      },
    },
    en: {
      title: "Gym and studio websites with schedules and booking",
      description: "Show classes, schedules and membership details on a site that connects with your existing gym or studio booking workflow.",
      answer: {
        question: "How can members book a class from the website?",
        text: "Let members choose a class from the schedule, then send them to an inquiry or an existing booking tool. Agree which system owns the current schedule.",
      },
    },
  },
  startups: {
    bg: {
      title: "Разработка на MVP за стартиращи компании",
      description: "Уточнете проблема, тествайте прототип и разработете първа версия на продукта около най-важната задача на потребителя.",
      answer: {
        question: "Какво да включим в първата версия на продукта?",
        text: "Изберете една аудитория, една ключова задача и едно предположение за проверка. Включете само функциите, които са нужни за този тест.",
      },
    },
    en: {
      title: "MVP design and development for startups",
      description: "Define the problem, test a prototype and build a first product release around the workflow that matters most to your users.",
      answer: {
        question: "What should go into the first version of an MVP?",
        text: "Pick one audience, one important workflow and one assumption to test. Include the features needed to run that test with real users.",
      },
    },
  },
};
