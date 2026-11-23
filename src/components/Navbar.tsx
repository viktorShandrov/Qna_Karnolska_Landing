import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { MonogramLogo } from './MonogramLogo';
import { CONTACT_DATA } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  onOpenBooking: () => void;
  isPricingPage?: boolean;
  isBookingPage?: boolean;
  onNavigateToPricing?: () => void;
  onNavigateToHome?: (hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenBooking,
  isPricingPage = false,
  isBookingPage = false,
  onNavigateToPricing,
  onNavigateToHome,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '#hero' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.pricing, href: '#pricing', isPricing: true },
    { name: t.nav.articles, href: '#articles' },
    { name: t.nav.approach, href: '#approach' },
    { name: t.nav.testimonials, href: '#testimonials' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { name: string; href: string; isPricing?: boolean }) => {
    if (link.isPricing) {
      if (onNavigateToPricing) {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        onNavigateToPricing();
        return;
      }
    }

    if (isPricingPage || isBookingPage) {
      e.preventDefault();
      setIsMobileMenuOpen(false);
      if (onNavigateToHome) {
        onNavigateToHome(link.href);
      }
      return;
    }

    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if ((isPricingPage || isBookingPage) && onNavigateToHome) {
      e.preventDefault();
      onNavigateToHome('#hero');
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isMobileMenuOpen
          ? 'bg-white/95 backdrop-blur-md py-3 sm:py-3.5 shadow-sm border-b border-[#E2DDD5]/60'
          : isScrolled 
            ? 'glass-nav py-3 sm:py-3.5 shadow-sm border-b border-[#E2DDD5]/60' 
            : 'bg-transparent py-4 sm:py-5 lg:py-6'
      }`}
      style={isMobileMenuOpen ? { backgroundColor: 'rgba(255, 255, 255, 0.96)' } : undefined}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <MonogramLogo size="md" href="#hero" onClick={handleLogoClick} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-9">
            {navLinks.map((link) => {
              const isActivePricing = isPricingPage && link.isPricing;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`text-[11px] lg:text-xs uppercase tracking-[0.2em] font-normal transition-colors duration-200 ${
                    isActivePricing
                      ? 'text-[#676F5C] font-semibold border-b border-[#676F5C] pb-0.5'
                      : 'text-[#363330] hover:text-[#747D68]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Area: Language Switcher + CTA Button (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <LanguageSwitcher size="md" />

            <button
              onClick={onOpenBooking}
              className="bg-[#78806A] hover:bg-[#636B56] text-white px-6 lg:px-7 py-2.5 rounded-full text-[11px] uppercase tracking-[0.18em] font-normal transition-all duration-300 shadow-sm hover:shadow active:scale-95"
            >
              {t.nav.bookSession}
            </button>
          </div>

          {/* Mobile Right Controls: Language Switcher + Quick Book + Hamburger Menu */}
          <div className="flex md:hidden items-center space-x-1.5 sm:space-x-2">
            <LanguageSwitcher size="sm" />

            <button
              onClick={onOpenBooking}
              className="bg-[#78806A] text-white px-2.5 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-wider font-normal"
            >
              {t.nav.bookSession}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-lg text-[#2C2A29] hover:text-[#4E5848] hover:bg-cream-300/60 focus:outline-none transition-colors"
              aria-label={t.nav.menuLabel}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div 
        className={`md:hidden absolute inset-x-0 top-full bg-white/95 backdrop-blur-md border-b border-[#E2DDD5] shadow-2xl transition-all duration-300 ease-in-out origin-top z-50 ${
          isMobileMenuOpen ? 'opacity-100 max-h-[85vh] py-6 overflow-y-auto' : 'opacity-0 max-h-0 overflow-hidden pointer-events-none'
        }`}
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.96)' }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col space-y-3.5">
          {navLinks.map((link) => {
            const isActivePricing = isPricingPage && link.isPricing;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`text-xs uppercase tracking-[0.2em] font-medium py-2 border-b border-[#E2DDD5]/60 transition-colors ${
                  isActivePricing ? 'text-[#676F5C] font-semibold' : 'text-[#2C2A29] hover:text-[#4E5848]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-[#78806A] hover:bg-[#636B56] text-white py-3 rounded-full text-xs uppercase tracking-[0.18em] font-medium text-center shadow transition-all"
            >
              {t.nav.bookSession}
            </button>
            
            <a 
              href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`} 
              className="flex items-center justify-center gap-2 text-xs text-[#747D68] tracking-wider py-1"
            >
              <Phone className="w-3.5 h-3.5" />
              {CONTACT_DATA.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
