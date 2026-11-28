import React, { useState, useMemo, useEffect } from 'react';
import { LeafOrnament } from './LeafOrnament';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  Clock, 
  MapPin, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  CalendarCheck, 
  PhoneCall,
  CheckCircle2,
  Info,
  Trophy,
  X
} from 'lucide-react';
import { PricingItem, ServiceItem, CONTACT_DATA, SPORTS_TECHNIQUES } from '../data/content';

interface PricingPageProps {
  onOpenBooking: (serviceId?: string) => void;
  onNavigateToHome: (hash?: string) => void;
  onSelectService?: (service: ServiceItem) => void;
}

type MainCategory = 'all' | 'individual' | 'corporate';

// Enriched service data with specific image mappings
const SERVICE_ENRICHMENT: Record<string, {
  image: string;
  subtitle: string;
  subtitleEn: string;
  suitableFor: string[];
  suitableForEn: string[];
  fullDescription: string;
  fullDescriptionEn: string;
}> = {
  'individual-consultation': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Лично пространство за разбиране, вътрешни ресурси и растеж',
    subtitleEn: 'Personal space for understanding, inner resources and growth',
    suitableFor: [
      'Тревожност, стрес и вътрешно напрежение',
      'Несигурност и житейски кръстопътища',
      'Повтарящи се неефективни поведенчески модели',
      'Търсене на емоционален баланс и яснота'
    ],
    suitableForEn: [
      'Anxiety, chronic stress and emotional tension',
      'Uncertainty and crossroads in personal life',
      'Repetitive unhelpful behavioral patterns',
      'Seeking emotional balance and clarity'
    ],
    fullDescription: 'Индивидуалната консултация подпомага осъзнаването, откриването на вътрешни ресурси и изграждането на по-ефективни стратегии за справяне с житейски предизвикателства. В защитена и конфиденциална среда работим за възстановяване на вътрешния мир и баланс.',
    fullDescriptionEn: 'Individual counseling supports self-awareness, uncovering inner resources, and developing adaptive coping strategies in a safe, strictly confidential environment.'
  },
  'personal-growth-consultation': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Откриване на ценностите, силните страни и потенциала',
    subtitleEn: 'Discovering core values, personal strengths and potential',
    suitableFor: [
      'Изясняване на лични ценности и приоритети',
      'Поставяне на мотивиращи дългосрочни цели',
      'Преодоляване на навика за отлагане (прокрастинация)',
      'Разгръщане на автентичния вътрешен потенциал'
    ],
    suitableForEn: [
      'Clarifying personal values and life priorities',
      'Setting inspiring long-term goals',
      'Overcoming chronic procrastination habits',
      'Unlocking authentic personal potential'
    ],
    fullDescription: 'Подпомага изграждането на увереност, ясни житейски цели и по-добра връзка със себе си. Чрез структуриран процес преминавате от състояние на лутане към автентичен и целенасочен начин на живот.',
    fullDescriptionEn: 'Helps cultivate confidence, clear life direction and a deeper self-connection through structured guidance.'
  },
  'sports-consultation': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Шампионска нагласа, фокус и психологическа устойчивост',
    subtitleEn: 'Champion mindset, laser focus and mental toughness',
    suitableFor: [
      'Предсъстезателна тревожност и напрежение при старт',
      'Управление на концентрацията в критични моменти',
      'Възстановяване на увереността след контузии и спадове',
      'Изграждане на надеждни състезателни ритуали'
    ],
    suitableForEn: [
      'Pre-competition anxiety and performance pressure',
      'Managing focus and composure in clutch moments',
      'Rebuilding athletic confidence after injuries',
      'Designing dependable pre-game psychological routines'
    ],
    fullDescription: 'Специализирана психологическа подготовка за професионални спортисти, треньори и активни състезатели. Използва научно доказани техники от спортната психология за постигане на пиково представяне под напрежение.',
    fullDescriptionEn: 'Specialized psychological preparation for athletes, coaches, and sports clubs using scientifically verified techniques for peak performance.'
  },
  'business-consultation': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Лидерска устойчивост, кариерни избори и баланс',
    subtitleEn: 'Leadership resilience, career choices and work-life balance',
    suitableFor: [
      'Бърнаут, хронична преумора и професионален стрес',
      'Трудни управленски решения и кариерни преходи',
      'Управление на времето и личните граници в бизнеса',
      'Синдром на самозванеца при високи позиции'
    ],
    suitableForEn: [
      'Burnout, chronic fatigue and workplace distress',
      'Difficult managerial decisions and career transitions',
      'Time management and personal boundaries in business',
      'Imposter syndrome in leadership roles'
    ],
    fullDescription: 'Фокусирана подкрепа при управление на професионални предизвикателства, превенция на прегарянето, делегиране и вземане на решения в условия на несигурност и високи отговорности.',
    fullDescriptionEn: 'Targeted support for managing workplace challenges, preventing executive burnout, and making grounded decisions under high pressure.'
  },
  'couples-consultation': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Възстановяване на диалога, доверието и близостта',
    subtitleEn: 'Restoring communication, trust and mutual closeness',
    suitableFor: [
      'Повтарящи се деструктивни конфликти и липса на чуваемост',
      'Преодоляване на кризи и възстановяване на доверието',
      'Трудности при преходни периоди (родителство, промени)',
      'Изграждане на здрави граници и партньорство'
    ],
    suitableForEn: [
      'Repetitive destructive conflicts and communication breakdown',
      'Navigating relationship crises and restoring trust',
      'Transitions such as parenthood and lifestyle shifts',
      'Building healthy relational boundaries and true partnership'
    ],
    fullDescription: 'Защитено пространство, в което двамата партньори могат да изразят своите преживявания без взаимни обвинения, да разберат корените на различията си и да намерят общ път напред.',
    fullDescriptionEn: 'A safe, neutral space where partners can express feelings without blame, understand core dynamics, and rebuild intimacy.'
  },
  'group-programs': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Групова динамика, емпатия и споделено преживяване',
    subtitleEn: 'Group dynamics, mutual empathy and shared growth',
    suitableFor: [
      'Групи за личностно развитие и себепознание',
      'Програма „Уверена жена“ за женска автентичност',
      'Тренинги за емоционална интелигентност и общуване',
      'Преодоляване на изолация и споделяне в защитена среда'
    ],
    suitableForEn: [
      'Personal growth and self-discovery groups',
      '"Confident Woman" program for empowerment',
      'Emotional intelligence workshops',
      'Overcoming isolation in a supportive, safe setting'
    ],
    fullDescription: 'Груповата среда дава уникална възможност да видите себе си през погледа на другите, да усетите, че не сте сами в преживяванията си, и да упражните нови начини на свързване.',
    fullDescriptionEn: 'Group settings provide the powerful realization that you are not alone, offering constructive feedback and transformative peer connection.'
  },
  'corp-employee': {
    image: '/services/pic3_extended.webp',
    subtitle: 'Индивидуална психологическа грижа за служители (EAP)',
    subtitleEn: 'Individual Employee Assistance & Wellbeing Support',
    suitableFor: [
      'Превенция на професионален бърнаут и дистрес',
      'Справяне със стреса от срокове и натоварване',
      'Лични предизвикателства, отразяващи се на фокуса',
      'Подобряване на мотивацията и благополучието'
    ],
    suitableForEn: [
      'Workplace burnout and stress prevention',
      'Coping with deadlines and high workload',
      'Personal life difficulties affecting performance',
      'Boosting day-to-day engagement and focus'
    ],
    fullDescription: 'Конфиденциална консултация за служители, предоставяна от компанията за насърчаване на психологическото благополучие и баланс между работа и личен живот.',
    fullDescriptionEn: 'Confidential sessions for staff sponsored by employers to maintain mental wellbeing and work-life balance.'
  },
  'corp-manager': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Психологическо консултиране за мениджъри и лидери',
    subtitleEn: 'Executive & Leadership Psychological Guidance',
    suitableFor: [
      'Вземане на решения под екстремен натиск',
      'Конструктивно управление на екипни конфликти',
      'Делегиране и изграждане на доверие без микромениджмънт',
      'Емоционална саморегулация на ръководителя'
    ],
    suitableForEn: [
      'Decision-making under extreme operational pressure',
      'Constructive resolution of team conflicts',
      'Delegation and authority without micromanagement',
      'Executive emotional regulation and presence'
    ],
    fullDescription: 'Индивидуална подкрепа за ръководни кадри за усъвършенстване на стила на лидерство, устойчивост при кризи и развиване на психологически безопасна среда в екипа.',
    fullDescriptionEn: 'Tailored guidance for leaders to master executive presence, emotional resilience, and constructive feedback.'
  },
  'corp-seminar': {
    image: '/services/pic3_extended.webp',
    subtitle: 'Тематични интерактивни семинари и уебинари',
    subtitleEn: 'Interactive Corporate Seminars & Webinars',
    suitableFor: [
      'Семинар: „Овладяване на работния стрес и бърнаут“',
      'Семинар: „Емоционална интелигентност и обратна връзка“',
      'Семинар: „Психологическа устойчивост в динамична среда“',
      'Практически упражнения и дискусии в реално време'
    ],
    suitableForEn: [
      'Seminar: "Mastering Workplace Stress & Burnout"',
      'Seminar: "Emotional Intelligence & Constructive Feedback"',
      'Seminar: "Psychological Resilience in Agile Teams"',
      'Real-time practical exercises and open Q&A'
    ],
    fullDescription: 'Високо ангажиращи интерактивни формати (присъствено или онлайн), съчетаващи научна теория, реални примери и практически техники за незабавно приложение в работния ден.',
    fullDescriptionEn: 'High-impact seminars combining scientific insights, practical tools, and interactive discussions for organizational teams.'
  },
  'corp-team-training': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Практически тренинг за екипна синергия и доверие',
    subtitleEn: 'Hands-on Team Synergy & Trust Workshop',
    suitableFor: [
      'Изграждане на висока психологическа безопасност',
      'Подобряване на комуникацията между звена и роли',
      'Сработване при нови екипи и организационни промени',
      'Преодоляване на натрупано напрежение и блокажи'
    ],
    suitableForEn: [
      'Fostering high team psychological safety',
      'Cross-functional communication improvement',
      'Onboarding and cohesion for newly formed teams',
      'Resolving interpersonal friction and silos'
    ],
    fullDescription: 'Целодневен или полудневен структуриран тренинг с преживелищни упражнения, симулации и фасилитирана групова рефлексия за сплотен и високоефективен екип.',
    fullDescriptionEn: 'Structured experiential training with simulations and facilitated reflection to build trust and high-performing team dynamics.'
  },
  'corp-diagnostics': {
    image: '/services/pic1_extended.webp',
    subtitle: 'Изследване на психологическия климат и нивата на стрес',
    subtitleEn: 'Workplace Climate & Stress Diagnostics',
    suitableFor: [
      'Идентифициране на скрити рискове от бърнаут и текучество',
      'Анализ на психологическата безопасност и доверието',
      'Измерване на удовлетвореността и мотивационния климат',
      'Конкретен план от мерки и организационни препоръки'
    ],
    suitableForEn: [
      'Identifying hidden burnout and turnover risks',
      'Assessing psychological safety and trust levels',
      'Measuring employee engagement and climate',
      'Actionable recommendations and intervention plan'
    ],
    fullDescription: 'Комплексно изследване чрез валидирани въпросници и дълбочинни интервюта, даващо ясна картина за състоянието на екипа и конкретни насоки за оптимизация.',
    fullDescriptionEn: 'Comprehensive assessment using validated metrics and qualitative interviews to evaluate team health and wellbeing.'
  },
  'corp-teambuilding': {
    image: '/services/pic3_extended.webp',
    subtitle: 'Тиймбилдинг с преживелищна психологическа програма',
    subtitleEn: 'Experiential Teambuilding with Psychological Program',
    suitableFor: [
      'Истинско свързване на екипа отвъд повърхностните забавления',
      'Преживелищни предизвикателства за сътрудничество',
      'Осъзнаване на силните страни на всеки член от екипа',
      'Дългосрочен положителен заряд и обща култура'
    ],
    suitableForEn: [
      'Genuine human connection beyond superficial games',
      'Collaborative problem-solving challenges',
      'Recognizing individual strengths within the team',
      'Long-lasting positive morale and shared culture'
    ],
    fullDescription: 'Специално проектиран формат, който комбинира приятна изнесена атмосфера с целенасочени психологически модули за трайна екипна сплотеност.',
    fullDescriptionEn: 'Tailored off-site format combining team bonding with purposeful psychological exercises for lasting unity.'
  }
};

