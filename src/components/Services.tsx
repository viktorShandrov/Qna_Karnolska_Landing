import React, { useState } from 'react';
import { LeafOrnament } from './LeafOrnament';
import { ServiceItem } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';
import { Sparkles, Clock, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenBooking?: (serviceName?: string) => void;
  onNavigateToPricing?: () => void;
}

type TabType = 'all' | 'individual' | 'sports' | 'business' | 'group';

export const Services: React.FC<ServicesProps> = ({ onSelectService, onNavigateToPricing }) => {
  const { t, language } = useLanguage();
  const [selectedTab, setSelectedTab] = useState<TabType>('individual');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const allItems = t.services.items;
  const filteredItems = selectedTab === 'all'
    ? allItems
    : allItems.filter(item => item.category === selectedTab);

  const INITIAL_VISIBLE_COUNT = 6;
  const visibleItems = isExpanded ? filteredItems : filteredItems.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMoreItems = filteredItems.length > INITIAL_VISIBLE_COUNT;

  const handleTabChange = (tab: TabType) => {
    setSelectedTab(tab);
    setIsExpanded(false);
  };

  return (
    <section id="services" className="py-16 sm:py-24 md:py-32 bg-[#FBF9F5]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#747D68] font-medium block mb-2">
            {language === 'en' ? 'COMPREHENSIVE PSYCHOLOGY' : 'ПРОФЕСИОНАЛНА ПРАКТИКА'}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#2C2A29] uppercase tracking-[0.2em] mb-2">
            {t.services.sectionTitle}
          </h2>
          <div className="flex justify-center -mt-1 mb-4">
            <LeafOrnament withLines={false} className="w-8 h-8 md:w-10 md:h-10 text-[#676F5C]" />
          </div>
          <p className="font-serif text-sm sm:text-base md:text-lg text-[#5A5753] font-normal leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 sm:mb-16">
          <button
            onClick={() => handleTabChange('individual')}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 ${
              selectedTab === 'individual'
                ? 'bg-[#676F5C] text-white shadow-sm'
                : 'bg-[#F2EEE6] text-[#4A4846] hover:bg-[#EAE4D7] border border-[#DDD5C7]'
            }`}
          >
            {t.services.tabs.individual}
          </button>
          <button
            onClick={() => handleTabChange('sports')}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 ${
              selectedTab === 'sports'
                ? 'bg-[#676F5C] text-white shadow-sm'
                : 'bg-[#F2EEE6] text-[#4A4846] hover:bg-[#EAE4D7] border border-[#DDD5C7]'
            }`}
          >
            {t.services.tabs.sports}
          </button>
          <button
            onClick={() => handleTabChange('business')}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 ${
              selectedTab === 'business'
                ? 'bg-[#676F5C] text-white shadow-sm'
                : 'bg-[#F2EEE6] text-[#4A4846] hover:bg-[#EAE4D7] border border-[#DDD5C7]'
            }`}
          >
            {t.services.tabs.business}
          </button>
          <button
            onClick={() => handleTabChange('group')}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 ${
              selectedTab === 'group'
                ? 'bg-[#676F5C] text-white shadow-sm'
                : 'bg-[#F2EEE6] text-[#4A4846] hover:bg-[#EAE4D7] border border-[#DDD5C7]'
            }`}
          >
            {t.services.tabs.group}
          </button>
          <button
            onClick={() => handleTabChange('all')}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 ${
              selectedTab === 'all'
                ? 'bg-[#676F5C] text-white shadow-sm'
                : 'bg-[#F2EEE6] text-[#4A4846] hover:bg-[#EAE4D7] border border-[#DDD5C7]'
            }`}
          >
            {t.services.tabs.all} ({allItems.length})
          </button>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-9 items-stretch">
          {visibleItems.map((service) => (
            <div
              key={service.id}
              className="bg-[#F4F0E8] w-full mx-auto rounded-t-[120px] sm:rounded-t-[140px] rounded-b-3xl overflow-hidden flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 group border border-[#E8E2D7]/80"
            >
              
              {/* Arched Top Image */}
              <div className="w-full max-h-[220px] sm:max-h-[240px] aspect-[4/3.5] overflow-hidden rounded-t-[120px] sm:rounded-t-[140px] relative bg-[#E8E2D7]">
                <img
                  src={service.image || '/services/service-individual.webp'}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {service.price && (
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-medium text-[#2C2A29] shadow-sm">
                    {service.price}
                  </div>
                )}
              </div>

              {/* Card Content Area */}
              <div className="p-6 sm:p-7 flex flex-col items-center flex-grow w-full justify-between">
                <div>
                  {/* Category Pill */}
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#747D68] font-semibold block mb-2">
                    {service.category === 'sports' 
                      ? (language === 'en' ? 'Sports' : 'Спорт') 
                      : service.category === 'business'
                        ? (language === 'en' ? 'Business' : 'Бизнес')
                        : service.category === 'group'
                          ? (language === 'en' ? 'Group' : 'Група')
                          : (language === 'en' ? 'Individual' : 'Личностно')}
                  </span>

                  {/* Title */}
                  <h3 className="font-serif text-base sm:text-lg font-normal text-[#2C2A29] uppercase tracking-wider mb-2.5 leading-snug">
                    {service.title}
                  </h3>

                  {/* Duration indication */}
                  {service.duration && (
                    <div className="flex items-center justify-center gap-1.5 text-xs text-[#706D69] mb-3">
                      <Clock className="w-3 h-3 text-[#747D68]" />
                      <span>{service.duration}</span>
                    </div>
                  )}

                  {/* Short Description */}
                  <p className="font-serif text-sm sm:text-base text-[#4A4846] leading-relaxed font-normal mb-6 line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Outlined Pill Button */}
                <button
                  onClick={() => onSelectService(service as ServiceItem)}
                  className="border border-[#BDB6A8] hover:border-[#676F5C] hover:bg-[#676F5C] text-[#2C2A29] hover:text-white rounded-full py-2 px-6 sm:px-7 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-normal transition-all duration-300 shadow-none hover:shadow-sm active:scale-95"
                >
                  {t.services.learnMore}
                </button>

              </div>

            </div>
          ))}
        </div>

        {/* View More / Less Toggle Button */}
        {hasMoreItems && (
          <div className="text-center mt-12">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2 bg-[#EAE4D7] hover:bg-[#DDD5C7] text-[#2C2A29] px-7 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300"
            >
              <span>{isExpanded ? t.services.viewLess : `${t.services.viewAll} (${filteredItems.length})`}</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        )}

        {/* Dedicated Sports Psychology Techniques Section (Highlighted when sports or all is active) */}
        {(selectedTab === 'sports' || selectedTab === 'all') && (
          <div className="mt-20 pt-16 border-t border-[#E8E2D7]">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#747D68] font-medium block mb-1">
                {language === 'en' ? 'SPORTS SCIENCE TOOLKIT' : 'СПОРТНО-МЕНТАЛЕН ИНСТРУМЕНТАРИУМ'}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#2C2A29] uppercase tracking-wider mb-2">
                {t.services.sportsTechniquesTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C5955] font-light">
                {t.services.sportsTechniquesSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {t.services.techniques.map((tech) => (
                <div 
                  key={tech.id} 
                  className="bg-[#F4F0E8] rounded-2xl p-5 border border-[#E5DFD4] hover:border-[#676F5C] transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#676F5C] flex-shrink-0" />
                    <h4 className="font-serif text-sm font-semibold text-[#2C2A29]">
                      {language === 'en' ? tech.nameEn : tech.name}
                    </h4>
                  </div>
                  <p className="text-xs text-[#504D49] leading-relaxed font-light">
                    {language === 'en' ? tech.descriptionEn : tech.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick CTA to Full Pricing */}
        <div className="mt-16 text-center">
          <button
            onClick={() => {
              if (onNavigateToPricing) {
                onNavigateToPricing();
              } else {
                const el = document.getElementById('pricing');
                el?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#676F5C] hover:text-[#4A5141] font-medium border-b border-[#676F5C]/40 pb-1 hover:border-[#676F5C] transition-colors"
          >
            <span>{language === 'en' ? 'View transparent service pricing table & filters' : 'Вижте подробния ценоразпис на услугите и филтри'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
