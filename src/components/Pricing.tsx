import React, { useState } from 'react';
import { LeafOrnament } from './LeafOrnament';
import { useLanguage } from '../i18n/LanguageContext';
import { Clock, MapPin, ArrowRight } from 'lucide-react';
import { PricingItem } from '../data/content';

interface PricingProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenBooking }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'individual' | 'corporate'>('individual');

  const filteredItems = t.pricing.items.filter(item => item.category === activeTab);

  return (
    <section id="pricing" className="py-16 sm:py-24 md:py-32 bg-[#F6F2EA] border-t border-[#E8E2D7]/60">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#747D68] font-medium block mb-2">
            {language === 'en' ? 'TRANSPARENCY & VALUE' : 'ПРОЗРАЧНОСТ И СТОЙНОСТ'}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#2C2A29] uppercase tracking-[0.2em] mb-2">
            {t.pricing.sectionTitle}
          </h2>
          <div className="flex justify-center -mt-1 mb-4">
            <LeafOrnament withLines={false} className="w-8 h-8 md:w-10 md:h-10 text-[#676F5C]" />
          </div>
          <p className="font-serif text-sm sm:text-base md:text-lg text-[#5A5753] font-normal leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex justify-center mb-10 sm:mb-14">
          <div className="inline-flex p-1.5 rounded-full bg-[#EAE4D7] border border-[#DDD5C7]">
            <button
              onClick={() => setActiveTab('individual')}
              className={`px-5 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm uppercase tracking-wider font-medium transition-all duration-300 ${
                activeTab === 'individual'
                  ? 'bg-[#676F5C] text-white shadow-sm'
                  : 'text-[#4A4846] hover:text-[#2C2A29]'
              }`}
            >
              {t.pricing.individualTab}
            </button>
            <button
              onClick={() => setActiveTab('corporate')}
              className={`px-5 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm uppercase tracking-wider font-medium transition-all duration-300 ${
                activeTab === 'corporate'
                  ? 'bg-[#676F5C] text-white shadow-sm'
                  : 'text-[#4A4846] hover:text-[#2C2A29]'
              }`}
            >
              {t.pricing.corporateTab}
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {filteredItems.map((item: PricingItem) => {
            const title = language === 'en' ? item.titleEn : item.title;
            const duration = language === 'en' ? item.durationEn : item.duration;
            const format = language === 'en' ? item.formatEn : item.format;
            const description = language === 'en' ? item.descriptionEn : item.description;

            return (
              <div
                key={item.id}
                className={`bg-[#FBF9F5] rounded-3xl p-6 sm:p-8 flex flex-col justify-between border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative ${
                  item.popular
                    ? 'border-[#676F5C] shadow-md ring-1 ring-[#676F5C]/40'
                    : 'border-[#E2DDD5]'
                }`}
              >
                {/* Popular Badge */}
                {item.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#676F5C] text-white text-[9px] uppercase tracking-[0.2em] px-3.5 py-1 rounded-full font-medium shadow-sm">
                    {t.pricing.popularBadge}
                  </div>
                )}

                <div>
                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl font-normal text-[#2C2A29] mb-3 leading-snug">
                    {title}
                  </h3>

                  {/* Price */}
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
                    <p className="text-xs sm:text-sm text-[#5A5753] leading-relaxed mb-6 font-light">
                      {description}
                    </p>
                  )}

                  {/* Metadata */}
                  <div className="space-y-2 mb-8">
                    {duration && (
                      <div className="flex items-center gap-2 text-xs text-[#63605C]">
                        <Clock className="w-3.5 h-3.5 text-[#747D68] flex-shrink-0" />
                        <span><strong>{t.pricing.durationLabel}</strong> {duration}</span>
                      </div>
                    )}
                    {format && (
                      <div className="flex items-center gap-2 text-xs text-[#63605C]">
                        <MapPin className="w-3.5 h-3.5 text-[#747D68] flex-shrink-0" />
                        <span><strong>{t.pricing.formatLabel}</strong> {format}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => onOpenBooking(item.id)}
                  className={`w-full py-3 px-5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-sm ${
                    item.popular
                      ? 'bg-[#676F5C] hover:bg-[#525949] text-white shadow'
                      : 'border border-[#BDB6A8] hover:border-[#676F5C] hover:bg-[#676F5C] text-[#2C2A29] hover:text-white'
                  }`}
                >
                  <span>{activeTab === 'individual' ? t.pricing.bookButton : t.pricing.inquireButton}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Reassurance Note */}
        <div className="mt-12 sm:mt-16 text-center max-w-2xl mx-auto bg-[#EDE7DC]/70 border border-[#DDD5C7] rounded-2xl p-5 sm:p-6">
          <p className="text-xs sm:text-sm text-[#4E4B47] leading-relaxed font-light">
            ✨ {t.pricing.note}
          </p>
        </div>

      </div>
    </section>
  );
};