export const PricingPage: React.FC<PricingPageProps> = ({
  onOpenBooking,
  onNavigateToHome,
  onSelectService,
}) => {
  const { t, language } = useLanguage();
  const [category, setCategory] = useState<MainCategory>('all');

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const allItems = t.pricing.items;

  // Filter items based on Category
  const filteredItems = useMemo(() => {
    if (category === 'all') return allItems;
    return allItems.filter((item) => item.category === category);
  }, [allItems, category]);

  // Counts for main categories
  const individualCount = useMemo(() => allItems.filter(i => i.category === 'individual').length, [allItems]);
  const corporateCount = useMemo(() => allItems.filter(i => i.category === 'corporate').length, [allItems]);

  const handleOpenDetailModal = (item: PricingItem) => {
    if (!onSelectService) return;
    const enrichment = SERVICE_ENRICHMENT[item.id];
    const suitable = enrichment ? (language === 'en' ? enrichment.suitableForEn : enrichment.suitableFor) : [];
    const fullDesc = enrichment ? (language === 'en' ? enrichment.fullDescriptionEn : enrichment.fullDescription) : item.description || '';
    const subtitle = enrichment ? (language === 'en' ? enrichment.subtitleEn : enrichment.subtitle) : '';
    const itemImg = enrichment?.image || '/services/service-individual.webp';

    const serviceObj: ServiceItem = {
      id: item.id,
      category: item.category === 'corporate' ? 'business' : (item.id === 'sports-consultation' ? 'sports' : 'individual'),
      title: language === 'en' ? item.titleEn : item.title,
      subtitle: subtitle,
      image: itemImg,
      shortDescription: (language === 'en' ? item.descriptionEn : item.description) || '',
      fullDescription: fullDesc,
      duration: (language === 'en' ? item.durationEn : item.duration) || '',
      price: item.price,
      suitableFor: suitable,
    };

    onSelectService(serviceObj);
  };

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 pb-20 sm:pb-28 bg-[#FBF9F5] text-[#2C2A29]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Back Navigation Bar / Breadcrumbs */}
        <div className="mb-6 sm:mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigateToHome()}
            className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#EAE4D8]/90 hover:bg-[#DDD5C7] text-[#3D3A37] hover:text-[#2C2A29] border border-[#DDD5C7] text-xs uppercase tracking-[0.16em] font-medium transition-all duration-200 cursor-pointer shadow-xs active:scale-95 group"
            aria-label={t.pricing.backToHome}
          >
            <div className="w-6 h-6 rounded-full bg-white/80 group-hover:bg-white flex items-center justify-center transition-colors shadow-xs">
              <ArrowLeft className="w-3.5 h-3.5 text-[#525D4D] transition-transform group-hover:-translate-x-0.5" />
            </div>
            <span className="font-serif">{t.pricing.backToHome}</span>
          </button>

          <span className="text-[11px] uppercase tracking-widest text-[#8C8880] hidden sm:inline">
            {language === 'en' ? 'Sofia Practice & Online' : 'Кабинет София & Онлайн'}
          </span>
        </div>

        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#747D68] font-medium block mb-2">
            {language === 'en' ? 'SERVICES & TRANSPARENT PRICING' : 'УСЛУГИ И ПРОЗРАЧЕН ЦЕНОРАЗПИС'}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#2C2A29] uppercase tracking-[0.18em] mb-3">
            {language === 'en' ? 'Services & Pricing' : 'Услуги и ценоразпис'}
          </h1>
          <div className="flex justify-center -mt-1 mb-4">
            <LeafOrnament withLines={false} className="w-8 h-8 md:w-10 md:h-10 text-[#676F5C]" />
          </div>
          <p className="font-serif text-sm sm:text-base md:text-lg text-[#5A5753] font-normal leading-relaxed">
            {language === 'en'
              ? 'Individualized psychological approach, sports mental preparation, and transparent conditions with no hidden fees.'
              : 'Индивидуален психологически подход, научно доказани практики за спортисти и прозрачни тарифи без скрити такси.'}
          </p>
        </div>

        {/* ============================================================== */}
        {/* CATEGORY TABS (Thematic sub-filter removed as requested)       */}
        {/* ============================================================== */}
        <div className="flex flex-col items-center gap-3 mb-10 sm:mb-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-2xl">
          <button
            onClick={() => setCategory('all')}
            className={`w-full justify-center px-4 py-3 rounded-full text-xs sm:text-sm uppercase tracking-wider font-medium transition-all duration-300 flex items-center gap-2 ${
              category === 'all'
                ? 'bg-[#676F5C] text-white shadow-md'
                : 'bg-[#F2ECE1] text-[#4A4846] hover:bg-[#E5DDD0] hover:text-[#2C2A29] border border-[#DDD5C7]'
            }`}
          >
            <span>{t.pricing.allTab}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
              category === 'all' ? 'bg-white/20 text-white' : 'bg-[#DDD5C7] text-[#555]'
            }`}>
              {allItems.length}
            </span>
          </button>

          <button
            onClick={() => setCategory('individual')}
            className={`w-full justify-center px-4 py-3 rounded-full text-xs sm:text-sm uppercase tracking-wider font-medium transition-all duration-300 flex items-center gap-2 ${
              category === 'individual'
                ? 'bg-[#676F5C] text-white shadow-md'
                : 'bg-[#F2ECE1] text-[#4A4846] hover:bg-[#E5DDD0] hover:text-[#2C2A29] border border-[#DDD5C7]'
            }`}
          >
            <span>{t.pricing.individualTab}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
              category === 'individual' ? 'bg-white/20 text-white' : 'bg-[#DDD5C7] text-[#555]'
            }`}>
              {individualCount}
            </span>
          </button>

          <button
            onClick={() => setCategory('corporate')}
            className={`w-full justify-center px-4 py-3 rounded-full text-xs sm:text-sm uppercase tracking-wider font-medium transition-all duration-300 flex items-center gap-2 ${
              category === 'corporate'
                ? 'bg-[#676F5C] text-white shadow-md'
                : 'bg-[#F2ECE1] text-[#4A4846] hover:bg-[#E5DDD0] hover:text-[#2C2A29] border border-[#DDD5C7]'
            }`}
          >
            <span>{t.pricing.corporateTab}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
              category === 'corporate' ? 'bg-white/20 text-white' : 'bg-[#DDD5C7] text-[#555]'
            }`}>
              {corporateCount}
            </span>
          </button>
          </div>

          {category !== 'all' && (
            <button
              onClick={() => setCategory('all')}
              className="text-xs text-[#747D68] hover:text-[#383E32] underline underline-offset-4 font-medium flex items-center gap-1 ml-2"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t.pricing.resetFilters}</span>
            </button>
          )}
        </div>

        {/* ============================================================== */}
        {/* PRICING & SERVICES CARDS GRID                                  */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-16 sm:mb-20">
          {filteredItems.map((item: PricingItem) => {
            const title = language === 'en' ? item.titleEn : item.title;
            const duration = language === 'en' ? item.durationEn : item.duration;
            const format = language === 'en' ? item.formatEn : item.format;
            const description = language === 'en' ? item.descriptionEn : item.description;
            const enrichment = SERVICE_ENRICHMENT[item.id];
            const subtitle = enrichment ? (language === 'en' ? enrichment.subtitleEn : enrichment.subtitle) : '';
            const suitableList = enrichment ? (language === 'en' ? enrichment.suitableForEn : enrichment.suitableFor) : [];
            const itemImage = enrichment?.image || '/services/service-individual.webp';

            return (
              <div
                key={item.id}
                className={`bg-[#FBF9F5] rounded-3xl p-6 sm:p-7 flex flex-col justify-between border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative group overflow-hidden ${
                  item.popular
                    ? 'border-[#676F5C] shadow-md ring-1 ring-[#676F5C]/40'
                    : 'border-[#E2DDD5]'
                }`}
              >
                {/* Popular Badge */}
                {item.popular && (
                  <div className="absolute top-3 right-3 z-10 bg-[#676F5C] text-white text-[9px] uppercase tracking-[0.2em] px-3.5 py-1 rounded-full font-medium shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{t.pricing.popularBadge}</span>
                  </div>
                )}

                <div>
                  {/* Top Image Banner with Assigned Image */}
                  <div className="w-full h-44 sm:h-48 rounded-2xl overflow-hidden mb-5 relative bg-[#E5DFD4] shadow-xs">
                    <img
                      src={itemImage}
                      alt={title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] uppercase tracking-wider text-[#2C2A29] font-medium bg-[#FBF9F5]/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-xs">
                        {item.category === 'individual' ? t.pricing.individualTab : t.pricing.corporateTab}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl font-normal text-[#2C2A29] mb-1 leading-snug">
                    {title}
                  </h3>

                  {/* Subtitle from Services data */}
                  {subtitle && (
                    <p className="text-xs text-[#747D68] font-normal italic mb-3 leading-relaxed">
                      {subtitle}
                    </p>
                  )}

                  {/* Price & Duration */}
                  <div className="flex items-baseline gap-2 mb-4 pb-4 border-b border-[#EBE5DA]">
                    <span className="font-serif text-3xl sm:text-4xl font-normal text-[#2C2A29]">
                      {item.price}
                    </span>
                    {duration && (
                      <span className="text-xs text-[#706D69] font-light">
                        / {duration}
                      </span>
                    )}
                  </div>

                  {/* Short description */}
                  {description && (
                    <p className="text-xs sm:text-sm text-[#5A5753] leading-relaxed mb-4 font-light">
                      {description}
                    </p>
                  )}

                  {/* Suitable for Bullet Points (transferred from Services) */}
                  {suitableList.length > 0 && (
                    <div className="mb-6 pt-3 border-t border-[#EDE7DC]">
                      <span className="text-[10px] uppercase tracking-wider text-[#8A857D] font-medium block mb-2">
                        {language === 'en' ? 'Key Focus Areas:' : 'Подходящо при:'}
                      </span>
                      <ul className="space-y-1.5">
                        {suitableList.slice(0, 3).map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-[#524F4B] font-light">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#676F5C] flex-shrink-0 mt-0.5" />
                            <span className="leading-tight">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Metadata: Duration & Format */}
                  <div className="space-y-2 mb-6 bg-[#F8F5EE] p-3 rounded-2xl border border-[#EDE7DC]">
                    {duration && (
                      <div className="flex items-center gap-2.5 text-xs text-[#524F4B]">
                        <Clock className="w-3.5 h-3.5 text-[#747D68] flex-shrink-0" />
                        <span><strong>{t.pricing.durationLabel}</strong> {duration}</span>
                      </div>
                    )}
                    {format && (
                      <div className="flex items-center gap-2.5 text-xs text-[#524F4B]">
                        <MapPin className="w-3.5 h-3.5 text-[#747D68] flex-shrink-0" />
                        <span><strong>{t.pricing.formatLabel}</strong> {format}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-2 border-t border-[#EAE4D7]">
                  {/* Learn More Button (opens detailed ServiceModal) */}
                  {onSelectService && enrichment && (
                    <button
                      onClick={() => handleOpenDetailModal(item)}
                      className="w-full py-2 px-4 rounded-full text-[11px] uppercase tracking-[0.14em] font-medium text-[#676F5C] hover:text-[#2C2A29] hover:bg-[#EAE4D7]/60 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Learn more details' : 'Научи повече подробности'}</span>
                    </button>
                  )}

                  {/* Book Session / Inquire Button */}
                  <button
                    onClick={() => onOpenBooking(item.id)}
                    className={`w-full py-3 px-5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-sm ${
                      item.popular
                        ? 'bg-[#676F5C] hover:bg-[#525949] text-white shadow'
                        : 'border border-[#BDB6A8] hover:border-[#676F5C] hover:bg-[#676F5C] text-[#2C2A29] hover:text-white'
                    }`}
                  >
                    <span>{item.category === 'individual' ? t.pricing.bookButton : t.pricing.inquireButton}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ============================================================== */}
        {/* SPORTS PSYCHOLOGY CORE TECHNIQUES SECTION                      */}
        {/* (Transferred from Services section)                            */}
        {/* ============================================================== */}
        {(category === 'all' || category === 'individual') && (
          <div className="bg-[#F6F2EA] rounded-3xl p-7 sm:p-10 md:p-12 border border-[#DDD5C7] mb-16 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#747D68] font-medium block mb-2 flex items-center justify-center gap-2">
                <Trophy className="w-4 h-4 text-[#747D68]" />
                <span>{language === 'en' ? 'SCIENTIFIC ATHLETIC METHODOLOGY' : 'СПОРТНА ПСИХОЛОГИЯ И МЕТОДИКА'}</span>
              </span>
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-normal text-[#2C2A29] uppercase tracking-[0.18em] mb-2">
                {language === 'en' ? 'Core Sports Psychology Techniques' : 'Водещи техники в спортната психология'}
              </h3>
              <div className="flex justify-center -mt-1 mb-3">
                <LeafOrnament withLines={false} className="w-6 h-6 text-[#676F5C]" />
              </div>
              <p className="font-serif text-xs sm:text-sm md:text-base text-[#5A5753] font-normal leading-relaxed">
                {language === 'en'
                  ? 'Scientifically validated methods for peak concentration, emotional regulation under pressure, and champion performance.'
                  : 'Доказани научни методи за пикова ментална концентрация, самоконтрол и устойчиво шампионско представяне.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SPORTS_TECHNIQUES.map((tech) => (
                <div
                  key={tech.id}
                  className="bg-[#FBF9F5] rounded-2xl p-5 border border-[#E2DDD5] shadow-xs hover:border-[#676F5C] transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#676F5C]" />
                    <h4 className="font-serif text-sm sm:text-base font-medium text-[#2C2A29]">
                      {tech.name}
                    </h4>
                  </div>
                  <p className="text-xs text-[#55524E] leading-relaxed font-light">
                    {language === 'en' ? tech.descriptionEn : tech.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* REASSURANCE & INFORMATION SECTION                              */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 sm:mb-16">
          <div className="bg-[#F6F2EA] rounded-3xl p-6 sm:p-7 border border-[#DDD5C7] flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#EAE4D7] flex items-center justify-center text-[#58614E] mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-base sm:text-lg font-normal text-[#2C2A29] mb-2">
                {language === 'en' ? 'Location & Formats' : 'Кабинет и онлайн формат'}
              </h4>
              <p className="text-xs sm:text-sm text-[#55524E] leading-relaxed font-light">
                {language === 'en'
                  ? 'In-person sessions in our quiet office in Sofia (Beli Brezi) or online sessions anywhere via confidential, secure video links.'
                  : 'Уютен присъствен кабинет в София (ж.к. Белите брези) или сигурна криптирана онлайн връзка от всяка точка на страната и чужбина.'}
              </p>
            </div>
          </div>

          <div className="bg-[#F6F2EA] rounded-3xl p-6 sm:p-7 border border-[#DDD5C7] flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#EAE4D7] flex items-center justify-center text-[#58614E] mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-base sm:text-lg font-normal text-[#2C2A29] mb-2">
                {language === 'en' ? 'Confidentiality & Ethics' : 'Конфиденциалност и етика'}
              </h4>
              <p className="text-xs sm:text-sm text-[#55524E] leading-relaxed font-light">
                {language === 'en'
                  ? 'Strict adherence to professional psychological ethical codes. Everything discussed remains entirely confidential and protected.'
                  : 'Пълно зачитане на етичния кодекс на психолога. Всичко споделено по време на срещите остава изцяло поверително и защитено.'}
              </p>
            </div>
          </div>

          <div className="bg-[#F6F2EA] rounded-3xl p-6 sm:p-7 border border-[#DDD5C7] flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#EAE4D7] flex items-center justify-center text-[#58614E] mb-4">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-base sm:text-lg font-normal text-[#2C2A29] mb-2">
                {language === 'en' ? 'Booking & Rescheduling' : 'Записване и пренасрочване'}
              </h4>
              <p className="text-xs sm:text-sm text-[#55524E] leading-relaxed font-light">
                {language === 'en'
                  ? 'Flexible slots with email/phone confirmation. Free cancellation or rescheduling when notified at least 24 hours in advance.'
                  : 'Бързо потвърждение на часа. Възможност за безплатно пренасрочване при предварително уведомление най-малко 24 часа по-рано.'}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Contact / Direct Help CTA */}
        <div className="bg-[#EDE7DC] border border-[#DDD5C7] rounded-3xl p-8 sm:p-10 text-center max-w-3xl mx-auto">
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#2C2A29] mb-3">
            {language === 'en'
              ? 'Unsure which consultation suits you best?'
              : 'Колебаете се коя услуга е най-подходяща за вашата ситуация?'}
          </h3>
          <p className="text-xs sm:text-sm text-[#55524E] max-w-xl mx-auto mb-6 font-light leading-relaxed">
            {language === 'en'
              ? 'Send an inquiry or book an initial consultation. We will discuss your goals and formulate an individualized plan.'
              : 'Свържете се за кратка ориентация или запазете първична консултация. Заедно ще уточним вашите цели и най-точния подход.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onOpenBooking()}
              className="bg-[#676F5C] hover:bg-[#525949] text-white px-7 sm:px-8 py-3 rounded-full text-xs uppercase tracking-[0.16em] font-medium shadow-sm transition-all"
            >
              {language === 'en' ? 'Book Initial Session' : 'Запази първа консултация'}
            </button>

            <a
              href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`}
              className="border border-[#747D68] text-[#2C2A29] hover:bg-[#747D68] hover:text-white px-6 sm:px-7 py-3 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-all inline-flex items-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{CONTACT_DATA.phone}</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-[#DDD5C7]/70 flex items-center justify-start">
            <button
              type="button"
              onClick={() => onNavigateToHome()}
              className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#EAE4D8]/90 hover:bg-[#DDD5C7] text-[#3D3A37] hover:text-[#2C2A29] border border-[#DDD5C7] text-xs uppercase tracking-[0.16em] font-medium transition-all duration-200 cursor-pointer shadow-xs active:scale-95 group"
              aria-label={t.pricing.backToHome}
            >
              <div className="w-6 h-6 rounded-full bg-white/80 group-hover:bg-white flex items-center justify-center transition-colors shadow-xs">
                <ArrowLeft className="w-3.5 h-3.5 text-[#525D4D] transition-transform group-hover:-translate-x-0.5" />
              </div>
              <span className="font-serif">{t.pricing.backToHome}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
