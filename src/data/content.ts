export interface ServiceItem {
  id: string;
  category: 'individual' | 'business' | 'sports' | 'group';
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

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  details?: string;
}

export interface ApproachItem {
  id: string;
  title: string;
  description: string;
  iconName: 'cbt' | 'growth' | 'sports' | 'organizational' | 'systemic' | 'psychoeducation' | 'heart' | 'leaf' | 'shield';
}

export interface SportTechniqueItem {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
}

export interface PricingItem {
  id: string;
  title: string;
  titleEn: string;
  duration?: string;
  durationEn?: string;
  format?: string;
  formatEn?: string;
  price: string;
  description?: string;
  descriptionEn?: string;
  popular?: boolean;
  category: 'individual' | 'corporate';
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  quote?: string;
  fullContent?: string[];
  keyTakeaways?: string[];
  createdAt?: string;

  // English translation fields
  titleEn?: string;
  categoryEn?: string;
  readTimeEn?: string;
  dateEn?: string;
  excerptEn?: string;
  quoteEn?: string;
  fullContentEn?: string[];
  keyTakeawaysEn?: string[];
}

export const HERO_DATA = {
  name: "Яна Кърнолска",
  title: "ПСИХОЛОГ",
  slogan: "Подкрепа. Разбиране. Промяна.",
  description: "Тук ще намерите пространство, в което да бъдете чути, разбрани и приети такива, каквито сте.",
  ctaButton: "ЗАПАЗИ ЧАС",
  image: "/hero-portrait.jpg"
};

export const SPORTS_TECHNIQUES: SportTechniqueItem[] = [
  {
    id: "goal-setting",
    name: "Goal Setting",
    nameEn: "Goal Setting",
    description: "Поставяне и структуриране на ясни, измерими и мотивиращи спортни цели.",
    descriptionEn: "Structuring clear, measurable and motivating athletic goals."
  },
  {
    id: "imagery",
    name: "Imagery / Mental Imagery",
    nameEn: "Imagery / Mental Imagery",
    description: "Ментална визуализация на движения, състезателни ситуации и успешно представяне.",
    descriptionEn: "Mental visualization of technique, competitive scenarios and peak performance."
  },
  {
    id: "self-talk",
    name: "Self-talk",
    nameEn: "Self-talk",
    description: "Работа с вътрешния диалог, пренастройване на мисловните модели и саморегулация.",
    descriptionEn: "Managing internal dialogue, cognitive restructuring and emotional self-regulation."
  },
  {
    id: "relaxation-breathing",
    name: "Relaxation & Breathing",
    nameEn: "Relaxation & Breathing",
    description: "Техники за регулиране на предсъстезателното напрежение, възбудата и стреса.",
    descriptionEn: "Techniques for controlling pre-competition arousal, muscle tension and stress."
  },
  {
    id: "attention-control",
    name: "Attention Control",
    nameEn: "Attention Control",
    description: "Управление на фокуса, изолиране на разсейващите фактори и поддържане на концентрация.",
    descriptionEn: "Focus management, blocking external distractions and sustaining concentration."
  },
  {
    id: "performance-routines",
    name: "Performance Routines",
    nameEn: "Performance Routines",
    description: "Изграждане на стабилни психологически ритуали преди и по време на старт или състезание.",
    descriptionEn: "Designing dependable psychological routines before and during competition."
  }
];

