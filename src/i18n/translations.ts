import { SERVICES_DATA, PRICING_DATA, APPROACH_DATA, SPORTS_TECHNIQUES, PricingItem, SportTechniqueItem } from '../data/content';

export type Language = 'bg' | 'en';

export interface ServiceTranslation {
  id: string;
  category?: 'individual' | 'business' | 'sports' | 'group';
  title: string;
  subtitle: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  price?: string;
  suitableFor: string[];
  techniques?: string[];
}

export interface ApproachTranslation {
  id: string;
  title: string;
  description: string;
  iconName: 'cbt' | 'growth' | 'sports' | 'organizational' | 'systemic' | 'psychoeducation' | 'heart' | 'leaf' | 'shield';
}

export interface TestimonialTranslation {
  id: string;
  quote: string;
  author: string;
  details?: string;
  rating?: number;
  date?: string;
  isNew?: boolean;
  reviewCount?: string;
  avatarColor?: string;
  initial?: string;
  ownerReply?: {
    author: string;
    role: string;
    date: string;
    text: string;
  };
}

export interface ArticleTranslation {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  quote?: string;
  fullContent: string[];
  keyTakeaways?: string[];
}

export interface Translations {
  nav: {
    home: string;
    services: string;
    pricing: string;
    about: string;
    articles: string;
    approach: string;
    testimonials: string;
    contact: string;
    bookSession: string;
    menuLabel: string;
  };
  hero: {
    name: string;
    title: string;
    slogan: string;
    description: string;
    descriptionLines: string[];
    ctaButton: string;
    imageAlt: string;
  };
  services: {
    sectionTitle: string;
    subtitle: string;
    learnMore: string;
    viewAll: string;
    viewLess: string;
    tabs: {
      all: string;
      individual: string;
      sports: string;
      business: string;
      group: string;
    };
    sportsTechniquesTitle: string;
    sportsTechniquesSubtitle: string;
    techniques: SportTechniqueItem[];
    items: ServiceTranslation[];
  };
  pricing: {
    sectionTitle: string;
    subtitle: string;
    individualTitle: string;
    corporateTitle: string;
    allTab: string;
    individualTab: string;
    corporateTab: string;
    filterIndividual: string;
    filterSports: string;
    filterCouples: string;
    filterCorporate: string;
    searchPlaceholder: string;
    noResultsFound: string;
    resetFilters: string;
    backToHome: string;
    durationLabel: string;
    formatLabel: string;
    bookButton: string;
    inquireButton: string;
    popularBadge: string;
    customOfferText: string;
    note: string;
    previewTag: string;
    previewTitle: string;
    previewSubtitle: string;
    viewAllButton: string;
    directBookText: string;
    cardFrom: string;
    cardIndividualTitle: string;
    cardIndividualDesc: string;
    cardSportsTitle: string;
    cardSportsDesc: string;
    cardCorporateTitle: string;
    cardCorporateDesc: string;
    items: PricingItem[];
  };
  about: {
    sectionTitle: string;
    paragraphs: string[];
    extendedBio: string;
    credentials: string[];
    ctaButtonMore: string;
    ctaButtonLess: string;
    imageAlt: string;
  };
  approach: {
    sectionTitle: string;
    subtitle: string;
    items: ApproachTranslation[];
  };
  testimonials: {
    sectionTitle: string;
    badge?: string;
    subtitle?: string;
    googleRatingText?: string;
    googleReviewButton?: string;
    googleMapsButton?: string;
    items: TestimonialTranslation[];
  };
  articles: {
    badge: string;
    sectionTitle: string;
    subtitle: string;
    leadDescription: string;
    readArticle: string;
    bottomNote: string;
    showAllArticles: string;
    showLessArticles: string;
    items: ArticleTranslation[];
  };
  footer: {
    followMe: string;
    copyright: string;
    privacyPolicy: string;
    adminLogin: string;
    adminTitle: string;
  };
  bookingModal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    serviceLabel: string;
    dateLabel: string;
    timeSlotLabel: string;
    timeSlots: {
      morning: string;
      afternoon: string;
      evening: string;
    };
    notesLabel: string;
    notesPlaceholder: string;
    submitButton: string;
    submitting: string;
    closeLabel: string;
    validation: {
      nameRequired: string;
      nameMin: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailRequired: string;
      emailInvalid: string;
      dateRequired: string;
      datePast: string;
      generalError: string;
    };
    success: {
      title: string;
      message: string;
      closeNote: string;
    };
  };
  serviceModal: {
    badge: string;
    suitableForTitle: string;
    durationLabel: string;
    priceLabel: string;
    techniquesTitle: string;
    bookButton: string;
    closeLabel: string;
  };
  articleModal: {
    closeLabel: string;
    authorAttribution: string;
    keyTakeawaysTitle: string;
    ctaHeading: string;
    ctaDescription: string;
    ctaButton: string;
    copyLink: string;
    linkCopied: string;
    shareTooltip: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    locale: string;
    siteName: string;
  };
  floatingButton: string;
  viberChannel: {
    badge: string;
    title: string;
    description: string;
    buttonText: string;
    subtext: string;
    articlePrompt: string;
    modalButtonText: string;
  };
  officeMap: {
    badge: string;
    sectionTitle: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    floorInfo: string;
    transportTitle: string;
    transportInfo: string;
    hoursLabel: string;
    hoursValue: string;
    openInGoogleMaps: string;
  };
}

