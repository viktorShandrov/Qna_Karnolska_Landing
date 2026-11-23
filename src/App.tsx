import { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PricingPreview } from './components/PricingPreview';
import { PricingPage } from './components/PricingPage';
import { About } from './components/About';
import { ArticlesArch } from './components/ArticlesArch';
import { Approach } from './components/Approach';
import { Testimonials } from './components/Testimonials';
import { OfficeMap } from './components/OfficeMap';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { ServiceModal } from './components/ServiceModal';
import { ArticleModal } from './components/ArticleModal';
import { AdminArticlesModal } from './components/AdminArticlesModal';
import { ServiceItem, ArticleItem } from './data/content';
import { getStoredArticles } from './services/articlesStorage';
import { fetchArticlesFromDb, fetchArticleById } from './services/articlesApi';
import { updatePageSeo } from './utils/seo';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from './i18n/LanguageContext';

const isPricingRoute = (pathname: string): boolean => {
  if (typeof window === 'undefined') return false;
  const clean = pathname.toLowerCase().replace(/^\/(bg|en)(\/|$)/, '/');
  return clean === '/pricing' || clean === '/prices' || clean === '/tseni' || clean.startsWith('/pricing/') || clean.startsWith('/prices/') || clean.startsWith('/tseni/');
};