export const PRICING_DATA: PricingItem[] = [
  {
    id: "individual-consultation",
    title: "Индивидуална психологическа консултация",
    titleEn: "Individual Psychological Consultation",
    duration: "50 минути",
    durationEn: "50 minutes",
    format: "Присъствено или онлайн",
    formatEn: "In-person or online",
    price: "45 €",
    description: "Лична работа за разбиране на преживяванията, вътрешен баланс и стратегии за справяне.",
    descriptionEn: "Personal session for self-understanding, emotional balance and effective coping strategies.",
    popular: true,
    category: "individual"
  },
  {
    id: "personal-growth-consultation",
    title: "Консултация за личностно развитие",
    titleEn: "Personal Development Consultation",
    duration: "50 минути",
    durationEn: "50 minutes",
    format: "Присъствено или онлайн",
    formatEn: "In-person or online",
    price: "45 €",
    description: "Откриване на личните ценности, увереност, силни страни и житейска посока.",
    descriptionEn: "Uncovering core values, confidence, personal strengths and life direction.",
    category: "individual"
  },
  {
    id: "sports-consultation",
    title: "Спортно-психологическа консултация",
    titleEn: "Sports Psychology Consultation",
    duration: "50–60 минути",
    durationEn: "50–60 minutes",
    format: "Присъствено или онлайн",
    formatEn: "In-person or online",
    price: "50 €",
    description: "Психологическа подготовка, състезателна тревожност, концентрация и ментална устойчивост.",
    descriptionEn: "Mental preparation, competitive anxiety, focus and athletic resilience.",
    popular: true,
    category: "individual"
  },
  {
    id: "business-consultation",
    title: "Професионални и бизнес предизвикателства",
    titleEn: "Professional & Business Consultation",
    duration: "60 минути",
    durationEn: "60 minutes",
    format: "Присъствено или онлайн",
    formatEn: "In-person or online",
    price: "60 €",
    description: "Подкрепа при управленски решения, кариерни преходи, бърнаут и професионален стрес.",
    descriptionEn: "Support for managerial choices, career transitions, burnout and workplace stress.",
    category: "individual"
  },
  {
    id: "couples-consultation",
    title: "Консултация за двойки",
    titleEn: "Couples Consultation",
    duration: "75–90 минути",
    durationEn: "75–90 minutes",
    format: "Присъствено или онлайн",
    formatEn: "In-person or online",
    price: "80 €",
    description: "Подобряване на комуникацията, възстановяване на доверието и преодоляване на кризи.",
    descriptionEn: "Improving communication, rebuilding emotional trust and resolving relationship crises.",
    category: "individual"
  },
  {
    id: "group-programs",
    title: "Групови психологически програми",
    titleEn: "Group Psychological Programs",
    duration: "По график на модула",
    durationEn: "Per module schedule",
    format: "Групов формат",
    formatEn: "Group format",
    price: "от 25 €",
    description: "Групи за личностно развитие, „Уверена жена“, емоционална интелигентност и др.",
    descriptionEn: "Personal growth groups, 'Confident Woman', emotional intelligence and more.",
    category: "individual"
  },

  // Corporate
  {
    id: "corp-employee",
    title: "Индивидуална консултация със служител",
    titleEn: "Individual Employee Consultation",
    duration: "50 минути",
    durationEn: "50 minutes",
    format: "В офис или онлайн",
    formatEn: "On-site or online",
    price: "50 €",
    description: "Подкрепа за благополучието, управление на работния стрес и превенция на бърнаут.",
    descriptionEn: "Wellbeing support, workplace stress management and burnout prevention.",
    category: "corporate"
  },
  {
    id: "corp-manager",
    title: "Консултация с мениджър / лидер",
    titleEn: "Manager / Leadership Consultation",
    duration: "60 минути",
    durationEn: "60 minutes",
    format: "Присъствено или онлайн",
    formatEn: "In-person or online",
    price: "60 €",
    description: "Лидерска идентичност, управление на конфликти, делегиране и вземане на решения под стрес.",
    descriptionEn: "Leadership identity, conflict resolution, delegation and decision-making under pressure.",
    category: "corporate"
  },
  {
    id: "corp-seminar",
    title: "Психологически семинар",
    titleEn: "Psychological Seminar",
    duration: "до 2 часа",
    durationEn: "up to 2 hours",
    format: "Присъствено или интерактивен уебинар",
    formatEn: "In-person or interactive webinar",
    price: "250 € – 400 €",
    description: "Тематични интерактивни семинари: стрес, емоционална интелигентност, мотивация и комуникация.",
    descriptionEn: "Thematic seminars: stress mastery, emotional intelligence, team motivation and communication.",
    category: "corporate"
  },
  {
    id: "corp-team-training",
    title: "Обучение на екип",
    titleEn: "Team Training Program",
    duration: "Полудневно / целодневно",
    durationEn: "Half-day / full-day",
    format: "Индивидуално структурирано",
    formatEn: "Custom structured",
    price: "от 400 €",
    description: "Практически тренинг за екипна ефективност, сплотеност, доверие и конструктивна обратна връзка.",
    descriptionEn: "Hands-on training for team synergy, cohesion, psychological safety and feedback.",
    category: "corporate"
  },
  {
    id: "corp-diagnostics",
    title: "Организационна диагностика",
    titleEn: "Organizational Diagnostics",
    duration: "Според обхвата",
    durationEn: "Scope-dependent",
    format: "Комплексно изследване",
    formatEn: "Comprehensive assessment",
    price: "По оферта",
    description: "Анализ на психологическия климат, нивата на стрес, ангажираността и груповата динамика.",
    descriptionEn: "In-depth analysis of workplace climate, stress indicators, engagement and group dynamics.",
    category: "corporate"
  },
  {
    id: "corp-teambuilding",
    title: "Тиймбилдинг с психологическа програма",
    titleEn: "Teambuilding with Psychological Program",
    duration: "Според събитието",
    durationEn: "Custom duration",
    format: "Изнесено или в компанията",
    formatEn: "Off-site or on-site",
    price: "По оферта",
    description: "Съчетание от преживелищно учене, екипни предизвикателства и дълбоко психологическо сближаване.",
    descriptionEn: "Blend of experiential learning, collaborative team challenges and psychological bonding.",
    category: "corporate"
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  // 1. Индивидуално консултиране
  {
    id: "individual-counseling",
    category: "individual",
    title: "Индивидуално психологическо консултиране",
    subtitle: "Лично пространство за разбиране, ресурси и растеж",
    image: "/services/service-individual.webp",
    shortDescription: "Индивидуална работа, насочена към разбиране на личните преживявания, емоции, трудности и поведенчески модели.",
    fullDescription: "Индивидуалната консултация подпомага осъзнаването, откриването на вътрешни ресурси и изграждането на по-ефективни стратегии за справяне с житейски предизвикателства. В защитена и конфиденциална среда работим за възстановяване на вътрешния мир и баланс.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Тревожност, стрес и вътрешно напрежение",
      "Несигурност и житейски кръстопътища",
      "Повтарящи се неефективни поведенчески модели",
      "Търсене на баланс и яснота"
    ]
  },
  // 2. Личностно развитие
  {
    id: "personal-development",
    category: "individual",
    title: "Личностно развитие и себепознание",
    subtitle: "Откриване на ценностите, силните страни и потенциала",
    image: "/services/service-individual.webp",
    shortDescription: "Програма, насочена към откриване на личните ценности, силни страни, потребности и автентичен потенциал.",
    fullDescription: "Подпомага изграждането на увереност, ясни житейски цели и по-добра връзка със себе си. Чрез структуриран процес преминавате от състояние на лутане към автентичен и целенасочен начин на живот.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Изясняване на лични ценности и приоритети",
      "Поставяне на мотивиращи дългосрочни цели",
      "Преодоляване на навици за отлагане (прокрастинация)",
      "Разгръщане на автентичния вътрешен потенциал"
    ]
  },
  // 3. Самооценка и увереност
  {
    id: "self-esteem",
    category: "individual",
    title: "Самооценка и увереност",
    subtitle: "Преодоляване на вътрешния критик и изграждане на себеуважение",
    image: "/services/service-individual.webp",
    shortDescription: "Работа върху представата за себе си, вътрешната критика, чувството за лична стойност и увереността при вземане на решения.",
    fullDescription: "Фокусът е върху развиване на стабилно самоуважение, приемане на собствената индивидуалност и освобождаване от постоянното търсене на чуждо одобрение.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Хронично чувство за недостатъчност и синдром на самозванеца",
      "Зависимост от мнението и оценката на околните",
      "Колебливост и страх от вземане на решения",
      "Прекомерна самокритичност и перфекционизъм"
    ]
  },
  // 4. Емоционална интелигентност
  {
    id: "emotional-intelligence",
    category: "individual",
    title: "Емоционална интелигентност",
    subtitle: "Осъзнаване, разбиране и регулиране на емоциите",
    image: "/services/service-individual.webp",
    shortDescription: "Развитие на умения за разпознаване, разбиране и регулиране на собствените емоции, както и на емоциите на другите.",
    fullDescription: "Фокус върху емоционалната осъзнатост, емпатията и ефективната междуличностна комуникация за по-уравновесени ежедневни реакции и здрави взаимоотношения.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Трудности при овладяване на силни емоционални изблици",
      "Потискане на емоции и психосоматични оплаквания",
      "Развитие на емпатия и задълбочаване на комуникацията",
      "Повишаване на социалната сензитивност"
    ]
  },
  // 5. Управление на стреса и тревожността
  {
    id: "stress-anxiety",
    category: "individual",
    title: "Управление на стреса и тревожността",
    subtitle: "Ефективни техники за спокойствие и душевен комфорт",
    image: "/services/service-individual.webp",
    shortDescription: "Програма за разпознаване на източниците на стрес, разбиране на личните реакции и изграждане на устойчиви стратегии.",
    fullDescription: "Включва когнитивно преструктуриране, дихателни и релаксационни техники, емоционална регулация и изграждане на дългосрочна психологическа устойчивост.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Паник атаки, безпокойство и генерализирана тревожност",
      "Хронично физическо и нервно напрежение",
      "Трудности със съня и натрапчиви тревожни мисли",
      "Усещане за загуба на контрол в ежедневието"
    ]
  },
  // 6. Психологическа устойчивост
  {
    id: "psychological-resilience",
    category: "individual",
    title: "Психологическа устойчивост",
    subtitle: "Адаптивност и вътрешна опора при промени и изпитания",
    image: "/services/service-individual.webp",
    shortDescription: "Развитие на способността за адаптация при трудности, промени, неуспехи и динамични житейски предизвикателства.",
    fullDescription: "Работи се върху активиране на личните ресурси, гъвкаво мислене, саморегулация и бързо възстановяване след стресови и кризисни житейски събития.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Внезапни житейски промени и несигурност",
      "Преодоляване на разочарования и неуспехи",
      "Изграждане на ментална устойчивост и увереност",
      "Психологическо възстановяване след стрес"
    ]
  },
  // 7. Психология на взаимоотношенията & Двойки
  {
    id: "relationships",
    category: "individual",
    title: "Психология на взаимоотношенията",
    subtitle: "Здравословни граници, близост и осъзнато партньорство",
    image: "/services/service-couples.webp",
    shortDescription: "Изследване на моделите в личните отношения, комуникацията, емоционалните потребности и границите.",
    fullDescription: "Подпомага изграждането на по-здравословни, осъзнати и удовлетворяващи взаимоотношения. Приложимо както индивидуално, така и като специализирана консултация за двойки.",
    duration: "50–90 минути",
    price: "45 € – 80 €",
    suitableFor: [
      "Чести конфликти и нарушено доверие във връзката",
      "Трудности в споделянето на емоционалните нужди",
      "Повтарящи се деструктивни партньорски модели",
      "Консултация за двойки (75–90 мин · 80 €)"
    ]
  },
  // 8. Раздяла и житейски кризи
  {
    id: "life-crises",
    category: "individual",
    title: "Подкрепа при раздяла и житейски кризи",
    subtitle: "Емоционално възстановяване и нова житейска перспектива",
    image: "/services/service-individual.webp",
    shortDescription: "Подкрепа при емоционално трудни периоди, загуби, раздяла, житейски обрати и несигурност.",
    fullDescription: "Фокус върху приемането на преживяванията, преработка на скръбта, възстановяване на личния баланс и уверено изграждане на нова житейска перспектива.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Раздяла, развод или загуба на близък човек",
      "Загуба на житейска посока и екзистенциални кризи",
      "Внезапни промени в семейната или социалната среда",
      "Преодоляване на травматични преживявания"
    ]
  },
  // 9. Лични граници и емоционална независимост
  {
    id: "boundaries",
    category: "individual",
    title: "Лични граници и емоционална независимост",
    subtitle: "Умението да отстояваме себе си спокойно и без чувство за вина",
    image: "/services/service-individual.webp",
    shortDescription: "Работа върху разпознаването на личните потребности, поставянето на граници и отстояването на решения.",
    fullDescription: "Развиване на способността да казваме „не“ с добронамереност и категоричност, освобождаване от чувството за вина и изграждане на емоционална автономност.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Страх от разочароване на околните и отхвърляне",
      "Трудност при казване на „не“ в личен и служебен план",
      "Усещане, че другите злоупотребяват с добротата ви",
      "Изграждане на здравословна емоционална автономия"
    ]
  },
  // 10. Психологическо консултиране на жени
  {
    id: "women-counseling",
    category: "individual",
    title: "Психологическо консултиране на жени",
    subtitle: "Женска идентичност, самооценка и житейски преходи",
    image: "/services/service-individual.webp",
    shortDescription: "Програма, насочена към женската идентичност, личностното развитие, самооценката и житейските роли.",
    fullDescription: "Създава подкрепящо пространство за осъзнаване на личните потребности, балансиране на социалните роли (майка, партньор, професионалист), преодоляване на трудности и изграждане на увереност.",
    duration: "50 минути",
    price: "45 €",
    suitableFor: [
      "Баланс между кариера, семейство и лично време",
      "Следродилна адаптация и промени в идентичността",
      "Преодоляване на чувство за вина и перфекционизъм",
      "Връзка с женската енергия, интуиция и вътрешна сила"
    ]
  },
  // 11. Психология на професионалното развитие
  {
    id: "career-development",
    category: "individual",
    title: "Психология на професионалното развитие",
    subtitle: "Кариерна ориентация, мотивация и реализация",
    image: "/services/service-individual.webp",
    shortDescription: "Подкрепа при кариерни промени, професионални решения, загуба на мотивация и конфликти на работното място.",
    fullDescription: "Фокус върху професионалната идентичност, идентифициране на преносими умения, откриване на вътрешни ресурси и реализиране на автентичния кариерен потенциал.",
    duration: "60 минути",
    price: "60 €",
    suitableFor: [
      "Желание за смяна на професионалната сфера",
      "Загуба на смисъл и мотивация в текущата работа",
      "Подготовка за интервюта и преговори за кариерно израстване",
      "Управление на стреса при високи професионални изисквания"
    ]
  },
  // 12. Професионално прегаряне (Burnout)
  {
    id: "burnout",
    category: "individual",
    title: "Професионално прегаряне (Burnout)",
    subtitle: "Възстановяване на жизнената енергия и баланса",
    image: "/services/service-individual.webp",
    shortDescription: "Работа върху признаците на хронично напрежение, емоционално изтощение и загуба на мотивация.",
    fullDescription: "Програмата подпомага възстановяването на баланса, поставянето на твърди лични граници на работното място и изграждането на устойчиви навици за справяне с професионалния стрес.",
    duration: "50–60 минути",
    price: "45 € – 60 €",
    suitableFor: [
      "Хронична умора, която не се повлиява от почивка",
      "Цинизъм, апатия и дистанцираност от работата",
      "Понижена продуктивност и трудна концентрация",
      "Изграждане на цялостен план за превенция и възстановяване"
    ]
  },

  // --- СПОРТНА ПСИХОЛОГИЯ (21 - 27) ---
  {
    id: "sports-prep",
    category: "sports",
    title: "Психологическа подготовка на спортисти",
    subtitle: "Оптимизиране на менталната готовност за пиково представяне",
    image: "/services/service-individual.webp",
    shortDescription: "Индивидуална работа върху психическите аспекти на спортното представяне: мотивация, концентрация и цели.",
    fullDescription: "Цялостна система за изграждане на шампионска нагласа. Включва структуриране на спортни цели, устойчивост при натоварвания и интеграция на специализирани ментални техники.",
    duration: "50–60 минути",
    price: "50 €",
    suitableFor: [
      "Професионални спортисти и млади таланти",
      "Подготовка за важни състезания и първенства",
      "Преодоляване на психологически бариери и блокажи",
      "Постигане на максимална стабилност под напрежение"
    ],
    techniques: ["Goal Setting", "Imagery", "Self-talk", "Performance Routines"]
  },
  {
    id: "competition-anxiety",
    category: "sports",
    title: "Състезателна тревожност и стартов стрес",
    subtitle: "Превръщане на адреналина в съюзник на успеха",
    image: "/services/service-individual.webp",
    shortDescription: "Развитие на умения за управление на напрежението преди и по време на състезание.",
    fullDescription: "Работа върху контрол на мислите, емоционална регулация, заземяване и поддържане на непоколебима увереност в решаващите секунди на състезанието.",
    duration: "50–60 минути",
    price: "50 €",
    suitableFor: [
      "Стягане, страх от грешки и „прегаряне“ преди старт",
      "Парализиращо вълнение и нарушен сън преди турнири",
      "Разлика между отлично представяне на тренировка и спад на състезание",
      "Овладяване на дишането и физиологичния пулс"
    ],
    techniques: ["Relaxation & Breathing", "Self-talk", "Attention Control"]
  },
  {
    id: "sports-resilience",
    category: "sports",
    title: "Психическа устойчивост в спорта",
    subtitle: "Справяне с натиск, критика, контузии и неуспехи",
    image: "/services/service-individual.webp",
    shortDescription: "Изграждане на способности за справяне с натиск, неуспех, критика, контузии и трудни състезателни ситуации.",
    fullDescription: "Подпомага бързото пренастройване по време на игра, възстановяване на вярата в собствените сили след травма и трансформиране на грешките в ценен опит.",
    duration: "50–60 минути",
    price: "50 €",
    suitableFor: [
      "Възстановяване на увереността след тежки контузии",
      "Преодоляване на болезнени загуби и спадове във формата",
      "Справяне с високи очаквания от публика, медии и треньори",
      "Изграждане на непоклатима ментална твърдост"
    ],
    techniques: ["Self-talk", "Imagery", "Goal Setting"]
  },
  {
    id: "sports-motivation",
    category: "sports",
    title: "Мотивация и спортни цели",
    subtitle: "Вътрешна мотивация, дисциплина и дългосрочно постоянство",
    image: "/services/service-individual.webp",
    shortDescription: "Работа върху вътрешната и външната мотивация, дисциплината, постоянството и поставянето на реалистични цели.",
    fullDescription: "Подпомага устойчивото израстване на спортиста, поддържане на огъня по време на тежки подготвителни лагери и ясно структуриране на пътя към върха.",
    duration: "50–60 минути",
    price: "50 €",
    suitableFor: [
      "Загуба на желание за тренировки и състезателен глад",
      "Преминаване през период на застой (плато)",
      "Баланс между спорт, образование и личен живот",
      "Формулиране на краткосрочни и дългосрочни спортни цели"
    ],
    techniques: ["Goal Setting", "Performance Routines"]
  },
  {
    id: "concentration-focus",
    category: "sports",
    title: "Концентрация и внимание в спорта",
    subtitle: "Фокус в ключовите моменти и блокиране на разсейването",
    image: "/services/service-individual.webp",
    shortDescription: "Развитие на умения за фокусиране, управление на разсейващите фактори и поддържане на вниманието.",
    fullDescription: "Обучение за задържане на вниманието в ключови моменти от състезанието, бързо превключване на фокуса и запазване на бистър ум независимо от провокации или външен шум.",
    duration: "50–60 минути",
    price: "50 €",
    suitableFor: [
      "Лесно разсейване от съдии, публика или съперници",
      "Загуба на концентрация в края на срещата",
      "Бързо възстановяване на фокуса след допусната неточност",
      "Специфични спортове, изискващи секунда на абсолютен фокус"
    ],
    techniques: ["Attention Control", "Imagery", "Performance Routines"]
  },
  {
    id: "sports-team",
    category: "sports",
    title: "Психология на спортния отбор",
    subtitle: "Сплотеност, взаимно доверие, лидерство и отборен дух",
    image: "/services/service-couples.webp",
    shortDescription: "Работа върху сплотеността, комуникацията, доверието, лидерството и груповата динамика в отбора.",
    fullDescription: "Програмата подпомага изграждането на ефективни, психологически устойчиви и сплотени отбори, способни да постигат общите си цели в условия на високо напрежение.",
    duration: "По запитване",
    price: "По индивидуална оферта",
    suitableFor: [
      "Конфликти и разединение в спортния колектив",
      "Изграждане на отборна култура и победен дух",
      "Интегриране на нови състезатели в състава",
      "Синхрон между състезатели и треньорски щаб"
    ]
  },
  {
    id: "coaches-counseling",
    category: "sports",
    title: "Психологическо консултиране на треньори",
    subtitle: "Лидерство, управление на екипи и превенция на напрежението",
    image: "/services/service-individual.webp",
    shortDescription: "Подкрепа за треньори при управление на състезатели, мотивация, комуникация и справяне със стреса.",
    fullDescription: "Треньорите носят огромна отговорност за резултатите и психиката на състезателите. Консултацията подпомага лидерския стил, педагогическия подход и опазването на личния баланс.",
    duration: "60 минути",
    price: "50 € – 60 €",
    suitableFor: [
      "Ефективна педагогическа и мотивационна комуникация със спортисти",
      "Работа с трудни характери и индивидуални различия",
      "Справяне със стреса от резултатите и очакванията на ръководството",
      "Превенция на емоционалното изтощение на треньора"
    ]
  },

  // --- БИЗНЕС И ОРГАНИЗАЦИОННА ПСИХОЛОГИЯ (13 - 20) ---
  {
    id: "entrepreneurs-counseling",
    category: "business",
    title: "Психологическо консултиране на предприемачи",
    subtitle: "Управленски предизвикателства, несигурност и лидерска издръжливост",
    image: "/services/service-individual.webp",
    shortDescription: "Подкрепа при управленски предизвикателства, вземане на решения, стрес, несигурност и голяма отговорност.",
    fullDescription: "Работа върху лидерската идентичност, мотивацията, устойчивостта и баланса между бизнес ангажиментите и личния живот в условия на висок риск.",
    duration: "60 минути",
    price: "60 €",
    suitableFor: [
      "Стрес от финансова несигурност и бързи промени",
      "Трудни управленски решения и усещане за самота на върха",
      "Преодоляване на блокажи при мащабиране на бизнеса",
      "Предотвратяване на бърнаут при основатели"
    ]
  },
  {
    id: "leadership-skills",
    category: "business",
    title: "Лидерство и управленски умения",
    subtitle: "Емоционална интелигентност, доверие и автентично влияние",
    image: "/services/service-individual.webp",
    shortDescription: "Развитие на психологическите компетенции на лидера: комуникация, делегиране и управление на конфликти.",
    fullDescription: "Фокус върху изграждане на доверие в екипа, развиване на емоционална интелигентност, вдъхновяващо влияние и конструктивна обратна връзка.",
    duration: "60 минути",
    price: "60 €",
    suitableFor: [
      "Новоназначени мениджъри и изграждане на авторитет",
      "Трудности при делегиране и микромениджмънт",
      "Мотивиране на разнороден или отдалечен екип",
      "Управление на промени в компанията"
    ]
  },
  {
    id: "effective-communication",
    category: "business",
    title: "Ефективна комуникация",
    subtitle: "Асертивност, активно слушане и конструктивна обратна връзка",
    image: "/services/service-individual.webp",
    shortDescription: "Развитие на умения за активно слушане, конструктивна обратна връзка, асертивност и ясно изразяване.",
    fullDescription: "Подпомага по-доброто взаимодействие в личната и професионалната среда, избягване на недоразумения и създаване на открит диалог.",
    duration: "50–60 минути",
    price: "50 € – 60 €",
    suitableFor: [
      "Пасивно-агресивни или отбранителни комуникационни модели",
      "Даване и приемане на трудна обратна връзка",
      "Уверено презентиране и водене на бизнес преговори",
      "Подобряване на ежедневния диалог в офиса"
    ]
  },
  {
    id: "conflict-management",
    category: "business",
    title: "Управление на конфликти",
    subtitle: "Конструктивно разрешаване на различията и взаимно уважение",
    image: "/services/service-couples.webp",
    shortDescription: "Разбиране на причините за конфликтите, комуникационните модели и емоционалните реакции.",
    fullDescription: "Работа върху конструктивното разрешаване на различията, медиация на напрежението и намиране на взаимно приемливи дългосрочни решения.",
    duration: "60 минути / Семинар",
    price: "60 € / По оферта",
    suitableFor: [
      "Междуличностни търкания в екипа",
      "Конфликти между отдели или мениджмънт и служители",
      "Страх от открит спор и натрупване на скрито недоволство",
      "Изграждане на процедури за конструктивен диалог"
    ]
  },
  {
    id: "motivation-productivity",
    category: "business",
    title: "Мотивация и продуктивност",
    subtitle: "Устойчиви навици, фокус и преодоляване на бариерите",
    image: "/services/service-individual.webp",
    shortDescription: "Изследване на индивидуалните мотивационни фактори, целите, навиците и бариерите пред ефективността.",
    fullDescription: "Подпомага изграждането на устойчиви стратегии за постигане на високи лични и професионални резултати без изтощение.",
    duration: "50–60 минути",
    price: "45 € – 60 €",
    suitableFor: [
      "Спад в работния тонус и хронична прокрастинация",
      "Неясно разпределени приоритети и разпиляване на енергията",
      "Намиране на вътрешна мотивация отвъд материалните стимули",
      "Оптимизиране на личните работни процеси"
    ]
  },
  {
    id: "team-psychology",
    category: "business",
    title: "Психология на екипите",
    subtitle: "Групова динамика, психологческа сигурност и общи цели",
    image: "/services/service-online.webp",
    shortDescription: "Работа върху груповата динамика, доверието, комуникацията, ролите, сплотеността и съвместния успех.",
    fullDescription: "Подходяща за екипи, организации и работни групи, които се стремят към висока синергия, взаимна подкрепа и безупречна екипна култура.",
    duration: "Обучение / Програма",
    price: "от 400 €",
    suitableFor: [
      "Формиране на нови проектни екипи",
      "Повишаване на психологическата безопасност в колектива",
      "Изясняване на неформалните роли и отговорности",
      "Сплотяване на отдалечени или хибридни екипи"
    ]
  },
  {
    id: "org-climate",
    category: "business",
    title: "Организационен климат и благополучие",
    subtitle: "Диагностика и подобрение на корпоративната работна среда",
    image: "/services/service-online.webp",
    shortDescription: "Анализ на психологическите фактори в работната среда, удовлетвореността и взаимоотношенията.",
    fullDescription: "Цялостен диагностичен и консултативен процес, насочен към подобряване на организационния климат, намаляване на текучеството и повишаване на ангажираността.",
    duration: "Проектен обхват",
    price: "По индивидуална оферта",
    suitableFor: [
      "Високо текучество и ниска ангажираност на персонала",
      "Оценка на нивата на стрес и бърнаут риск в компанията",
      "Внедряване на програми за психично здраве (EAP)",
      "Създаване на здравословна култура на работното място"
    ]
  },
  {
    id: "sales-psychology",
    category: "business",
    title: "Психология на продажбите и клиентското поведение",
    subtitle: "Доверие, емпатия и разбиране на потребителските решения",
    image: "/services/service-individual.webp",
    shortDescription: "Изследване на потребителските решения, мотивацията, доверието и комуникацията с клиенти.",
    fullDescription: "Подпомага развитието на ефективни комуникационни и професионални стратегии, ориентирани към дългосрочни взаимоотношения и автентично доверие.",
    duration: "Семинар / Обучение",
    price: "По индивидуална оферта",
    suitableFor: [
      "Търговски екипи и специалисти по обслужване на клиенти",
      "Преминаване от агресивни продажби към консултативен подход",
      "Разпознаване на психологическите тригери при вземане на решение",
      "Изграждане на лоялност и устойчиво клиентско доверие"
    ]
  },

  // --- ГРУПОВИ ПРОГРАМИ И ОБУЧЕНИЯ (28 - 32) ---
  {
    id: "group-personal-development",
    category: "group",
    title: "Група за личностно развитие",
    subtitle: "Споделен терапевтичен процес и обогатяваща групова среда",
    image: "/services/service-online.webp",
    shortDescription: "Групов процес, насочен към себепознание, осъзнаване на личните модели и изграждане на нови стратегии.",
    fullDescription: "Групата предоставя уникално огледално пространство, в което участниците виждат своите модели през реакциите на другите и намират подкрепа в защитена атмосфера.",
    duration: "Седмични сесии (по 90–120 мин)",
    price: "от 25 € / сесия",
    suitableFor: [
      "Желание за себепознание в безопасна групова среда",
      "Преодоляване на социална скованост и изолираност",
      "Изпробване на нови модели на общуване",
      "Взаимно обогатяване и споделен житейски опит"
    ]
  },
  {
    id: "confident-woman",
    category: "group",
    title: "Група „Уверена жена“",
    subtitle: "Самооценка, лични граници, независимост и автентична сила",
    image: "/services/service-individual.webp",
    shortDescription: "Специализирана програма за самооценка, лични граници, емоционална независимост и личностно развитие.",
    fullDescription: "Подпомага жените да изградят по-уверена, автономна и осъзната позиция в живота, да се освободят от чувството за вина и да поставят своите нужди на достойно място.",
    duration: "Тематичен курс (модули)",
    price: "от 30 € / модул",
    suitableFor: [
      "Жени, търсещи по-висока самооценка и вяра в себе си",
      "Освобождаване от токсични връзки и зависими модели",
      "Умение за отстояване на личните граници",
      "Откриване на женската автентична сила и спокойствие"
    ]
  },
  {
    id: "emotional-intelligence-group",
    category: "group",
    title: "Група по емоционална интелигентност",
    subtitle: "Практическа работилница за емоционална зрялост и емпатия",
    image: "/services/service-online.webp",
    shortDescription: "Практическа програма за разпознаване, разбиране и регулиране на емоциите и подобряване на комуникацията.",
    fullDescription: "Чрез ролеви игри, упражнения и анализи участниците усвояват практически умения за емоционална осъзнатост, саморегулация и по-добра връзка с околните.",
    duration: "4–6 модула",
    price: "от 25 € / модул",
    suitableFor: [
      "Всеки, който иска да владее по-добре емоционалните си състояния",
      "Подобряване на комуникацията в личен и работен план",
      "Развитие на дълбока емпатия и активно слушане",
      "Практическо овладяване на конфликтни ситуации"
    ]
  },
  {
    id: "seminars-trainings",
    category: "group",
    title: "Семинари и психологически обучения",
    subtitle: "Интерактивни формати по стрес, лидерство и комуникация",
    image: "/services/service-couples.webp",
    shortDescription: "Практически обучения по теми като стрес, емоционална интелигентност, комуникация, лидерство и устойчивост.",
    fullDescription: "Разработени за широк кръг участници или специализирани аудитории. Съчетават най-новите научни открития в психологията с незабавно приложими практически техники.",
    duration: "2–4 часа / Целодневно",
    price: "250 € – 400 € / По оферта",
    suitableFor: [
      "Отворени семинари за личностно развитие",
      "Уебинари и обучения за специалисти и организации",
      "Тематични мастъркласове по управление на стреса",
      "Интерактивни работилници с практически казуси"
    ]
  },
  {
    id: "corporate-programs",
    category: "group",
    title: "Корпоративни психологически програми",
    subtitle: "Цялостни решения за организационно благополучие и екипен успех",
    image: "/services/service-online.webp",
    shortDescription: "Индивидуално разработени програми за организации: благополучие, мотивация, лидерство и ефективност.",
    fullDescription: "Комплексни дългосрочни или модулни програми за компании, целящи да създадат подкрепяща среда, да повишат продуктивността и да съхранят здравето и мотивацията на екипа.",
    duration: "По споразумение",
    price: "По индивидуална оферта",
    suitableFor: [
      "Компании с фокус върху психичното здраве на служителите (Wellbeing)",
      "Организации в процес на сливане, преструктуриране или бърз растеж",
      "Екипи подложено на висок стрес и крайни срокове",
      "Дългосрочно партньорство за организационно развитие"
    ]
  }
];

