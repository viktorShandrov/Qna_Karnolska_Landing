import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  Calendar, 
  Clock, 
  Phone, 
  Mail, 
  User, 
  MessageSquare, 
  Loader2, 
  AlertCircle, 
  Link2, 
  Check,
  ShieldCheck,
  MapPin,
  Sparkles,
  HeartHandshake
} from 'lucide-react';
import { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } from '../config/telegram';
import { useLanguage } from '../i18n/LanguageContext';
import { getBookingShareUrl, copyTextToClipboard } from '../utils/share';
import { CONTACT_DATA } from '../data/content';
import { LeafOrnament } from './LeafOrnament';

interface BookingPageProps {
  onNavigateToHome: (hash?: string) => void;
  initialServiceId?: string;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
}

const escapeHtml = (text: string): string => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
};

export const BookingPage: React.FC<BookingPageProps> = ({
  onNavigateToHome,
  initialServiceId
}) => {
  const { t, language } = useLanguage();

  const initialFormState = {
    name: '',
    email: '',
    phone: '',
    serviceId: initialServiceId || 'individual',
    date: '',
    timeSlot: 'morning',
    notes: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (initialServiceId) {
      setFormData(prev => ({ ...prev, serviceId: initialServiceId }));
    }
  }, [initialServiceId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopyLink = async () => {
    const url = getBookingShareUrl(formData.serviceId, language);
    const success = await copyTextToClipboard(url);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const currentServices = t.services.items;
  const selectedService = currentServices.find(s => s.id === formData.serviceId) || currentServices[0];

  const validateForm = (): boolean => {
    const errors: FieldErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedName) {
      errors.name = t.bookingModal.validation.nameRequired;
    } else if (trimmedName.length < 2) {
      errors.name = t.bookingModal.validation.nameMin;
    }

    const phoneRegex = /^[0-9+\s\-()]{6,20}$/;
    if (!trimmedPhone) {
      errors.phone = t.bookingModal.validation.phoneRequired;
    } else if (!phoneRegex.test(trimmedPhone)) {
      errors.phone = t.bookingModal.validation.phoneInvalid;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      errors.email = t.bookingModal.validation.emailRequired;
    } else if (!emailRegex.test(trimmedEmail)) {
      errors.email = t.bookingModal.validation.emailInvalid;
    }

    if (formData.date && formData.date < todayStr) {
      errors.date = t.bookingModal.validation.datePast;
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) {
      setError(language === 'en' ? 'Please correct the highlighted errors in the form.' : 'Моля, коригирайте маркираните грешки във формата.');
      return;
    }

    setLoading(true);

    try {
      const trimmedName = formData.name.trim();
      const trimmedPhone = formData.phone.trim();
      const trimmedEmail = formData.email.trim();
      const timeSlotKey = formData.timeSlot as 'morning' | 'afternoon' | 'evening';
      const timeOfDayText = t.bookingModal.timeSlots[timeSlotKey] || formData.timeSlot;
      const dateText = formData.date ? formData.date : (language === 'en' ? 'Not specified' : 'Не е посочена');
      const notesText = formData.notes.trim() ? formData.notes.trim() : (language === 'en' ? 'No notes' : 'Няма въведена бележка');
      const serviceText = selectedService.title;

      const messageText = 
        `🔔 <b>Нова заявка за час! (${language.toUpperCase()})</b>\n\n` +
        `👤 <b>Име:</b> ${escapeHtml(trimmedName)}\n` +
        `📞 <b>Телефон:</b> <a href="tel:${escapeHtml(trimmedPhone)}">${escapeHtml(trimmedPhone)}</a>\n` +
        `✉️ <b>Имейл:</b> ${escapeHtml(trimmedEmail)}\n` +
        `🛋️ <b>Услуга:</b> ${escapeHtml(serviceText)}\n` +
        `📅 <b>Предпочитана дата:</b> ${escapeHtml(dateText)}\n` +
        `⏰ <b>Удобно време:</b> ${escapeHtml(timeOfDayText)}\n` +
        `🌐 <b>Език на запитването:</b> ${language.toUpperCase()}\n` +
        `📝 <b>Бележка:</b> ${escapeHtml(notesText)}`;

      const endpoint = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: messageText,
          parse_mode: 'HTML'
        })
      });

      const resData = await response.json();

      if (!response.ok || !resData.ok) {
        throw new Error(resData?.description || 'Failed to send message to Telegram');
      }

      setFormData(initialFormState);
      setFieldErrors({});
      setIsSubmitted(true);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    } catch (err) {
      console.error('Telegram API submission error:', err);
      setError(t.bookingModal.validation.generalError);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
    if (fieldErrors[field as keyof FieldErrors]) {
      setFieldErrors(prev => ({ ...prev, [field]: undefined }));
    }

    if (field === 'serviceId' && typeof window !== 'undefined') {
      const hasEnPrefix = window.location.pathname.startsWith('/en') || language === 'en';
      const langPrefix = hasEnPrefix ? '/en' : '';
      const serviceSegment = value && value !== 'all' ? `/${encodeURIComponent(value)}` : '';
      const newPath = `${langPrefix}/booking${serviceSegment}`;

      const searchParams = new URLSearchParams(window.location.search);
      searchParams.delete('booking');
      searchParams.delete('book');
      const queryString = searchParams.toString() ? `?${searchParams.toString()}` : '';
      const cleanHash = window.location.hash.startsWith('#book') ? '' : window.location.hash;

      const newUrl = `${newPath}${queryString}${cleanHash}`;
      window.history.replaceState({ page: 'booking', serviceId: value }, '', newUrl);
    }
  };

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 pb-20 sm:pb-28 bg-[#FBF9F5] text-[#2C2A29]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Back Navigation Bar / Breadcrumbs */}
        <div className="mb-8 sm:mb-10 flex items-center justify-between gap-4">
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

          {/* Share Direct Booking Link Button */}
          <button
            type="button"
            onClick={handleCopyLink}
            className={`h-10 px-4 rounded-full flex items-center gap-2 text-xs font-serif transition-all duration-200 active:scale-95 border cursor-pointer ${
              copied
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold shadow-xs'
                : 'bg-[#EAE4D8]/80 hover:bg-[#DDD5C7] text-[#4A4846] hover:text-[#2C2A29] border-[#DDD5C7]'
            }`}
            title={copied ? (language === 'en' ? 'Direct link copied!' : 'Директният линк е копиран!') : (language === 'en' ? 'Copy direct booking link' : 'Копирай директен линк за споделяне')}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-[11px] font-medium">{language === 'en' ? 'Copied!' : 'Копиран!'}</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5 text-[#676F5C]" />
                <span className="text-[11px] tracking-wide">{language === 'en' ? 'Share link' : 'Сподели линк'}</span>
              </>
            )}
          </button>
        </div>

        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#747D68] font-semibold block mb-2">
            {language === 'en' ? 'SCHEDULE AN APPOINTMENT' : 'ЗАПАЗВАНЕ НА ЧАС'}
          </span>
          
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C2A29] font-normal tracking-wide leading-tight">
            {t.bookingModal.title}
          </h1>

          <p className="font-serif text-sm sm:text-base md:text-lg text-[#676F5C] italic mt-2.5 max-w-xl mx-auto">
            {t.bookingModal.subtitle}
          </p>

          <LeafOrnament className="w-10 h-5 text-[#747D68] mx-auto opacity-70 mt-3" />
        </div>

        {/* Main Grid: Form (Left 7 cols) & Contextual Info (Right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Form or Success Card */}
          <div className="lg:col-span-7 bg-[#F5F1EA] rounded-3xl border border-[#DDD5C7] shadow-sm p-6 sm:p-9 lg:p-10">
            {isSubmitted ? (
              /* Success Screen */
              <div className="text-center py-8 px-2 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-[#676F5C]/15 text-[#4E5848] flex items-center justify-center mb-6 border border-[#747D68]/30">
                  <CheckCircle className="w-12 h-12" />
                </div>

                <span className="text-xs uppercase tracking-[0.2em] text-[#747D68] font-semibold mb-2">
                  {language === 'en' ? 'REQUEST RECEIVED' : 'ЗАЯВКАТА Е ПРИЕТА'}
                </span>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#2C2A29] font-medium mb-3">
                  {t.bookingModal.success.title}
                </h2>

                <p className="font-serif text-sm sm:text-base text-[#4A4846] leading-relaxed max-w-md mb-8 font-light">
                  {t.bookingModal.success.message}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => onNavigateToHome()}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium bg-[#525D4D] hover:bg-[#3D4739] text-[#FBF9F5] transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.pricing.backToHome}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium bg-transparent hover:bg-[#EAE4D8] text-[#3D3A37] border border-[#DDD5C7] transition-all cursor-pointer active:scale-95"
                  >
                    <span>{language === 'en' ? 'Book Another Session' : 'Запази друг час'}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* The Booking Form */
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                
                {/* Service Selector */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4A4846] font-semibold mb-2">
                    {t.bookingModal.serviceLabel} *
                  </label>
                  <div className="relative">
                    <select
                      value={formData.serviceId}
                      onChange={(e) => handleInputChange('serviceId', e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#DDD5C7] rounded-2xl px-4 py-3.5 text-sm text-[#2C2A29] focus:outline-none focus:ring-2 focus:ring-[#747D68]/40 focus:border-[#747D68] transition-all cursor-pointer font-serif appearance-none shadow-xs"
                    >
                      {currentServices.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title} ({service.duration}) – {service.price}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#676F5C]">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4A4846] font-semibold mb-2">
                    {t.bookingModal.nameLabel} *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-4 h-4 text-[#8C8880]" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder={t.bookingModal.namePlaceholder}
                      className={`w-full bg-[#FAF7F2] border ${
                        fieldErrors.name ? 'border-red-400 focus:ring-red-300' : 'border-[#DDD5C7] focus:ring-[#747D68]/40 focus:border-[#747D68]'
                      } rounded-2xl pl-11 pr-4 py-3 text-sm text-[#2C2A29] placeholder-[#9E9A93] focus:outline-none focus:ring-2 transition-all font-sans shadow-xs`}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{fieldErrors.name}</span>
                    </p>
                  )}
                </div>

                {/* Contact: Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4846] font-semibold mb-2">
                      {t.bookingModal.phoneLabel} *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-3.5 w-4 h-4 text-[#8C8880]" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder={t.bookingModal.phonePlaceholder}
                        className={`w-full bg-[#FAF7F2] border ${
                          fieldErrors.phone ? 'border-red-400 focus:ring-red-300' : 'border-[#DDD5C7] focus:ring-[#747D68]/40 focus:border-[#747D68]'
                        } rounded-2xl pl-11 pr-4 py-3 text-sm text-[#2C2A29] placeholder-[#9E9A93] focus:outline-none focus:ring-2 transition-all font-sans shadow-xs`}
                      />
                    </div>
                    {fieldErrors.phone && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{fieldErrors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4846] font-semibold mb-2">
                      {t.bookingModal.emailLabel} *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 w-4 h-4 text-[#8C8880]" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder={t.bookingModal.emailPlaceholder}
                        className={`w-full bg-[#FAF7F2] border ${
                          fieldErrors.email ? 'border-red-400 focus:ring-red-300' : 'border-[#DDD5C7] focus:ring-[#747D68]/40 focus:border-[#747D68]'
                        } rounded-2xl pl-11 pr-4 py-3 text-sm text-[#2C2A29] placeholder-[#9E9A93] focus:outline-none focus:ring-2 transition-all font-sans shadow-xs`}
                      />
                    </div>
                    {fieldErrors.email && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{fieldErrors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Scheduling: Date & Time of Day */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Date */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4846] font-semibold mb-2">
                      {t.bookingModal.dateLabel}
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-3.5 w-4 h-4 text-[#8C8880]" />
                      <input
                        type="date"
                        min={todayStr}
                        value={formData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                        className={`w-full bg-[#FAF7F2] border ${
                          fieldErrors.date ? 'border-red-400 focus:ring-red-300' : 'border-[#DDD5C7] focus:ring-[#747D68]/40 focus:border-[#747D68]'
                        } rounded-2xl pl-11 pr-4 py-3 text-sm text-[#2C2A29] focus:outline-none focus:ring-2 transition-all font-sans shadow-xs`}
                      />
                    </div>
                    {fieldErrors.date && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{fieldErrors.date}</span>
                      </p>
                    )}
                  </div>

                  {/* Time Slot */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4846] font-semibold mb-2">
                      {t.bookingModal.timeSlotLabel}
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-3.5 w-4 h-4 text-[#8C8880]" />
                      <select
                        value={formData.timeSlot}
                        onChange={(e) => handleInputChange('timeSlot', e.target.value)}
                        className="w-full bg-[#FAF7F2] border border-[#DDD5C7] rounded-2xl pl-11 pr-8 py-3 text-sm text-[#2C2A29] focus:outline-none focus:ring-2 focus:ring-[#747D68]/40 focus:border-[#747D68] transition-all cursor-pointer font-serif appearance-none shadow-xs"
                      >
                        <option value="morning">{t.bookingModal.timeSlots.morning}</option>
                        <option value="afternoon">{t.bookingModal.timeSlots.afternoon}</option>
                        <option value="evening">{t.bookingModal.timeSlots.evening}</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#676F5C]">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4A4846] font-semibold mb-2">
                    {t.bookingModal.notesLabel}
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-3.5 w-4 h-4 text-[#8C8880]" />
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder={t.bookingModal.notesPlaceholder}
                      className="w-full bg-[#FAF7F2] border border-[#DDD5C7] rounded-2xl pl-11 pr-4 py-3 text-sm text-[#2C2A29] placeholder-[#9E9A93] focus:outline-none focus:ring-2 focus:ring-[#747D68]/40 focus:border-[#747D68] transition-all font-sans resize-none shadow-xs"
                    />
                  </div>
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#525D4D] hover:bg-[#3D4739] text-[#FBF9F5] py-4 rounded-2xl text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] border border-white/10"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{t.bookingModal.submitting}</span>
                      </>
                    ) : (
                      <span>{t.bookingModal.submitButton}</span>
                    )}
                  </button>
                  <p className="text-[11px] text-[#8C8880] text-center mt-3 font-serif">
                    {language === 'en'
                      ? 'No upfront payment required. Confidentiality is strictly respected.'
                      : 'Не се изисква предварително плащане. Пълна конфиденциалност и етика.'}
                  </p>
                </div>

              </form>
            )}
          </div>

          {/* Right Column: Practical Information & Confidence Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Consultation Details Card */}
            <div className="bg-[#F5F1EA] rounded-3xl border border-[#DDD5C7] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#E3DDD1]">
                <div className="w-9 h-9 rounded-full bg-[#EAE4D8] text-[#525D4D] flex items-center justify-center border border-[#DDD5C7]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-medium text-[#2C2A29]">
                    {language === 'en' ? 'What to Expect' : 'Какво да очаквате'}
                  </h3>
                  <span className="text-[11px] text-[#747D68] uppercase tracking-wider block">
                    {language === 'en' ? 'Initial Consultation' : 'Първа среща'}
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-[13px] text-[#4A4846] leading-relaxed">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#747D68] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#2C2A29] font-medium block">
                      {language === 'en' ? '50-minute dedicated session' : '50 минути посветено време'}
                    </strong>
                    <span className="text-[#67645E]">
                      {language === 'en'
                        ? 'Focused attention on your goals, challenges, and personal pace.'
                        : 'Фокусирано внимание върху вашите цели, предизвикателства и лично темпо.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#747D68] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#2C2A29] font-medium block">
                      {language === 'en' ? 'In-person or Online' : 'Присъствено или Онлайн'}
                    </strong>
                    <span className="text-[#67645E]">
                      {language === 'en'
                        ? 'Comfortable office in Sofia (Beli Brezi) or remote via Google Meet.'
                        : 'Уютен кабинет в София (Белите брези 14) или онлайн чрез Google Meet.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#747D68] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#2C2A29] font-medium block">
                      {language === 'en' ? 'Strict Confidentiality' : '100% Конфиденциалност'}
                    </strong>
                    <span className="text-[#67645E]">
                      {language === 'en'
                        ? 'Safe psychological space adhering to the European code of ethics.'
                        : 'Защитено пространство съгласно Етичния кодекс на психолога.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HeartHandshake className="w-4 h-4 text-[#747D68] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#2C2A29] font-medium block">
                      {language === 'en' ? 'Non-judgmental Space' : 'Без критика и осъждане'}
                    </strong>
                    <span className="text-[#67645E]">
                      {language === 'en'
                        ? 'A collaborative, empathic environment tailored to your growth.'
                        : 'Партньорски подход, съобразен изцяло с вашата индивидуалност.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Card */}
            <div className="bg-[#FAF7F2] rounded-3xl border border-[#DDD5C7] p-6 sm:p-7 shadow-xs space-y-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#747D68] font-semibold block">
                {language === 'en' ? 'URGENT OR DIRECT INQUIRY?' : 'БЪРЗА ВРЪЗКА И ВЪПРОСИ'}
              </span>

              <p className="font-serif text-xs sm:text-sm text-[#4A4846] leading-relaxed">
                {language === 'en'
                  ? 'Prefer to call or send a direct email before choosing a service?'
                  : 'Предпочитате директно обаждане или имате въпрос преди избора на услуга?'}
              </p>

              <div className="space-y-2.5 pt-1">
                <a
                  href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#F0EAE0] hover:bg-[#E8E0D2] text-[#2C2A29] transition-colors border border-[#DDD5C7] text-xs font-medium"
                >
                  <Phone className="w-4 h-4 text-[#525D4D]" />
                  <span>{CONTACT_DATA.phone}</span>
                </a>

                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#F0EAE0] hover:bg-[#E8E0D2] text-[#2C2A29] transition-colors border border-[#DDD5C7] text-xs font-medium"
                >
                  <Mail className="w-4 h-4 text-[#525D4D]" />
                  <span>{CONTACT_DATA.email}</span>
                </a>
              </div>

              <div className="pt-2 text-[11px] text-[#706D69] flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#747D68]" />
                <span>{CONTACT_DATA.hours}</span>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Back Navigation Button */}
        <div className="mt-12 pt-8 border-t border-[#DDD5C7]/70 flex items-center justify-start">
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
  );
};
