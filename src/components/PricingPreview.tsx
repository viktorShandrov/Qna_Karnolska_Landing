import React from 'react';
import { LeafOrnament } from './LeafOrnament';
import { useLanguage } from '../i18n/LanguageContext';
import { ArrowRight, Sparkles, User, Trophy, Briefcase, CheckCircle2 } from 'lucide-react';

interface PricingPreviewProps {
  onNavigateToPricing: () => void;
  onOpenBooking: (serviceId?: string) => void;
}

export const PricingPreview: React.FC<PricingPreviewProps> = ({
  onNavigateToPricing,
  onOpenBooking,
}) => {
  const { t, language } = useLanguage();

  const previewCards = [
    {
      id: 'individual-consultation',
      title: t.pricing.cardIndividualTitle,
      price: '45 €',
      duration: language === 'en' ? '50 min' : '50 мин',
      description: t.pricing.cardIndividualDesc,
      icon: User,
      highlight: false,
      tag: language === 'en' ? 'In-person / Online' : 'Присъствено / Онлайн',
    },
    {
      id: 'sports-consultation',
      title: t.pricing.cardSportsTitle,
      price: '50 €',
      duration: language === 'en' ? '50–60 min' : '50–60 мин',
      description: t.pricing.cardSportsDesc,
      icon: Trophy,
      highlight: true,
      tag: language === 'en' ? 'Recommended' : 'Препоръчано',
    },
    {
      id: 'corp-employee',
      title: t.pricing.cardCorporateTitle,
      price: `${t.pricing.cardFrom} 50 €`,
      duration: language === 'en' ? 'Session / Custom' : 'Сесия / По оферта',
      description: t.pricing.cardCorporateDesc,
      icon: Briefcase,
      highlight: false,
      tag: language === 'en' ? 'Organizations' : 'Организации',
    },
  ];

  return (
    <section id="pricing" className="py-14 sm:py-20 md:py-24 bg-[#F6F2EA] border-t border-[#E8E2D7]/60">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#747D68] font-medium block mb-2">
            {t.pricing.previewTag}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#2C2A29] uppercase tracking-[0.18em] mb-2">
            {t.pricing.previewTitle}
          </h2>
          <div className="flex justify-center -mt-1 mb-3">
            <LeafOrnament withLines={false} className="w-7 h-7 md:w-8 md:h-8 text-[#676F5C]" />
          </div>
          <p className="font-serif text-xs sm:text-sm md:text-base text-[#5A5753] font-normal leading-relaxed">
            {t.pricing.previewSubtitle}
          </p>
        </div>

        {/* Compact 3-Card Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 max-w-5xl mx-auto mb-10">
          {previewCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                  card.highlight
                    ? 'bg-[#FBF9F5] border-2 border-[#676F5C] shadow-md ring-1 ring-[#676F5C]/30 hover:shadow-lg hover:-translate-y-0.5'
                    : 'bg-[#FBF9F5] border border-[#DDD5C7] hover:border-[#BDB6A8] hover:shadow-sm hover:-translate-y-0.5'
                }`}
              >
                {/* Badge if highlight */}
                {card.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#676F5C] text-white text-[9px] uppercase tracking-[0.18em] px-3 py-0.5 rounded-full font-medium shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{card.tag}</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-9 h-9 rounded-full bg-[#EAE4D7] flex items-center justify-center text-[#58614E]">
                      <Icon className="w-4 h-4" />
                    </div>
                    {!card.highlight && (
                      <span className="text-[10px] uppercase tracking-wider text-[#7A7670] font-medium bg-[#EFECE5] px-2.5 py-0.5 rounded-full">
                        {card.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-normal text-[#2C2A29] mb-2 leading-snug">
                    {card.title}
                  </h3>

                  <div className="flex items-baseline gap-1.5 mb-3">
                    <span className="font-serif text-2xl sm:text-3xl font-normal text-[#2C2A29]">
                      {card.price}
                    </span>
                    <span className="text-xs text-[#706D69] font-light">
                      / {card.duration}
                    </span>
                  </div>

                  <p className="text-xs text-[#5A5753] leading-relaxed font-light mb-4">
                    {card.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EAE4D7]">
                  <button
                    onClick={() => onOpenBooking(card.id)}
                    className="w-full text-[11px] uppercase tracking-[0.14em] font-medium text-[#525B4B] hover:text-[#2C2A29] py-1.5 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>{language === 'en' ? 'Book this' : 'Запази час'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action to Dedicated Pricing Page */}
        <div className="flex flex-col items-center justify-center text-center max-w-xl mx-auto space-y-3.5">
          <button
            onClick={onNavigateToPricing}
            className="inline-flex items-center justify-center gap-2.5 bg-[#676F5C] hover:bg-[#525949] text-white px-7 sm:px-9 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] group"
          >
            <span>{t.pricing.viewAllButton}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Direct Booking Link */}
          <button
            onClick={() => onOpenBooking()}
            className="text-xs text-[#63605C] hover:text-[#2C2A29] underline underline-offset-4 font-light transition-colors"
          >
            {t.pricing.directBookText} →
          </button>

          {/* Quick reassuring bullet points */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-[11px] sm:text-xs text-[#6D6A64]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#676F5C]" />
              {language === 'en' ? 'No hidden costs' : 'Без скрити разходи'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#676F5C]" />
              {language === 'en' ? 'Sofia cabinet or online' : 'Кабинет в София или онлайн'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#676F5C]" />
              {language === 'en' ? 'Confidential & safe' : 'Пълна конфиденциалност'}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