export const ABOUT_DATA = {
  title: "ЗА МЕН",
  paragraphs: [
    "Казвам се Яна Кърнолска и съм психолог с мисията да помагам на хората да опознаят себе си, да преодолеят вътрешните си бариери и да живеят по-пълноценен и осъзнат живот.",
    "Вярвам, че всеки човек носи отговорите в себе си – понякога имаме нужда само от подкрепа, за да ги открием."
  ],
  extendedBio: "С над 8 години професионален опит в индивидуалното и семейно консултиране, моята практика съчетава хуманистичен подход, когнитивно-поведенчески техники и фокус върху ресурсите на личността. Като естествено продължение на моето образование и професионално развитие, в момента стартирам надграждаща специализация в областта на Спортната психология – насочена към ментална устойчивост, мотивация, самоконтрол и преодоляване на вътрешните бариери при високи натоварвания. Кабинетът ми е защитено пространство за доверие, приемане и съзидателна промяна.",
  image: "/yana_images/about.png",
  ctaButton: "ПОВЕЧЕ ЗА МЕН"
};

export const APPROACH_DATA: ApproachItem[] = [
  {
    id: "cbt",
    title: "Когнитивно-поведенчески подход (КПТ)",
    description: "Работата е насочена към връзката между мислите, емоциите и поведението. Чрез осъзнаване и промяна на неефективни мисловни модели се развиват адаптивни стратегии за справяне с тревожност и стрес.",
    iconName: "cbt"
  },
  {
    id: "growth",
    title: "Подход, ориентиран към личностното развитие",
    description: "Фокусира се върху себепознанието, личните ценности, вътрешните ресурси и силните страни. Подпомага изграждането на увереност, емоционална зрялост и ясна житейска посока.",
    iconName: "growth"
  },
  {
    id: "sports",
    title: "Спортно-психологически подход",
    description: "Прилага научно обосновани методи и техники за оптимизиране на спортното представяне: концентрация, мотивация, увереност, психическа устойчивост и поставяне на цели.",
    iconName: "sports"
  },
  {
    id: "organizational",
    title: "Социално-организационен подход",
    description: "Разглежда поведението, мотивацията и взаимоотношенията в социална и професионална среда. Фокусира се върху груповата динамика, лидерството, климата и ефективността.",
    iconName: "organizational"
  },
  {
    id: "systemic",
    title: "Психология на групите и системен подход",
    description: "Разглежда личността в контекста на връзките, семейството и системите, в които участва. Изследва комуникацията, ролите, границите и взаимното влияние между хората.",
    iconName: "systemic"
  },
  {
    id: "psychoeducation",
    title: "Психообразователен подход",
    description: "Предоставя научно обоснована информация и практически знания за емоциите, поведението и стреса с цел висока осъзнатост и самостоятелни умения за цял живот.",
    iconName: "psychoeducation"
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "1",
    quote: "Терапията с Яна ми помогна да се върна към себе си и да намеря вътрешен мир. Благодарна съм за подкрепата и разбирането.",
    author: "– М.",
    details: "Индивидуална терапия"
  },
  {
    id: "2",
    quote: "Професионализъм, топлота и истинско желание да помогне. Препоръчвам с две ръце.",
    author: "– К.",
    details: "Онлайн консултации"
  },
  {
    id: "3",
    quote: "Сесиите с Яна са като разговор с приятел, който те разбира без думи. Това ми дава сила.",
    author: "– Д.",
    details: "Терапия за двойки"
  }
];

