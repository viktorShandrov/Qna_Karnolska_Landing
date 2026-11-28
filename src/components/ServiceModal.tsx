import React, { useEffect } from 'react';
import { X, CheckCircle2, Clock, Calendar } from 'lucide-react';
import { ServiceItem } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookThisService: (serviceId: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service: rawService,
  onClose,
  onBookThisService
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (rawService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [rawService]);

  if (!rawService) return null;

  // Use localized service details if available
  const localizedService = t.services.items.find(s => s.id === rawService.id) || rawService;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#2C2A29]/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-[#FBF9F5] w-full max-w-2xl rounded-3xl border border-[#E2DDD5] shadow-2xl overflow-hidden z-10 my-8 transform transition-all duration-300 max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-cream-200 hover:bg-cream-300 text-[#4A4846] flex items-center justify-center transition-colors z-20 focus:outline-none"
          aria-label={t.serviceModal.closeLabel}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            
            {/* Arched image */}
            <div className="sm:col-span-5 flex justify-center">
              <div className="w-full max-w-[200px] aspect-[3/4] overflow-hidden rounded-t-[120px] rounded-b-xl relative bg-[#E5DFD4] shadow-md">
                <img
                  src={localizedService.image || '/services/service-individual.webp'}
                  alt={localizedService.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Details */}
            <div className="sm:col-span-7 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#747D68] font-semibold">
                  {t.serviceModal.badge}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2C2A29] uppercase tracking-wide mt-1">
                  {localizedService.title}
                </h3>
                {localizedService.subtitle && (
                  <p className="text-xs text-[#747D68] font-medium mt-1 mb-3 italic">
                    {localizedService.subtitle}
                  </p>
                )}

                {/* Duration & Price Badge Bar */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#605D59] mb-4 pb-3 border-b border-[#EAE4D7]">
                  {localizedService.duration && (
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#747D68]" />
                      <span>{t.serviceModal.durationLabel} <strong>{localizedService.duration}</strong></span>
                    </div>
                  )}
                  {localizedService.price && (
                    <div className="flex items-center gap-1.5 bg-[#EAE4D7]/70 px-2.5 py-0.5 rounded-full">
                      <span>{t.serviceModal.priceLabel}</span>
                      <strong className="text-[#2C2A29] font-medium">{localizedService.price}</strong>
                    </div>
                  )}
                </div>

                <p className="text-xs text-[#4A4846] leading-relaxed font-light mb-4">
                  {localizedService.fullDescription}
                </p>

                {/* Techniques tag list if present */}
                {localizedService.techniques && localizedService.techniques.length > 0 && (
                  <div className="mb-4 bg-[#F2EEE6] p-3 rounded-xl border border-[#E2DDD5]">
                    <h4 className="text-[10px] uppercase tracking-wider text-[#676F5C] font-medium mb-1.5">
                      {t.serviceModal.techniquesTitle}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {localizedService.techniques.map((tech, idx) => (
                        <span key={idx} className="bg-white text-[#3C3A38] text-[11px] px-2.5 py-0.5 rounded-md border border-[#DCD5C9]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Suitable for list */}
                {localizedService.suitableFor && localizedService.suitableFor.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-[11px] uppercase tracking-wider text-[#2C2A29] font-medium mb-2">
                      {t.serviceModal.suitableForTitle}
                    </h4>
                    <ul className="space-y-1.5">
                      {localizedService.suitableFor.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-xs text-[#4A4846]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#676F5C] flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Book Button */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    const id = localizedService.id;
                    onClose();
                    onBookThisService(id);
                  }}
                  className="w-full bg-[#676F5C] hover:bg-[#4E5848] text-white py-3 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-all shadow text-center flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t.serviceModal.bookButton}</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
