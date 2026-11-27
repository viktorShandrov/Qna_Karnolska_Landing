import React, { useState } from 'react';
import { LeafOrnament } from './LeafOrnament';
import { CheckCircle2, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking: _onOpenBooking }) => {
  const [showExtended, setShowExtended] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const { t, language } = useLanguage();

  const additionalPhotos = [
    { 
      src: '/yana_images/about.png', 
      alt: language === 'en' ? 'Yana Karnolska – Psychologist' : 'Яна Кърнолска – Психолог' 
    },
    { 
      src: '/yana_images/2026-11-09 (1).png', 
      alt: language === 'en' ? 'Yana Karnolska during consultation' : 'Яна Кърнолска по време на консултация' 
    },
    { 
      src: '/yana_images/2026-11-09 (2).png', 
      alt: language === 'en' ? 'Yana Karnolska – Psychologist Sofia' : 'Яна Кърнолска – Психолог София' 
    },
    { 
      src: '/yana_images/2026-11-09 (3).png', 
      alt: language === 'en' ? 'Yana Karnolska in her cabinet' : 'Яна Кърнолска в кабинета' 
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#525D4D] text-[#FBF9F5] relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: YouTube Shorts Video */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-[310px] rounded-2xl sm:rounded-3xl shadow-2xl border border-white/15 overflow-hidden" style={{ aspectRatio: '9/16' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={
                  showVideo
                    ? "https://www.youtube.com/embed/qW8R2LAJEvc?rel=0&modestbranding=1&playsinline=1&autoplay=1"
                    : "https://www.youtube.com/embed/qW8R2LAJEvc?rel=0&modestbranding=1&playsinline=1"
                }
                title={t.about.imageAlt}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              {/* Thumbnail overlay */}
              {!showVideo && (
                <button
                  onClick={() => setShowVideo(true)}
                  className="absolute inset-0 w-full h-full group cursor-pointer border-0 p-0 bg-transparent"
                  aria-label="Пусни видео"
                >
                  {/* Thumbnail image */}
                  <img
                    src="/YouTube/thumbnail-hello.webp"
                    alt="Яна Кърнолска – видео"
                    className="absolute inset-0 w-full h-full object-cover"
                    draggable={false}
                  />

                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-300" />

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative flex items-center justify-center">
                      {/* Pulsing ring */}
                      <div className="absolute w-20 h-20 rounded-full bg-white/20 animate-ping group-hover:bg-white/30" />
                      {/* Button circle */}
                      <div className="relative w-16 h-16 rounded-full bg-white/90 group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-2xl flex items-center justify-center">
                        {/* Play triangle */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-7 h-7 text-[#525D4D] ml-1"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Text & Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.25em] text-[#FBF9F5] uppercase">
              {t.about.sectionTitle}
            </h2>

            {/* Botanical Leaf Ornament */}
            <div className="my-1.5">
              <LeafOrnament withLines={false} className="w-10 h-10 text-[#FBF9F5]/80" />
            </div>

            {/* Paragraphs in pure classical Serif upright */}
            <div className="space-y-4 text-[#FBF9F5]/95 font-serif text-lg lg:text-[22.5px] leading-relaxed font-normal mt-4 mb-7 max-w-2xl">
              {t.about.paragraphs.map((p, idx) => (
                <p key={idx}>
                  {p}
                </p>
              ))}

              {showExtended && (
                <div className="pt-4 space-y-3 text-base text-[#FBF9F5]/90 border-t border-white/20 mt-4 animate-fadeIn">
                  <p className="leading-relaxed font-serif">
                    {t.about.extendedBio}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
                    {t.about.credentials.map((cred, idx) => (
                      <div key={idx} className={`flex items-center gap-2 ${idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                        <CheckCircle2 className="w-4 h-4 text-cream-300 flex-shrink-0" />
                        <span className="font-serif text-sm">{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Button */}
            <div>
              <button
                onClick={() => setShowExtended(!showExtended)}
                className="bg-[#6B7563] hover:bg-[#5E6856] text-[#FBF9F5] px-8 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-normal transition-all duration-300 shadow-none hover:shadow-sm active:scale-95"
              >
                {showExtended ? t.about.ctaButtonLess : t.about.ctaButtonMore}
              </button>
            </div>

          </div>

        </div>

        {/* ============================================================== */}
        {/* EXPANDED STATE: ROOM PHOTO WITH CAPTION + GALLERY OF 3 PHOTOS */}
        {/* ============================================================== */}
        {showExtended && (
          <div className="mt-14 sm:mt-20 pt-10 border-t border-white/20 animate-fadeIn space-y-12">
            
            {/* Room Photo Card with Detailed Caption */}
            <div className="bg-[#444E3F] rounded-3xl overflow-hidden border border-white/15 shadow-2xl grid grid-cols-1 md:grid-cols-12 items-center">
              <div className="md:col-span-7 h-[280px] sm:h-[350px] md:h-[400px] overflow-hidden relative">
                <img
                  src="/yana_images/room.png"
                  alt={language === 'en' ? 'Psychological cabinet in Sofia - Beli Brezi' : 'Кабинет по психология в София - Белите брези'}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="md:col-span-5 p-7 sm:p-9 lg:p-11 flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-[0.25em] text-cream-200 font-medium block mb-2.5">
                  {language === 'en' ? 'CABINET & ATMOSPHERE' : 'КАБИНЕТ И АТМОСФЕРА'}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FBF9F5] mb-3 leading-snug">
                  {language === 'en' ? 'The Cabinet in Sofia' : 'Кабинетът в София'}
                </h3>
                <p className="font-serif text-sm sm:text-base text-[#FBF9F5]/90 leading-relaxed font-light mb-5">
                  {language === 'en'
                    ? 'A quiet, confidential space in Beli Brezi, Sofia, designed with warmth and natural light to help you feel completely secure, unhurried, and genuinely heard.'
                    : 'Уютно, защитено и спокойно пространство в кв. Белите брези, създадено с естествена светлина и комфорт, за да се чувствате в пълна сигурност, дискретност и разбиране.'}
                </p>
                <div className="flex items-center gap-2.5 text-xs text-cream-200/90 pt-3 border-t border-white/10">
                  <MapPin className="w-4 h-4 text-cream-200 flex-shrink-0" />
                  <span className="font-light tracking-wide">
                    {language === 'en' ? 'Sofia, Beli Brezi, bl. 14 / Secure Online' : 'София, ж.к. Белите брези, бл. 14 / Онлайн'}
                  </span>
                </div>
              </div>
            </div>

            {/* Additional Photos Gallery (3 pictures) */}
            <div>
              <div className="text-center max-w-xl mx-auto mb-8">
                <span className="text-[10px] uppercase tracking-[0.25em] text-cream-200 font-medium block mb-1.5">
                  {language === 'en' ? 'PROFESSIONAL ENVIRONMENT' : 'ПРОФЕСИОНАЛНА СРЕДА'}
                </span>
                <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#FBF9F5]">
                  {language === 'en' ? 'Consultations & Practice' : 'В работния процес'}
                </h4>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8">
                {additionalPhotos.map((photo, idx) => (
                  <div
                    key={idx}
                    className="group relative rounded-2xl overflow-hidden aspect-[3/4] border border-white/15 shadow-lg bg-[#444E3F]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
