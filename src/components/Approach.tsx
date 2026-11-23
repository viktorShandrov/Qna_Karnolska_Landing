import React from 'react';
import { LeafOrnament } from './LeafOrnament';
import { useLanguage } from '../i18n/LanguageContext';

export const Approach: React.FC = () => {
  const { t } = useLanguage();

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'cbt':
        return (
          // Brain / Cognitive connections icon
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 stroke-current">
            <path
              d="M18 12C14.5 12 12 14.5 12 18C12 19.5 12.5 21 13.5 22C11 23.5 10 26 10 28.5C10 32 13 34.5 16 34.5C16.5 34.5 17 34.4 17.5 34.2C18.5 36.5 21 38 24 38C27 38 29.5 36.5 30.5 34.2C31 34.4 31.5 34.5 32 34.5C35 34.5 38 32 38 28.5C38 26 37 23.5 34.5 22C35.5 21 36 19.5 36 18C36 14.5 33.5 12 30 12C28.5 12 27 12.8 26 14C25 13 23.5 12 22 12C20.5 12 19.2 12.8 18 14"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M24 16V36" strokeWidth="1.1" strokeDasharray="2 2" />
            <path d="M17 24C20 22 28 22 31 24" strokeWidth="1.1" />
          </svg>
        );
      case 'growth':
      case 'leaf':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 stroke-current">
            <path
              d="M9 39C12 37 15 32 17 28M17 28C13 20 18 9 36 7C39 23 28 31 17 28Z"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M17 28C22 22 28 15 35 8" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M22 22L27 17" strokeWidth="1.0" strokeLinecap="round" />
            <path d="M26 17L31 12" strokeWidth="1.0" strokeLinecap="round" />
          </svg>
        );
      case 'sports':
        return (
          // Concentric target / Peak performance
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 stroke-current">
            <circle cx="24" cy="24" r="16" strokeWidth="1.3" />
            <circle cx="24" cy="24" r="10" strokeWidth="1.1" />
            <circle cx="24" cy="24" r="4" strokeWidth="1.3" />
            <path d="M24 4V10M24 38V44M4 24H10M38 24H44" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        );
      case 'organizational':
        return (
          // Organizational architecture & leadership
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 stroke-current">
            <rect x="8" y="14" width="32" height="24" rx="3" strokeWidth="1.3" />
            <path d="M18 14V10C18 8.89543 18.8954 8 20 8H28C29.1046 8 30 8.89543 30 10V14" strokeWidth="1.3" />
            <path d="M8 24H40" strokeWidth="1.1" />
            <circle cx="24" cy="24" r="2" fill="currentColor" />
          </svg>
        );
      case 'systemic':
        return (
          // Systemic network & interpersonal circles
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 stroke-current">
            <circle cx="24" cy="14" r="5" strokeWidth="1.3" />
            <circle cx="13" cy="32" r="5" strokeWidth="1.3" />
            <circle cx="35" cy="32" r="5" strokeWidth="1.3" />
            <path d="M20 18L15 27M28 18L33 27M18 32H30" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        );
      case 'psychoeducation':
        return (
          // Book / Knowledge compass
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 stroke-current">
            <path
              d="M8 36C12 34 18 34 24 37C30 34 36 34 40 36V12C36 10 30 10 24 13C18 10 12 10 8 12V36Z"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M24 13V37" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        );
      case 'heart':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 stroke-current">
            <path
              d="M24 38.5C24 38.5 9 27.5 9 17C9 11.5 13.5 7 19 7C22.2 7 24 9 24 9C24 9 25.8 7 29 7C34.5 7 39 11.5 39 17C39 27.5 24 38.5 24 38.5Z"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 stroke-current">
            <circle cx="24" cy="24" r="14" strokeWidth="1.3" />
          </svg>
        );
    }
  };

  return (
    <section id="approach" className="py-20 sm:py-28 md:py-32 bg-[#FBF9F5]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#747D68] font-medium block mb-2">
            METHODOLOGY & SCIENCE
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#2C2A29] uppercase tracking-[0.2em] mb-2">
            {t.approach.sectionTitle}
          </h2>
          <div className="flex justify-center -mt-1 mb-4">
            <LeafOrnament withLines={false} className="w-8 h-8 md:w-10 md:h-10 text-[#676F5C]" />
          </div>
          <p className="font-serif text-sm sm:text-base md:text-lg text-[#5A5753] font-normal leading-relaxed">
            {t.approach.subtitle}
          </p>
        </div>

        {/* 6 Methodological Approaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto items-stretch">
          {t.approach.items.map((item) => (
            <div 
              key={item.id} 
              className="bg-[#F4F0E8]/70 hover:bg-[#F4F0E8] rounded-3xl p-7 sm:p-8 flex flex-col items-center text-center border border-[#E5DFD4] transition-all duration-300 hover:shadow-md hover:-translate-y-1 group"
            >
              <div className="mb-5 text-[#676F5C] transition-transform duration-300 group-hover:scale-110 p-3 rounded-2xl bg-white/70 shadow-sm">
                {renderIcon(item.iconName)}
              </div>

              <h3 className="font-serif text-base sm:text-lg font-normal text-[#2C2A29] mb-3 leading-snug">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#504D49] leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