export const ARTICLES_DATA: ArticleItem[] = [
  {
    id: "navigating-anxiety",
    title: "Пътят през тревожността: От съпротива към вътрешен мир",
    category: "Психотерапия & Спокойствие",
    readTime: "4 мин четене",
    date: "Септември 2026",
    excerpt: "Защо непрекъснатите опити за контрол хранят безпокойството и как осъзнатото приемане отваря врата към истинско облекчение.",
    image: "/services/pic1.webp",
    quote: "Тревожността не е признак за слабост или дефект. Тя е вътрешен сигнал, който ни кани да спрем и да се вслушаме в себе си.",
    fullContent: [
      "Всеки от нас се е сблъсквал с онова специфично стягане в гърдите, рояка от натрапчиви мисли за бъдещето и усещането, че губим почва под краката си. Тревожността в съвременния свят се е превърнала в почти постоянен спътник за мнозина.",
      "Често първата ни естествена реакция е съпротивата – опитваме се да „изгоним“ тревожните мисли, да се разсеем с работа или да наложим пълен контрол върху всяка житейска ситуация. Парадоксът обаче е, че колкото повече воюваме с тревожността, толкова по-голяма сила ѝ придаваме.",
      "В терапевтичния процес ние се учим на коренно различен подход: да се отнесем с любопитство и доброжелателност към нашите телесни усещания. Когато си позволим да дишаме през дискомфорта, без да го съдим, тревожната вълна постепенно започва да спада.",
      "Истинската устойчивост не означава никога повече да не се тревожим, а да изградим доверие в собствената си способност да посрещнем неизвестното със спокойствие и яснота."
    ],
    keyTakeaways: [
      "Разпознаване на телесните тригери още в самото начало",
      "Техники за заземяване (5-4-3-2-1) и диафрагмено дишане",
      "Прекъсване на автоматичния спираловиден вътрешен монолог",
      "Състрадание към себе си вместо самокритика"
    ]
  },
  {
    id: "boundaries-and-self-worth",
    title: "Граници и себеуважение: Как да казваме „не“ без вина",
    category: "Личностно развитие",
    readTime: "5 мин четене",
    date: "Август 2026",
    excerpt: "Изкуството да пазим собствената си жизнена енергия и душевен мир, без страх от отхвърляне или конфликт с околните.",
    image: "/services/pic2.webp",
    quote: "Поставянето на здравословни граници не е стена срещу света. То е врата с ясен ключ към взаимно уважение и автентичност.",
    fullContent: [
      "Колко често ви се случва да кажете „да“ на чужда молба, докато цялото ви същество вика „не“? Зад този модел на поведение обикновено стои дълбоко вкоренен страх от неодобрение или убеждението, че нашата стойност зависи от това колко сме удобни за другите.",
      "Личните граници са невидимата линия, която очертава къде свършвате вие и къде започва другият човек. Без тях ние бързо стигаме до емоционално изтощение, тиха обида и хронично разочарование.",
      "Да поставиш граница не означава да бъдеш агресивен или студен. Това е спокоен и зрял акт на себеуважение. Когато казвате „не“ на нещо, което ви натоварва, вие казвате „да“ на своето здраве, спокойствие и автентични приоритети.",
      "Хората, които истински ви ценят, ще уважат вашите граници. А онези, които се сърдят, най-често са имали изгода от липсата им."
    ],
    keyTakeaways: [
      "Как да различим здравословния компромис от саможертвата",
      "Формулиране на ясни и добронамерени откази без оправдания",
      "Справяне с първоначалното чувство за вина",
      "Изграждане на стабилна вътрешна опора и самооценка"
    ]
  },
  {
    id: "overcoming-burnout",
    title: "Прегарянето (Бърнаут) в модерния ритъм: Сигнали и възстановяване",
    category: "Емоционален баланс",
    readTime: "6 мин четене",
    date: "Юли 2026",
    excerpt: "Кога умората спира да бъде просто физическа и се превръща в дълбок сигнал за необходимост от цялостно пренареждане на ежедневието.",
    image: "/services/pic3.webp",
    quote: "Възстановяването от прегаряне не е просто уикенд с повече сън, а смелостта да променим връзката със себе си и своите изисквания.",
    fullContent: [
      "Синдромът на прегаряне не се появява за една нощ. Той е бавен и постепенен процес, при който дългосрочният стрес изчерпва емоционалните, физическите и менталните ни ресурси.",
      "Често първите симптоми остават неразпознати: цинизъм, чувство на безсилие, намалена концентрация, безсъние и загуба на радост от неща, които преди са ни вдъхновявали. Опитите просто „да стиснем зъби и да продължим“ само задълбочават състоянието.",
      "Възстановяването изисква цялостен поглед върху живота: преоценка на вътрешния ни перфекционизъм, създаване на пространство за истинска почивка и въвеждане на малки ежедневни ритуали за грижа към себе си.",
      "В терапевтичната среда изследваме вярванията, които са ви довели до претоварването, и изграждаме здравословни навици за устойчиво благополучие."
    ],
    keyTakeaways: [
      "Разпознаване на 4-те фази на бърнаут преди критичната точка",
      "Разграничаване между пасивна почивка и истинско презареждане",
      "Работа с вътрешния критик и свръхотговорността",
      "Стратегии за възстановяване на житейската радост и фокус"
    ]
  }
];

