import React from 'react';
import { LeafOrnament } from './LeafOrnament';
import { useLanguage } from '../i18n/LanguageContext';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { CONTACT_DATA } from '../data/content';

// Multi-color authentic Google "G" icon
const GoogleIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </svg>
);

// Google 5-Star Rating
const StarRating: React.FC<{ count?: number; className?: string }> = ({ count = 5, className = "w-4 h-4" }) => (
  <div className="flex items-center gap-1" aria-label={`${count} от 5 звезди`}>
    {[...Array(count)].map((_, i) => (
      <svg
        key={i}
        className={`${className} fill-[#FBBC04] text-[#FBBC04]`}
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export const Testimonials: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#4F594A] text-[#FBF9F5] relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-cream-200 font-medium block mb-2 flex items-center justify-center gap-2">
            <GoogleIcon className="w-4 h-4" />
            <span>{t.testimonials.badge || (language === 'en' ? 'VERIFIED GOOGLE REVIEWS' : 'ПРОВЕРЕНИ ОТЗИВИ В GOOGLE')}</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[0.22em] text-[#FBF9F5] uppercase mb-2">
            {t.testimonials.sectionTitle}
          </h2>
          <div className="flex justify-center -mt-1 mb-4">
            <LeafOrnament withLines={false} className="w-8 h-8 md:w-10 md:h-10 text-[#FBF9F5]/80" />
          </div>
          
          {/* Google 5.0 Trust Badge */}
          <div className="inline-flex items-center gap-3 bg-[#3D4638] px-5 py-2 rounded-full border border-white/15 shadow-sm">
            <GoogleIcon className="w-4 h-4" />
            <span className="font-serif text-sm font-medium text-white">5.0</span>
            <StarRating count={5} className="w-3.5 h-3.5" />
            <span className="text-xs text-[#C8CEC4] font-light hidden sm:inline">• 100% положителни оценки</span>
          </div>
        </div>

        {/* 2-Column Google Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8 items-stretch max-w-6xl mx-auto mb-12">
          {t.testimonials.items.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#2B3426]/95 border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl transition-all duration-300 hover:border-white/30 hover:shadow-2xl relative"
            >
              <div>
                {/* Reviewer Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    {/* Circle Avatar with Initial */}
                    <div className={`w-11 h-11 rounded-full ${testimonial.avatarColor || 'bg-[#1976D2]'} text-white font-medium text-base flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      {testimonial.initial || testimonial.author.charAt(0)}
                    </div>

                    <div>
                      <a
                        href={CONTACT_DATA.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-sm sm:text-base text-white hover:text-cream-200 transition-colors inline-flex items-center gap-1.5 group"
                      >
                        <span>{testimonial.author}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#9AA0A6] group-hover:text-white transition-colors" />
                      </a>
                      <span className="block text-xs text-[#A6ADA1] font-light mt-0.5">
                        {testimonial.reviewCount || (language === 'en' ? 'Verified Review' : 'Проверен отзив')}
                      </span>
                    </div>
                  </div>

                  {/* Google watermark icon */}
                  <div className="p-1.5 rounded-full bg-white/5 border border-white/10 flex-shrink-0">
                    <GoogleIcon className="w-4 h-4" />
                  </div>
                </div>

                {/* Star Rating & Time & NEW Badge */}
                <div className="flex items-center gap-2.5 mb-4">
                  <StarRating count={testimonial.rating || 5} className="w-4 h-4" />
                  <span className="text-xs text-[#B5BCB0] font-light">
                    {testimonial.date || 'наскоро'}
                  </span>
                  {testimonial.isNew && (
                    <span className="bg-[#3C4043] text-white text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold">
                      NEW
                    </span>
                  )}
                </div>

                {/* Review Quote Text */}
                <p className="font-serif text-sm sm:text-base lg:text-[17px] text-[#FBF9F5]/95 leading-relaxed font-light">
                  {testimonial.quote}
                </p>
              </div>

              {/* Owner Response Box */}
              {testimonial.ownerReply && (
                <div className="bg-[#1E251B]/85 rounded-2xl p-4 sm:p-5 border-l-4 border-[#747D68] mt-6 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#525D4D] text-[#FBF9F5] font-serif text-[10px] flex items-center justify-center font-normal border border-white/20">
                        ЯК
                      </div>
                      <span className="text-xs font-medium text-white">
                        {testimonial.ownerReply.author}
                      </span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4285F4] flex-shrink-0" />
                      <span className="text-[10px] uppercase tracking-wider text-[#A6ADA1] font-medium hidden sm:inline">
                        ({testimonial.ownerReply.role})
                      </span>
                    </div>

                    <span className="text-[11px] text-[#A6ADA1] font-light">
                      {testimonial.ownerReply.date}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#E0E6DC] leading-relaxed font-light pl-8">
                    {testimonial.ownerReply.text}
                  </p>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Bottom CTA to Google Maps */}
        <div className="text-center">
          <a
            href={CONTACT_DATA.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#3D4638] hover:bg-[#323A2E] text-white px-7 py-3 rounded-full text-xs uppercase tracking-[0.16em] font-medium border border-white/20 shadow-sm transition-all duration-300 hover:scale-105"
          >
            <GoogleIcon className="w-4 h-4" />
            <span>{t.testimonials.googleMapsButton || (language === 'en' ? 'VIEW ALL REVIEWS ON GOOGLE' : 'ВИЖТЕ ВСИЧКИ ОТЗИВИ В GOOGLE MAPS')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