export const translations: Record<Language, Translations> = {
  bg: {
    nav: {
      home: 'НАЧАЛО',
      services: 'УСЛУГИ',
      pricing: 'УСЛУГИ И ЦЕНИ',
      about: 'ЗА МЕН',
      articles: 'СТАТИИ',
      approach: 'ПОДХОД',
      testimonials: 'ОТЗИВИ',
      contact: 'КОНТАКТИ',
      bookSession: 'ЗАПАЗИ ЧАС',
      menuLabel: 'Меню',
    },
    hero: {
      name: 'Яна Кърнолска',
      title: 'ПСИХОЛОГ',
      slogan: 'Подкрепа. Разбиране. Промяна.',
      description: 'Тук ще намерите пространство, в което да бъдете чути, разбрани и приети такива, каквито сте.',
      descriptionLines: [
        'Тук ще намерите пространство,',
        'в което да бъдете чути, разбрани и',
        'приети такива, каквито сте.',
      ],
      ctaButton: 'ЗАПАЗИ ЧАС',
      imageAlt: 'Яна Кърнолска – Психолог и Психотерапевт София',
    },
    services: {
      sectionTitle: 'УСЛУГИ И ПРОГРАМИ',
      subtitle: 'Индивидуален подход, психологическа устойчивост и научно обосновани практики',
      learnMore: 'НАУЧИ ПОВЕЧЕ',
      viewAll: 'ВИЖ ВСИЧКИ ПРОГРАМИ',
      viewLess: 'ПОКАЖИ ПО-МАЛКО',
      tabs: {
        all: 'Всички',
        individual: 'Личностно & Индивидуално',
        sports: 'Спортна психология',
        business: 'Бизнес & Организации',
        group: 'Групи & Обучения'
      },
      sportsTechniquesTitle: 'ВОДЕЩИ ТЕХНИКИ В СПОРТНАТА ПСИХОЛОГИЯ',
      sportsTechniquesSubtitle: 'Доказани научни методи за пикова ментална концентрация и шампионско представяне',
      techniques: SPORTS_TECHNIQUES,
      items: SERVICES_DATA
    },
    pricing: {
      sectionTitle: 'ЦЕНИ НА УСЛУГИТЕ',
      subtitle: 'Прозрачност, професионално отношение и индивидуален подход',
      individualTitle: 'Индивидуални и спортни консултации',
      corporateTitle: 'Корпоративни услуги и обучения',
      allTab: 'Всички цени',
      individualTab: 'Индивидуални & Спорт',
      corporateTab: 'Бизнес & Екипи',
      filterIndividual: 'Индивидуални',
      filterSports: 'Спортна психология',
      filterCouples: 'Двойки & Семейни',
      filterCorporate: 'Бизнес & Организации',
      searchPlaceholder: 'Търси услуга (напр. спорт, двойки, стрес)...',
      noResultsFound: 'Няма намерени услуги по зададените филтри.',
      resetFilters: 'Изчисти филтрите',
      backToHome: 'Към началната страница',
      durationLabel: 'Продължителност:',
      formatLabel: 'Формат:',
      bookButton: 'ЗАПАЗИ ЧАС',
      inquireButton: 'ЗАПИТВАНЕ ЗА ОФЕРТА',
      popularBadge: 'ПРЕПОРЪЧАНО',
      customOfferText: 'Индивидуална оферта',
      note: 'Всички индивидуални консултации се провеждат присъствено в уютния кабинет в София (ж.к. Белите брези) или онлайн чрез защитена видеовръзка.',
      previewTag: 'ПРОЗРАЧНОСТ & СТОЙНОСТ',
      previewTitle: 'ЦЕНОРАЗПИС И УСЛОВИЯ',
      previewSubtitle: 'Ясни условия без скрити такси. Гъвкав избор между присъствени сесии в София или удобни онлайн срещи.',
      viewAllButton: 'ВИЖ ПЪЛНИЯ ЦЕНОРАЗПИС И ФИЛТРИ',
      directBookText: 'Или запазете час директно',
      cardFrom: 'от',
      cardIndividualTitle: 'Индивидуални консултации',
      cardIndividualDesc: 'Личностно развитие, вътрешен баланс, тревожност, самооценка и преодоляване на стреса.',
      cardSportsTitle: 'Спортна психология',
      cardSportsDesc: 'Психологическа подготовка, предсъстезателна нагласа, фокус и високи спортни постижения.',
      cardCorporateTitle: 'Бизнес & Екипи',
      cardCorporateDesc: 'Консултиране на мениджъри, превенция на бърнаут и интерактивни обучения за екипи.',
      items: PRICING_DATA
    },
    about: {
      sectionTitle: 'ЗА МЕН',
      paragraphs: [
        'Казвам се Яна Кърнолска и съм психолог с мисията да помагам на хората да опознаят себе си, да преодолеят вътрешните си бариери и да живеят по-пълноценен и осъзнат живот.',
        'Вярвам, че всеки човек носи отговорите в себе си – понякога имаме нужда само от подкрепа, за да ги открием.'
      ],
      extendedBio: 'С над 8 години професионален опит в индивидуалното и семейно консултиране, моята практика съчетава хуманистичен подход, когнитивно-поведенчески техники и фокус върху ресурсите на личността. Като естествено продължение на моето образование и професионално развитие, в момента стартирам надграждаща специализация в областта на Спортната психология – насочена към ментална устойчивост, мотивация, самоконтрол и преодоляване на вътрешните бариери при високи натоварвания. Кабинетът ми е защитено пространство за доверие, приемане и съзидателна промяна.',
      credentials: [
        'Магистър по Психология',
        'Сертифициран психотерапевт',
        'Специализация: Спортна психология'
      ],
      ctaButtonMore: 'ПОВЕЧЕ ЗА МЕН',
      ctaButtonLess: 'ПО-МАЛКО',
      imageAlt: 'Терапевтичен кабинет Яна Кърнолска',
    },
    approach: {
      sectionTitle: 'МЕТОДИ И ПОДХОДИ НА РАБОТА',
      subtitle: 'Научно доказани психологически подходи, съобразени с вашите цели и личностен контекст',
      items: APPROACH_DATA
    },
    testimonials: {
      sectionTitle: 'КАКВО СПОДЕЛЯТ МОИТЕ КЛИЕНТИ',
      badge: 'ПРОВЕРЕНИ ОТЗИВИ В GOOGLE',
      subtitle: 'Реални споделени преживявания и препоръки от клиенти в Google',
      googleRatingText: '5.0 звезди в Google • Проверени отзиви',
      googleReviewButton: 'ОСТАВЕТЕ ОТЗИВ В GOOGLE',
      googleMapsButton: 'ВИЖТЕ В GOOGLE MAPS',
      items: [
        {
          id: 'nikola-ivanov',
          author: 'Никола Иванов',
          initial: 'Н',
          avatarColor: 'bg-[#C2185B]',
          reviewCount: '1 отзив • 0 снимки',
          rating: 5,
          date: '19.11.2026',
          isNew: true,
          quote: 'Яна е страхотна, красива, интуитивна и изключително контактна! Страхотен човек и невероятен психолог!',
          details: 'Google отзив',
          ownerReply: {
            author: 'Яна Кърнолска – Психолог & Спортен психолог',
            role: 'Собственик',
            date: '19.11.2026',
            text: 'Никола, благодаря от сърце за прекрасните думи и доверието! Радвам се, че усещането от съвместната ни работа е толкова ползотворно и вдъхновяващо.'
          }
        },
        {
          id: 'ana-micheva',
          author: 'Ана Мичева',
          initial: 'А',
          avatarColor: 'bg-[#1976D2]',
          reviewCount: '4 отзива • 0 снимки',
          rating: 5,
          date: '20.11.2026',
          isNew: true,
          quote: 'Препоръчвам от сърце! Една изключителна дама и истински професионалист, която съчетава висока компетентност, човечност, деликатност и невероятно отношение. Умее да предразполага, да изслушва с внимание и да вдъхва спокойствие и увереност. Срещите с нея оставят усещане за подкрепа, разбиране и надежда. Личи си, че професията за нея е призвание, а не просто работа. Благодаря за отношението, вниманието и професионализма! Заслужава най-висока оценка! 💖',
          details: 'Google отзив',
          ownerReply: {
            author: 'Яна Кърнолска – Психолог & Спортен психолог',
            role: 'Собственик',
            date: '20.11.2026',
            text: 'Ана, искрено благодаря за тези топли и трогателни думи! За мен е привилегия и истинско удоволствие да бъда до вас и да ви подкрепям в процеса.'
          }
        },
        {
          id: 'dimitar-apostolov',
          author: 'Димитър Апостолов',
          initial: 'Д',
          avatarColor: 'bg-[#37855c]',
          reviewCount: '4 отзива • 0 снимки',
          rating: 5,
          date: '25.11.2026',
          isNew: true,
          quote: 'Страхотен специалист! Работата с Яна ми донесе много яснота, увереност и реални практически насоки. Изключително коректно и професионално отношение.',
          details: 'Google отзив',
          ownerReply: {
            author: 'Яна Кърнолска – Психолог & Спортен психолог',
            role: 'Собственик',
            date: '25.11.2026',
            text: 'Благодаря сърдечно за доверието и високата оценка, Димитър! Много се радвам, че процесът е донесъл яснота, увереност и конкретни стъпки, които да прилагаш на практика. Пожелавам ти много спокойствие, смелост и успешни резултати занапред!'
          }
        },
        {
          id: 'ivaylo-filipov',
          author: 'Ivaylo Filipov',
          initial: 'I',
          avatarColor: 'bg-[#1976D2]',
          reviewCount: '4 отзива • 0 снимки',
          rating: 5,
          date: '25.11.2026',
          isNew: true,
          quote: 'Като човек, свързан със спорта, търсех специалист, който разбира натиска и мисленето на състезателя. Яна успя да ми помогне да работя с концентрацията, самочувствието и справянето със стреса.',
          details: 'Google отзив',
          ownerReply: {
            author: 'Яна Кърнолска – Психолог & Спортен психолог',
            role: 'Собственик',
            date: '25.11.2026',
            text: 'Благодаря Ви сърдечно за споделения опит и доверието, Ивайло! За мен е важно да работя с мисленето на състезателя по практичен и устойчив начин, за да се превръщат концентрацията, самочувствието и управлението на стреса в реална опора. Пожелавам Ви много успехи и спокойствие в ключовите мигове!'
          }
        }
      ]
    },
    articles: {
      badge: 'БЛОГ & СТАТИИ',
      sectionTitle: 'СТАТИИ И РЕСУРСИ',
      subtitle: 'Практически насоки, психологически прозрения и вдъхновение',
      leadDescription: 'Психологията не е просто наука за трудностите, а компас за по-добър и осъзнат живот. Тук споделям авторски размисли и практични насоки.',
      readArticle: 'ПРОЧЕТИ СТАТИЯТА',
      bottomNote: 'Искате да научите повече по конкретна тема? Запишете си час за индивидуална консултация.',
      showAllArticles: 'ВИЖ ВСИЧКИ СТАТИИ',
      showLessArticles: 'ПО-МАЛКО СТАТИИ',
      items: [
        {
          id: 'navigating-anxiety',
          title: 'Пътят през тревожността: От съпротива към вътрешен мир',
          category: 'Психотерапия & Спокойствие',
          readTime: '4 мин четене',
          date: 'Септември 2026',
          excerpt: 'Защо непрекъснатите опити за контрол хранят безпокойството и как осъзнатото приемане отваря врата към истинско облекчение.',
          image: '/Articles Images/pic1.jpeg',
          quote: 'Тревожността не е признак за слабост или дефект. Тя е вътрешен сигнал, който ни кани да спрем и да се вслушаме в себе си.',
          fullContent: [
            'Всеки от нас се е сблъсквал с онова специфично стягане в гърдите, рояка от натрапчиви мисли за бъдещето и усещането, че губим почва под краката си.',
            'Често първата ни естествена реакция е съпротивата – опитваме се да „изгоним“ тревожните мисли. Парадоксът обаче е, че колкото повече воюваме с тревожността, толкова по-голяма сила ѝ придаваме.',
            'В терапевтичния процес ние се учим на коренно различен подход: да се отнесем с любопитство и доброжелателност към нашите телесни усещания.',
            'Истинската устойчивост не означава никога повече да не се тревожим, а да изградим доверие в собствената си способност да посрещнем неизвестното със спокойствие и яснота.'
          ],
          keyTakeaways: [
            'Разпознаване на телесните тригери още в самото начало',
            'Техники за заземяване (5-4-3-2-1) и диафрагмено дишане',
            'Прекъсване на автоматичния спираловиден вътрешен монолог',
            'Състрадание към себе си вместо самокритика'
          ]
        },
        {
          id: 'boundaries-and-self-worth',
          title: 'Граници и себеуважение: Как да казваме „не“ без вина',
          category: 'Личностно развитие',
          readTime: '5 мин четене',
          date: 'Август 2026',
          excerpt: 'Изкуството да пазим собствената си жизнена енергия и душевен мир, без страх от отхвърляне или конфликт с околните.',
          image: '/Articles Images/pic2.jpeg',
          quote: 'Поставянето на здравословни граници не е стена срещу света. То е врата с ясен ключ към взаимно уважение и автентичност.',
          fullContent: [
            'Колко често ви се случва да кажете „да“ на чужда молба, докато цялото ви същество вика „не“?',
            'Личните граници са невидимата линия, която очертава къде свършвате вие и къде започва другият човек.',
            'Да поставиш граница не означава да бъдеш агресивен или студен. Това е спокоен и зрял акт на себеуважение.',
            'Хората, които истински ви ценят, ще уважат вашите граници.'
          ],
          keyTakeaways: [
            'Как да различим здравословния компромис от саможертвата',
            'Формулиране на ясни и добронамерени откази без оправдания',
            'Справяне с първоначалното чувство за вина',
            'Изграждане на стабилна вътрешна опора и самооценка'
          ]
        },
        {
          id: 'overcoming-burnout',
          title: 'Прегарянето (Бърнаут) в модерния ритъм: Сигнали и възстановяване',
          category: 'Емоционален баланс',
          readTime: '6 мин четене',
          date: 'Юли 2026',
          excerpt: 'Кога умората спира да бъде просто физическа и се превръща в дълбок сигнал за необходимост от цялостно пренареждане на ежедневието.',
          image: '/Articles Images/pic3.jpeg',
          quote: 'Възстановяването от прегаряне не е просто уикенд с повече сън, а смелостта да променим връзката със себе си и своите изисквания.',
          fullContent: [
            'Синдромът на прегаряне не се появява за една нощ. Той е бавен и постепенен процес, при който дългосрочният стрес изчерпва емоционалните, физическите и менталните ни ресурси.',
            'Често първите симптоми остават неразпознати: цинизъм, чувство на безсилие, намалена концентрация и безсъние.',
            'Възстановяването изисква цялостен поглед върху живота: преоценка на вътрешния перфекционизъм и ритуали за грижа към себе си.'
          ],
          keyTakeaways: [
            'Разпознаване на 4-те фази на бърнаут преди критичната точка',
            'Разграничаване между пасивна почивка и истинско презареждане',
            'Работа с вътрешния критик и свръхотговорността',
            'Стратегии за възстановяване на житейската радост и фокус'
          ]
        }
      ]
    },
    footer: {
      followMe: 'СЛЕДВАЙТЕ МЕ',
      copyright: '© 2026 Яна Кърнолска – Психолог. Всички права запазени.',
      privacyPolicy: 'Политика за поверителност',
      adminLogin: 'Вход за психолога',
      adminTitle: 'Вход в панела за управление на статии',
    },
    bookingModal: {
      title: 'Запази час за консултация',
      subtitle: 'Изберете удобна дата и формат за среща или запитване',
      nameLabel: 'Име и фамилия',
      namePlaceholder: 'Иван Иванов',
      phoneLabel: 'Телефон за контакт',
      phonePlaceholder: '088 123 4567',
      emailLabel: 'Имейл адрес',
      emailPlaceholder: 'ivan@example.com',
      serviceLabel: 'Изберете консултация или услуга',
      dateLabel: 'Предпочитана дата',
      timeSlotLabel: 'Удобна част от деня',
      timeSlots: {
        morning: 'Сутрин (09:00 – 12:00)',
        afternoon: 'Обяд / Ранен следобед (12:00 – 16:00)',
        evening: 'Следобед / Вечер (16:00 – 19:00)'
      },
      notesLabel: 'Кратко описание на повода за консултация (по желание)',
      notesPlaceholder: 'Напр. тревожност, бърнаут, състезателна подготовка, екипно обучение...',
      submitButton: 'Потвърди и изпрати заявката',
      submitting: 'Изпращане...',
      closeLabel: 'Затвори',
      validation: {
        nameRequired: 'Моля, въведете вашето име.',
        nameMin: 'Името трябва да съдържа поне 2 символа.',
        phoneRequired: 'Моля, въведете телефон за връзка.',
        phoneInvalid: 'Моля, въведете валиден телефонен номер (поне 7 цифри).',
        emailRequired: 'Моля, въведете валиден имейл адрес.',
        emailInvalid: 'Моля, въведете реален имейл формат (напр. ime@domain.bg).',
        dateRequired: 'Моля, изберете предпочитана дата.',
        datePast: 'Датата не може да бъде в миналото.',
        generalError: 'Възникна грешка при изпращането. Моля, опитайте отново или се обадете директно по телефон.'
      },
      success: {
        title: 'Заявката е изпратена успешно!',
        message: 'Благодаря за доверието. Ще се свържа с вас възможно най-скоро за потвърждение на часа.',
        closeNote: 'Прозорецът ще се затвори автоматично след няколко секунди...'
      }
    },
    serviceModal: {
      badge: 'ПРОГРАМА / УСЛУГА',
      suitableForTitle: 'Подходящо при:',
      durationLabel: 'Продължителност:',
      priceLabel: 'Инвестиция:',
      techniquesTitle: 'Включени спортно-психологически техники:',
      bookButton: 'ЗАПАЗИ ЧАС ЗА ТАЗИ УСЛУГА',
      closeLabel: 'Затвори',
    },
    articleModal: {
      closeLabel: 'Затвори',
      authorAttribution: '– Яна Кърнолска, Психолог',
      keyTakeawaysTitle: 'Основни акценти от статията:',
      ctaHeading: 'Търсите лична психологическа подкрепа?',
      ctaDescription: 'Ако темите от тази статия отразяват ваши лични преживявания, запазете час за консултация.',
      ctaButton: 'Запази час за консултация',
      copyLink: 'Копирай връзката',
      linkCopied: 'Връзката е копирана!',
      shareTooltip: 'Копирай линк към статията',
    },
    seo: {
      defaultTitle: 'Яна Кърнолска | Психолог и Психотерапевт София – Подкрепа. Разбиране. Промяна.',
      defaultDescription: 'Индивидуални консултации, спортна психология, личностно развитие и корпоративни програми от Яна Кърнолска в София и онлайн.',
      locale: 'bg_BG',
      siteName: 'Яна Кърнолска – Психолог София',
    },
    floatingButton: 'Запази час',
    viberChannel: {
      badge: 'Viber общност',
      title: 'Следете най-новото в психологията',
      description: 'Присъединете се към Viber канала за кратки психологически насоки, вдъхновение и нови статии.',
      buttonText: 'Присъедини се във Viber',
      subtext: 'Безплатен достъп • Без спам • Полезни ресурси',
      articlePrompt: 'Хареса ви тази статия? Получавайте нови полезни материали директно във Viber.',
      modalButtonText: 'Към Viber канала',
    },
    officeMap: {
      badge: 'КАБИНЕТ И ЛОКАЦИЯ',
      sectionTitle: 'КАК ДА СТИГНЕТЕ ДО КАБИНЕТА',
      subtitle: 'Уютно и защитено терапевтично пространство в София',
      addressLabel: 'Адрес на кабинета:',
      addressValue: 'ж.к. Белите брези, бл. 14, 1680 София',
      floorInfo: 'Партерен етаж, самостоятелен вход и дискретен достъп',
      transportTitle: 'Удобен достъп:',
      transportInfo: 'Близо до бул. „България“, бул. „Гоце Делчев“ и метростанция „Красно село“',
      hoursLabel: 'Работно време:',
      hoursValue: 'Понеделник – Петък: 09:00 – 19:00 (с предварително записан час)',
      openInGoogleMaps: 'Отвори в Google Maps',
    },
  },
  en: {
    nav: {
      home: 'HOME',
      services: 'SERVICES',
      pricing: 'SERVICES & PRICING',
      about: 'ABOUT',
      articles: 'ARTICLES',
      approach: 'APPROACH',
      testimonials: 'REVIEWS',
      contact: 'CONTACT',
      bookSession: 'BOOK A SESSION',
      menuLabel: 'Menu',
    },
    hero: {
      name: 'Yana Karnolska',
      title: 'PSYCHOLOGIST',
      slogan: 'Support. Understanding. Transformation.',
      description: 'Here you will find a safe space to be heard, understood, and accepted just as you are.',
      descriptionLines: [
        'Here you will find a safe space',
        'to be heard, understood, and',
        'accepted just as you are.',
      ],
      ctaButton: 'BOOK A SESSION',
      imageAlt: 'Yana Karnolska – Psychologist & Psychotherapist Sofia',
    },
    services: {
      sectionTitle: 'SERVICES & PROGRAMS',
      subtitle: 'Personalized approach, psychological resilience and evidence-based methods',
      learnMore: 'LEARN MORE',
      viewAll: 'VIEW ALL PROGRAMS',
      viewLess: 'SHOW LESS',
      tabs: {
        all: 'All',
        individual: 'Personal & Individual',
        sports: 'Sports Psychology',
        business: 'Business & Teams',
        group: 'Groups & Trainings'
      },
      sportsTechniquesTitle: 'CORE SPORTS PSYCHOLOGY TECHNIQUES',
      sportsTechniquesSubtitle: 'Scientifically verified techniques for peak concentration and athletic excellence',
      techniques: SPORTS_TECHNIQUES,
      items: SERVICES_DATA.map(item => ({
        ...item,
        title: item.title, // keep or localized if requested
        shortDescription: item.shortDescription,
        fullDescription: item.fullDescription
      }))
    },
    pricing: {
      sectionTitle: 'SERVICE PRICING',
      subtitle: 'Transparency, professionalism, and individual approach',
      individualTitle: 'Individual & Sports Consultations',
      corporateTitle: 'Corporate Services & Team Trainings',
      allTab: 'All Services',
      individualTab: 'Individual & Sports',
      corporateTab: 'Business & Teams',
      filterIndividual: 'Individual',
      filterSports: 'Sports Psychology',
      filterCouples: 'Couples & Family',
      filterCorporate: 'Business & Teams',
      searchPlaceholder: 'Search service (e.g. sports, couples, stress)...',
      noResultsFound: 'No services found matching the active filters.',
      resetFilters: 'Reset filters',
      backToHome: 'Back to Home',
      durationLabel: 'Duration:',
      formatLabel: 'Format:',
      bookButton: 'BOOK A SESSION',
      inquireButton: 'REQUEST AN OFFER',
      popularBadge: 'RECOMMENDED',
      customOfferText: 'Custom Offer',
      note: 'All individual sessions take place in person at our practice in Sofia (Beli Brezi) or online via confidential video call.',
      previewTag: 'TRANSPARENCY & VALUE',
      previewTitle: 'PRICING & SESSIONS',
      previewSubtitle: 'Clear terms with no hidden fees. Flexible choice between in-person meetings in Sofia or secure online video sessions.',
      viewAllButton: 'VIEW FULL PRICE LIST & FILTERS',
      directBookText: 'Or book a session directly',
      cardFrom: 'from',
      cardIndividualTitle: 'Individual Sessions',
      cardIndividualDesc: 'Personal development, emotional balance, anxiety, confidence, and stress management.',
      cardSportsTitle: 'Sports Psychology',
      cardSportsDesc: 'Mental preparation, pre-competition focus, resilience, and athletic peak performance.',
      cardCorporateTitle: 'Business & Teams',
      cardCorporateDesc: 'Leadership consultations, burnout prevention, and interactive corporate team workshops.',
      items: PRICING_DATA
    },
    about: {
      sectionTitle: 'ABOUT ME',
      paragraphs: [
        'My name is Yana Karnolska, and I am a psychologist dedicated to helping individuals discover themselves, overcome internal hurdles, and live a more conscious, fulfilled life.',
        'I believe every person holds the answers within – sometimes we just need genuine support to uncover them.'
      ],
      extendedBio: 'With over 8 years of professional experience in individual and family counseling, my practice combines humanistic principles, cognitive-behavioral techniques, and a deep focus on personal strengths. In addition to clinical and counseling psychology, I specialize in Sports Psychology – empowering athletes with mental resilience, laser focus, and emotional regulation under pressure.',
      credentials: [
        "Master's Degree in Psychology",
        'Certified Psychotherapist',
        'Specialization: Sports Psychology'
      ],
      ctaButtonMore: 'READ MORE ABOUT ME',
      ctaButtonLess: 'SHOW LESS',
      imageAlt: 'Psychological Practice Yana Karnolska',
    },
    approach: {
      sectionTitle: 'METHODS & WORKING APPROACH',
      subtitle: 'Evidence-based psychological frameworks tailored to your unique goals and context',
      items: [
        {
          id: 'cbt',
          title: 'Cognitive Behavioral Approach (CBT)',
          description: 'Focuses on the interplay between thoughts, feelings, and actions. Reframing unhelpful cognitive patterns unlocks adaptive strategies for coping with stress and anxiety.',
          iconName: 'cbt'
        },
        {
          id: 'growth',
          title: 'Personal Growth & Humanistic Approach',
          description: 'Centers on self-awareness, authentic core values, inner strengths, and human potential to cultivate emotional maturity and confidence.',
          iconName: 'growth'
        },
        {
          id: 'sports',
          title: 'Sports Psychology Approach',
          description: 'Applies validated athletic mental training: focus regulation, self-talk, imagery, stress buffering, and performance routine design.',
          iconName: 'sports'
        },
        {
          id: 'organizational',
          title: 'Socio-Organizational Psychology',
          description: 'Analyzes human behavior, leadership, and team communication within professional environments to boost synergy and employee wellbeing.',
          iconName: 'organizational'
        },
        {
          id: 'systemic',
          title: 'Group Dynamics & Systemic Approach',
          description: 'Examines the individual within relationship systems, addressing communication patterns, roles, boundaries, and interpersonal connections.',
          iconName: 'systemic'
        },
        {
          id: 'psychoeducation',
          title: 'Psychoeducational Framework',
          description: 'Offers scientific, accessible insights into emotions, stress, and behavioral science to build lifelong self-sufficiency.',
          iconName: 'psychoeducation'
        }
      ]
    },
    testimonials: {
      sectionTitle: 'WHAT CLIENTS SAY',
      badge: 'VERIFIED GOOGLE REVIEWS',
      subtitle: 'Authentic shared experiences and reviews from clients on Google',
      googleRatingText: '5.0 Stars on Google • Verified Client Reviews',
      googleReviewButton: 'WRITE A REVIEW ON GOOGLE',
      googleMapsButton: 'VIEW ON GOOGLE MAPS',
      items: [
        {
          id: 'nikola-ivanov',
          author: 'Nikola Ivanov',
          initial: 'N',
          avatarColor: 'bg-[#C2185B]',
          reviewCount: '1 review • 0 photos',
          rating: 5,
          date: '5 days ago',
          isNew: true,
          quote: 'Yana is amazing, intuitive, and remarkably approachable! A wonderful human being and an exceptional psychologist!',
          details: 'Google Review',
          ownerReply: {
            author: 'Yana Karnolska – Psychologist & Sports Psychologist',
            role: 'Owner',
            date: '3 days ago',
            text: 'Nikola, thank you from the bottom of my heart for the wonderful words and trust! I am so glad our work together feels this inspiring and rewarding.'
          }
        },
        {
          id: 'ana-micheva',
          author: 'Ana Micheva',
          initial: 'A',
          avatarColor: 'bg-[#1976D2]',
          reviewCount: '4 reviews • 0 photos',
          rating: 5,
          date: '5 days ago',
          isNew: true,
          quote: 'Recommended from the bottom of my heart! An outstanding lady and a true professional who combines deep expertise, humanity, delicacy, and incredible care. She knows how to create comfort, listen attentively, and inspire calm and confidence. Sessions with her leave you with a sense of support, understanding, and hope. It is clear that this profession is a calling for her, not just a job. Thank you for your care, attention, and professionalism! Deserves the highest rating! 💖',
          details: 'Google Review',
          ownerReply: {
            author: 'Yana Karnolska – Psychologist & Sports Psychologist',
            role: 'Owner',
            date: '3 days ago',
            text: 'Ana, thank you sincerely for these touching and warm words! It is a genuine honor and pleasure to walk this journey together with you.'
          }
        },
        
  {
    "id": "dimitar-apostolov",
    "author": "Dimitar Apostolov",
    "initial": "D",
    "avatarColor": "bg-[#37855c]",
    "reviewCount": "4 reviews • 0 photos",
    "rating": 5,
    "date": "25.11.2026",
    "isNew": true,
    "quote": "Amazing specialist! Working with Yana brought me a lot of clarity, confidence, and real practical guidance. Extremely fair and professional attitude.",
    "details": "Google review",
    "ownerReply": {
      "author": "Yana Karnolska – Psychologist & Sport Psychologist",
      "role": "Owner",
      "date": "25.11.2026",
      "text": "Thank you warmly for your trust and high rating, Dimitar! I am so glad the process has brought clarity, confidence, and concrete steps you can apply in practice. I wish you lots of calm, courage, and successful results ahead!"
    }
  },
  {
    "id": "ivaylo-filipov",
    "author": "Ivaylo Filipov",
    "initial": "I",
    "avatarColor": "bg-[#1976D2]",
    "reviewCount": "4 reviews • 0 photos",
    "rating": 5,
    "date": "25.11.2026",
    "isNew": true,
    "quote": "As someone connected to sports, I was looking for a specialist who understands pressure and an athlete's mindset. Yana helped me work on my concentration, self-confidence, and stress management.",
    "details": "Google review",
    "ownerReply": {
      "author": "Yana Karnolska – Psychologist & Sport Psychologist",
      "role": "Owner",
      "date": "25.11.2026",
      "text": "Thank you warmly for sharing your experience and for your trust, Ivaylo! It is important to me to work with an athlete's mindset in a practical and sustainable way, so that concentration, self-confidence, and stress management turn into real support. I wish you great success and calm in key moments!"
    }
  }

      ]
    },
    articles: {
      badge: 'BLOG & ARTICLES',
      sectionTitle: 'INSIGHTS & RESOURCES',
      subtitle: 'Actionable guidance, psychological perspectives, and inspiration',
      leadDescription: 'Psychology is more than solving difficulties; it is a compass for living a purposeful, conscious life.',
      readArticle: 'READ ARTICLE',
      bottomNote: 'Would you like tailored support on a specific theme? Schedule an individual consultation session.',
      showAllArticles: 'VIEW ALL ARTICLES',
      showLessArticles: 'SHOW LESS',
      items: [
        {
          id: 'navigating-anxiety',
          title: 'Navigating Anxiety: From Resistance to Inner Peace',
          category: 'Psychotherapy & Calm',
          readTime: '4 min read',
          date: 'September 2026',
          excerpt: 'Why continuous attempts to control nourish anxiety, and how mindful acceptance opens the door to genuine relief.',
          image: '/Articles Images/pic1.jpeg',
          quote: 'Anxiety is not a sign of weakness or flaw. It is an internal signal inviting us to pause and listen to ourselves.',
          fullContent: [
            'Everyone encounters that distinct tightness in the chest and racing thoughts about tomorrow.',
            'Often our reflexive response is fighting back – attempting to force anxious thoughts away. Paradoxically, the more we battle anxiety, the stronger it grows.',
            'In therapy, we cultivate a profoundly different posture: approaching physical cues with curiosity and benevolence.',
            'True resilience is not the absence of worry, but growing trust in your innate capacity to meet uncertainty with calm and clarity.'
          ],
          keyTakeaways: [
            'Spotting bodily tension triggers at an early stage',
            'Grounding rituals (5-4-3-2-1 technique) and diaphragmatic breathing',
            'Interrupting spiraling internal monologue',
            'Self-compassion as a replacement for self-criticism'
          ]
        },
        {
          id: 'boundaries-and-self-worth',
          title: 'Boundaries and Self-Worth: Saying "No" Without Guilt',
          category: 'Personal Development',
          readTime: '5 min read',
          date: 'August 2026',
          excerpt: 'The art of protecting vital energy and peace of mind without fearing rejection or interpersonal conflict.',
          image: '/Articles Images/pic2.jpeg',
          quote: 'Setting healthy boundaries is not building a fortress against the world; it is providing a clear key to mutual respect and authenticity.',
          fullContent: [
            'How often do you say "yes" when every ounce of your being whispers "no"?',
            'Personal boundaries are the invisible demarcation establishing where you end and another person begins.',
            'Establishing a boundary is never an act of aggression; it is a calm declaration of self-respect.',
            'Those who truly appreciate you will honor your boundaries.'
          ],
          keyTakeaways: [
            'Distinguishing between healthy compromise and self-sacrifice',
            'Communicating kind yet firm refusals without over-explaining',
            'Navigating initial feelings of guilt with self-compassion',
            'Cultivating grounded self-esteem and emotional autonomy'
          ]
        },
        {
          id: 'overcoming-burnout',
          title: 'Overcoming Burnout in a Fast-Paced World: Signs & Recovery',
          category: 'Emotional Balance',
          readTime: '6 min read',
          date: 'July 2026',
          excerpt: 'When exhaustion ceases to be merely physical and becomes a deep calling to realign daily priorities.',
          image: '/Articles Images/pic3.jpeg',
          quote: 'Recovering from burnout is not simply sleeping longer on weekends; it requires the courage to transform how we relate to ourselves.',
          fullContent: [
            'Burnout syndrome does not happen overnight. It is a progressive accumulation of prolonged stress that gradually depletes our reserves.',
            'Early signs often go dismissed: cynicism, feeling helpless, diminished focus, and insomnia.',
            'True recovery demands a holistic view: evaluating internal perfectionism and weaving daily rituals of restorative care.'
          ],
          keyTakeaways: [
            'Recognizing the 4 stages of burnout before reaching a crisis',
            'Differentiating passive downtime from true restorative rejuvenation',
            'Softening internal perfectionism and hyper-responsibility',
            'Tangible strategies to restore vitality, focus, and joy'
          ]
        }
      ]
    },
    footer: {
      followMe: 'FOLLOW ME',
      copyright: '© 2026 Yana Karnolska – Psychologist. All rights reserved.',
      privacyPolicy: 'Privacy Policy',
      adminLogin: 'Psychologist Login',
      adminTitle: 'Access article management portal',
    },
    bookingModal: {
      title: 'Book a Consultation',
      subtitle: 'Select a convenient date and format for psychological support',
      nameLabel: 'Full Name',
      namePlaceholder: 'Jane Doe',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+359 88 123 4567',
      emailLabel: 'Email Address',
      emailPlaceholder: 'jane@example.com',
      serviceLabel: 'Select Consultation or Service',
      dateLabel: 'Preferred Date',
      timeSlotLabel: 'Preferred Time Slot',
      timeSlots: {
        morning: 'Morning (09:00 – 12:00)',
        afternoon: 'Afternoon (12:00 – 16:00)',
        evening: 'Late Afternoon / Evening (16:00 – 19:00)'
      },
      notesLabel: 'Briefly describe what you would like to focus on (optional)',
      notesPlaceholder: 'E.g., anxiety at work, sports mental prep, team training...',
      submitButton: 'Confirm & Send Request',
      submitting: 'Sending...',
      closeLabel: 'Close',
      validation: {
        nameRequired: 'Please enter your full name.',
        nameMin: 'Name must be at least 2 characters long.',
        phoneRequired: 'Please enter a contact phone number.',
        phoneInvalid: 'Please enter a valid phone number (at least 7 digits).',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address (e.g. name@domain.com).',
        dateRequired: 'Please select a preferred consultation date.',
        datePast: 'Please choose today or a future date.',
        generalError: 'An unexpected error occurred while sending your request. Please try again or reach out by phone.'
      },
      success: {
        title: 'Request Sent Successfully!',
        message: 'Thank you for your trust. I will reach out shortly to confirm your session date and details.',
        closeNote: 'This window will close automatically in a few seconds...'
      }
    },
    serviceModal: {
      badge: 'PROGRAM / SERVICE',
      suitableForTitle: 'Recommended for:',
      durationLabel: 'Session duration:',
      priceLabel: 'Investment:',
      techniquesTitle: 'Included sports psychology techniques:',
      bookButton: 'BOOK THIS SERVICE',
      closeLabel: 'Close',
    },
    articleModal: {
      closeLabel: 'Close',
      authorAttribution: '– Yana Karnolska, Psychologist',
      keyTakeawaysTitle: 'Actionable Insights & Key Takeaways:',
      ctaHeading: 'Need Personal Psychological Support?',
      ctaDescription: 'If the topics in this article resonate with your personal journey, you can schedule an individual consultation session.',
      ctaButton: 'Book a Consultation',
      copyLink: 'Copy link',
      linkCopied: 'Link copied!',
      shareTooltip: 'Copy link to article',
    },
    seo: {
      defaultTitle: 'Yana Karnolska | Psychologist & Psychotherapist Sofia – Support. Understanding. Transformation.',
      defaultDescription: 'Individual therapy, sports psychology, personal development, and corporate programs with Yana Karnolska. Safe therapeutic space in Sofia and online.',
      locale: 'en_US',
      siteName: 'Yana Karnolska – Psychologist & Psychotherapist',
    },
    floatingButton: 'Book a Session',
    viberChannel: {
      badge: 'Viber Community',
      title: 'Follow the latest in psychology',
      description: 'Join our Viber channel for concise psychological insights, practical guidance, inspiration, and early access to new articles.',
      buttonText: 'Join on Viber',
      subtext: 'Free access • No spam • Valuable psychological resources',
      articlePrompt: 'Enjoyed this article? Receive new psychology insights and articles directly on Viber.',
      modalButtonText: 'Join Viber Channel',
    },
    officeMap: {
      badge: 'OFFICE LOCATION',
      sectionTitle: 'HOW TO FIND THE PRACTICE',
      subtitle: 'A welcoming and confidential therapeutic space in Sofia',
      addressLabel: 'Office address:',
      addressValue: 'Beli Brezi, bl. 14, 1680 Sofia, Bulgaria',
      floorInfo: 'Ground floor, private and discreet entrance',
      transportTitle: 'Convenient access:',
      transportInfo: 'Close to Bulgaria Blvd, Gotse Delchev Blvd, and Krasno Selo metro station',
      hoursLabel: 'Working hours:',
      hoursValue: 'Monday – Friday: 09:00 – 19:00 (by appointment)',
      openInGoogleMaps: 'Open in Google Maps',
    },
  }
};