export const CONTACT_DATA = {
  phone: "087 734 4424",
  email: "yanakarnolska@gmail.com",
  location: "ж.к. Белите брези, 14, 1680 София (партер) / Онлайн",
  address: "ж.к. Белите брези, 14, 1680 София",
  fullAddress: "ж.к. Белите брези, 14, 1680 София",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=%D0%AF%D0%BD%D0%B0+%D0%9A%D1%8A%D1%80%D0%BD%D0%BE%D0%BB%D1%81%D0%BA%D0%B0+%E2%80%93+%D0%9F%D1%81%D0%B8%D1%85%D0%BE%D0%BB%D0%BE%D0%B3+%26+%D0%A1%D0%BF%D0%BE%D1%80%D1%82%D0%B5%D0%BD+%D0%BF%D1%81%D0%B8%D1%85%D0%BE%D0%BB%D0%BE%D0%B3",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=%D0%AF%D0%BD%D0%B0+%D0%9A%D1%8A%D1%80%D0%BD%D0%BE%D0%BB%D1%81%D0%BA%D0%B0+%E2%80%93+%D0%9F%D1%81%D0%B8%D1%85%D0%BE%D0%BB%D0%BE%D0%B3+%26+%D0%A1%D0%BF%D0%BE%D1%80%D1%82%D0%B5%D0%BD+%D0%BF%D1%81%D0%B8%D1%85%D0%BE%D0%BB%D0%BE%D0%B3&t=&z=16&ie=UTF8&iwloc=&output=embed",
  hours: "Понеделник – Петък: 09:00 – 19:00",
  viberChannelUrl: "https://invite.viber.com/?g2=AQBZPVj7o5QiqFdZ37s2LZC%2BgTLhK4rx2EBxQFalsjl7qro67JErAp%2BnrXrkae7v",
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61559333849584" },
    { name: "Instagram", href: "https://www.instagram.com/ap_yana_k/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/yana-karnolska-898539246/" }
  ]
};