export function App() {
  const { t, language } = useLanguage();
  const [isPricingPage, setIsPricingPage] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return isPricingRoute(window.location.pathname);
  });
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState<string | undefined>(undefined);
  const [selectedServiceForDetail, setSelectedServiceForDetail] = useState<ServiceItem | null>(null);
  const [selectedArticleForDetail, setSelectedArticleForDetail] = useState<ArticleItem | null>(null);
  const [articles, setArticles] = useState<ArticleItem[]>(() => getStoredArticles());
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const articlesRef = useRef(articles);

  useEffect(() => {
    articlesRef.current = articles;
  }, [articles]);

  // Sync SEO metadata and title whenever booking, selected article, pricing page or language changes
  useEffect(() => {
    if (isBookingOpen) {
      const authorSuffix = language === 'en' ? 'Yana Karnolska' : 'Яна Кърнолска';
      const bookingTitle = language === 'en' ? 'Book a Consultation' : 'Запази час за консултация';
      document.title = `${bookingTitle} | ${authorSuffix}`;
    } else if (selectedArticleForDetail) {
      updatePageSeo({ article: selectedArticleForDetail, language });
    } else if (isPricingPage) {
      const authorSuffix = language === 'en' ? 'Yana Karnolska – Psychologist Sofia' : 'Яна Кърнолска – Психолог София';
      const pricingTitle = language === 'en' ? 'Service Pricing & Consultations' : 'Ценоразпис на услугите и консултации';
      const pricingDesc = language === 'en'
        ? 'Transparent pricing for individual psychological sessions, sports psychology, and corporate workshops in Sofia and online.'
        : 'Прозрачни цени за индивидуални психологически консултации, спортна психология и корпоративни програми в София и онлайн.';
      updatePageSeo({
        title: `${pricingTitle} | ${authorSuffix}`,
        description: pricingDesc,
        language
      });
    } else {
      updatePageSeo({ language });
    }
  }, [isBookingOpen, selectedArticleForDetail, isPricingPage, language]);

  const loadAndSelectArticle = async (articleId: string, initialArticle?: ArticleItem) => {
    const base = initialArticle || articlesRef.current.find((a) => a.id === articleId);
    if (base) {
      setSelectedArticleForDetail(base);
    }
    // Check if fullContent is already loaded
    if (base && base.fullContent && base.fullContent.length > 0) {
      return;
    }
    // Fetch full article from DB / CDN cache
    const full = await fetchArticleById(articleId);
    if (full) {
      setSelectedArticleForDetail((current) => {
        if (!current || current.id === articleId) {
          return full;
        }
        return current;
      });
      setArticles((prev) => prev.map((a) => (a.id === articleId ? { ...a, ...full } : a)));
    }
  };

  // Helper to detect booking route from URL pathname (e.g. /booking, /booking/couples) or fallbacks
  const parseBookingFromUrl = (): { isOpen: boolean; serviceId?: string } => {
    if (typeof window === 'undefined') return { isOpen: false };

    const pathname = window.location.pathname.toLowerCase();
    
    // Clean URL paths without '?', e.g. /booking, /booking/couples, /bg/booking, /en/booking
    const match = pathname.match(/(?:\/(?:bg|en))?\/(?:booking|book|zapazi-chas)(?:\/([a-z0-9_-]+))?\/?$/);
    if (match) {
      const rawServiceId = match[1];
      const serviceId = rawServiceId && rawServiceId !== 'true' && rawServiceId !== 'all' ? rawServiceId : undefined;
      return { isOpen: true, serviceId };
    }

    // Backwards compatibility for query params (?booking=...) or hash (#booking)
    const searchParams = new URLSearchParams(window.location.search);
    const bookingQuery = searchParams.get('booking') || searchParams.get('book');
    const hash = window.location.hash;

    if (bookingQuery) {
      const serviceId = (bookingQuery !== 'true' && bookingQuery !== '1') ? bookingQuery : undefined;
      return { isOpen: true, serviceId };
    }

    if (hash === '#booking' || hash === '#book' || hash.startsWith('#book-') || hash.startsWith('#booking-')) {
      const serviceFromHash = hash.replace(/^#(booking-|book-)/, '');
      const serviceId = (serviceFromHash && serviceFromHash !== 'booking' && serviceFromHash !== 'book') ? serviceFromHash : undefined;
      return { isOpen: true, serviceId };
    }

    return { isOpen: false, serviceId: undefined };
  };

  useEffect(() => {
    // Helper to check URL for article, booking, or admin deep links
    const checkUrlRoute = (currentArticles: ArticleItem[]) => {
      const searchParams = new URLSearchParams(window.location.search);
      const articleIdFromQuery = searchParams.get('article');
      const hash = window.location.hash;

      if (hash === '#admin') {
        setIsAdminOpen(true);
      }

      // Sync pricing page state
      setIsPricingPage(isPricingRoute(window.location.pathname));

      // Check clean URL path for booking (e.g. /booking, /booking/couples)
      const booking = parseBookingFromUrl();
      if (booking.isOpen) {
        setActiveServiceId(booking.serviceId);
        setIsBookingOpen(true);
      }

      if (articleIdFromQuery) {
        const found = currentArticles.find((a) => a.id === articleIdFromQuery);
        loadAndSelectArticle(articleIdFromQuery, found);
      } else if (hash.startsWith('#article-')) {
        const articleIdFromHash = hash.replace('#article-', '');
        const found = currentArticles.find((a) => a.id === articleIdFromHash);
        loadAndSelectArticle(articleIdFromHash, found);
      }
    };

    // Check on initial load
    checkUrlRoute(articlesRef.current);

    // Fetch latest articles list from Neon Database ONCE on load
    fetchArticlesFromDb().then((data) => {
      if (data && data.length > 0) {
        setArticles(data);
        checkUrlRoute(data);
      }
    });

    const handlePopState = () => {
      const searchParams = new URLSearchParams(window.location.search);
      const articleId = searchParams.get('article');
      const hash = window.location.hash;

      // Sync pricing page state on back/forward
      setIsPricingPage(isPricingRoute(window.location.pathname));

      if (hash === '#admin') {
        setIsAdminOpen(true);
      } else {
        setIsAdminOpen(false);
      }

      // Handle booking route on browser back/forward navigation
      const booking = parseBookingFromUrl();
      if (booking.isOpen) {
        setActiveServiceId(booking.serviceId);
        setIsBookingOpen(true);
      } else {
        setIsBookingOpen(false);
        setActiveServiceId(undefined);
      }

      if (articleId) {
        const found = articlesRef.current.find((a) => a.id === articleId);
        loadAndSelectArticle(articleId, found);
      } else {
        setSelectedArticleForDetail(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []); // Run ONLY once on mount to prevent infinite request loops!

  const handleSelectArticle = (article: ArticleItem) => {
    loadAndSelectArticle(article.id, article);
    const newUrl = `${window.location.pathname}?article=${encodeURIComponent(article.id)}`;
    window.history.pushState({ articleId: article.id }, '', newUrl);
  };

  const handleCloseArticle = () => {
    setSelectedArticleForDetail(null);
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.has('article')) {
      searchParams.delete('article');
      const newQuery = searchParams.toString();
      const newUrl = window.location.pathname + (newQuery ? `?${newQuery}` : '') + window.location.hash;
      window.history.pushState(null, '', newUrl);
    }
  };

  const handleOpenBooking = (serviceId?: string) => {
    setActiveServiceId(serviceId);
    setIsBookingOpen(true);

    // Clean URL without '?' - e.g. /booking or /booking/couples
    const hasEnPrefix = window.location.pathname.startsWith('/en');
    const langPrefix = hasEnPrefix ? '/en' : '';
    const serviceSegment = serviceId && serviceId !== 'all' ? `/${encodeURIComponent(serviceId)}` : '';
    const newPath = `${langPrefix}/booking${serviceSegment}`;

    // Strip any legacy ?booking= params
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete('booking');
    searchParams.delete('book');
    const queryString = searchParams.toString() ? `?${searchParams.toString()}` : '';
    const cleanHash = window.location.hash.startsWith('#book') ? '' : window.location.hash;

    const newUrl = `${newPath}${queryString}${cleanHash}`;
    window.history.pushState({ booking: true, serviceId }, '', newUrl);
  };

  const handleNavigateToPricing = () => {
    const hasEnPrefix = window.location.pathname.startsWith('/en') || language === 'en';
    const hasBgPrefix = window.location.pathname.startsWith('/bg');
    const langPrefix = hasEnPrefix ? '/en' : (hasBgPrefix ? '/bg' : '');
    const newUrl = `${langPrefix}/pricing`;

    window.history.pushState({ page: 'pricing' }, '', newUrl);
    setIsPricingPage(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToHome = (hash?: string) => {
    const hasEnPrefix = window.location.pathname.startsWith('/en') || language === 'en';
    const hasBgPrefix = window.location.pathname.startsWith('/bg');
    const langPrefix = hasEnPrefix ? '/en' : (hasBgPrefix ? '/bg' : '');
    const cleanHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    const newUrl = `${langPrefix}/${cleanHash}`;

    window.history.pushState({ page: 'home' }, '', newUrl);
    setIsPricingPage(false);

    if (cleanHash) {
      setTimeout(() => {
        const targetId = cleanHash.replace('#', '');
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setActiveServiceId(undefined);

    // Revert URL cleanly to pricing path or home path depending on where the user was
    const hasEnPrefix = window.location.pathname.startsWith('/en');
    const hasBgPrefix = window.location.pathname.startsWith('/bg');
    const langPrefix = hasEnPrefix ? '/en' : (hasBgPrefix ? '/bg' : '');
    const defaultPath = isPricingPage ? `${langPrefix}/pricing` : (langPrefix ? `${langPrefix}/` : '/');

    let currentPath = window.location.pathname;
    if (
      currentPath.includes('/booking') ||
      currentPath.includes('/book') ||
      currentPath.includes('/zapazi-chas')
    ) {
      currentPath = defaultPath;
    }

    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete('booking');
    searchParams.delete('book');
    const queryString = searchParams.toString() ? `?${searchParams.toString()}` : '';
    const cleanHash = window.location.hash.startsWith('#book') ? '' : window.location.hash;

    const newUrl = `${currentPath}${queryString}${cleanHash}`;
    window.history.pushState(null, '', newUrl);
  };

  const handleSelectService = (service: ServiceItem) => {
    setSelectedServiceForDetail(service);
  };

  const handleCloseServiceDetail = () => {
    setSelectedServiceForDetail(null);
  };

  const handleBookFromServiceDetail = (serviceId: string) => {
    handleOpenBooking(serviceId);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#2C2A29] flex flex-col font-sans selection:bg-[#747D68] selection:text-white">
      {/* Navigation */}
      <Navbar 
        onOpenBooking={() => handleOpenBooking()} 
        isPricingPage={isPricingPage}
        onNavigateToPricing={handleNavigateToPricing}
        onNavigateToHome={handleNavigateToHome}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {isPricingPage ? (
          <PricingPage 
            onOpenBooking={handleOpenBooking}
            onNavigateToHome={handleNavigateToHome}
            onSelectService={handleSelectService}
          />
        ) : (
          <>
            <Hero onOpenBooking={() => handleOpenBooking()} />
            <About onOpenBooking={() => handleOpenBooking()} />
            <PricingPreview 
              onNavigateToPricing={handleNavigateToPricing}
              onOpenBooking={handleOpenBooking}
            />
            <ArticlesArch 
              articles={articles}
              onSelectArticle={handleSelectArticle}
            />
            <Approach />
            <Testimonials />
            <OfficeMap />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer 
        onOpenAdmin={() => setIsAdminOpen(true)} 
        isPricingPage={isPricingPage}
        onNavigateToHome={() => handleNavigateToHome()}
      />

      {/* Floating Quick Action Button (Mobile/Desktop) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => handleOpenBooking()}
          className="bg-[#676F5C] hover:bg-[#4E5848] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-elevated flex items-center gap-2.5 transition-all duration-300 transform hover:scale-105 active:scale-95 group border border-white/20"
          aria-label={t.floatingButton}
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.16em]">
            {t.floatingButton}
          </span>
        </button>
      </div>

      {/* Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialServiceId={activeServiceId}
      />

      <ServiceModal
        service={selectedServiceForDetail}
        onClose={handleCloseServiceDetail}
        onBookThisService={handleBookFromServiceDetail}
      />

      <ArticleModal
        article={selectedArticleForDetail}
        onClose={handleCloseArticle}
        onOpenBooking={() => {
          handleCloseArticle();
          handleOpenBooking();
        }}
      />

      <AdminArticlesModal
        isOpen={isAdminOpen}
        onClose={() => {
          setIsAdminOpen(false);
          if (window.location.hash === '#admin') {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        }}
        articles={articles}
        onUpdateArticles={(updated) => setArticles(updated)}
        onPreviewArticle={(article) => handleSelectArticle(article)}
      />
    </div>
  );
}

export default App;
