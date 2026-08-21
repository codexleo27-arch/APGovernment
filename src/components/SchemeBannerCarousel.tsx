import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PROMOTIONAL_BANNERS, PromotionalBanner } from '../data/promotionalBanners';

interface SchemeBannerCarouselProps {
  onSelectScheme?: (schemeId: string) => void;
}

export function SchemeBannerCarousel({ onSelectScheme }: SchemeBannerCarouselProps) {
  const [banners, setBanners] = useState<PromotionalBanner[]>(PROMOTIONAL_BANNERS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const autoPlayInterval = 5000; // 5 seconds

  // Fetch or refresh banners dynamically
  const fetchBanners = useCallback(async () => {
    setIsLoading(true);
    try {
      // Allows dynamic updates or fallback to local curated dataset
      setBanners(PROMOTIONAL_BANNERS);
    } catch {
      setBanners(PROMOTIONAL_BANNERS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBanners();
  }, [fetchBanners]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners.length]);

  // Autoplay timer effect
  useEffect(() => {
    if (!isPlaying || isHovered || banners.length <= 1) return;

    const timer = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isPlaying, isHovered, banners.length, handleNext]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      handleNext();
    } else if (distance < -50) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleApplyScheme = (schemeId?: string) => {
    if (schemeId && onSelectScheme) {
      onSelectScheme(schemeId);
    }
    const formElement = document.getElementById('scheme-registration-card');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentBanner = banners[currentIndex] || banners[0];

  return (
    <div
      id="cm-chandrababu-naidu-poster-banner"
      className="mb-4 sm:mb-5 rounded-2xl overflow-hidden shadow-xl border border-amber-400/50 bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white relative group select-none animate-fade-in-up"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Visual Aspect Ratio Container */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-slate-950">
        {/* Slides Track */}
        {banners.map((banner, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={banner.imageUrl}
                alt={banner.imageAlt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-center transition-transform duration-1000 ease-out ${
                  isActive ? 'scale-100' : 'scale-105'
                }`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />

              {/* Multi-layered Contrast Gradient Backdrop */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-transparent hidden sm:block" />

              {/* Overlay Content Box */}
              <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-5 z-20">
                <div className="max-w-xl space-y-1 sm:space-y-1.5">
                  {/* Category Badges */}
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    <span className="bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3 h-3 flex-shrink-0" />
                      {banner.badge}
                    </span>
                    <span className="bg-emerald-800/90 text-emerald-100 border border-emerald-500/40 text-[10px] sm:text-xs font-medium px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                      {banner.secondaryBadge}
                    </span>
                  </div>

                  {/* Primary Heading */}
                  <h2 className="text-sm sm:text-lg md:text-xl font-bold text-white tracking-tight drop-shadow-md leading-tight">
                    {banner.teluguTitle}
                  </h2>

                  {/* Subtitle / Description */}
                  <p className="text-[11px] sm:text-xs text-amber-200/90 font-medium drop-shadow-sm line-clamp-1">
                    {banner.title} • {banner.subtitle}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {/* Quick Action Button (Desktop & Mobile) */}
        {currentBanner.targetSchemeId && (
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30">
            <button
              id="carousel-apply-now-btn"
              type="button"
              onClick={() => handleApplyScheme(currentBanner.targetSchemeId)}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-[11px] sm:text-xs px-3 py-1.5 rounded-full shadow-lg hover:shadow-amber-400/20 active:scale-95 transition-all cursor-pointer"
            >
              <span>దరఖాస్తు చేసుకోండి</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Left Navigation Arrow */}
        <button
          id="carousel-prev-btn"
          type="button"
          aria-label="Previous promotional slide"
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-1.5 sm:p-2 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white/90 hover:text-white border border-white/20 backdrop-blur-xs transition-all opacity-80 hover:opacity-100 cursor-pointer shadow-md focus:outline-none"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Right Navigation Arrow */}
        <button
          id="carousel-next-btn"
          type="button"
          aria-label="Next promotional slide"
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-1.5 sm:p-2 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white/90 hover:text-white border border-white/20 backdrop-blur-xs transition-all opacity-80 hover:opacity-100 cursor-pointer shadow-md focus:outline-none"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Bottom Carousel Controls Bar */}
        <div className="absolute bottom-2 right-2.5 sm:bottom-3 sm:right-4 z-30 flex items-center gap-2 bg-slate-950/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
          {/* Autoplay Play/Pause Toggle */}
          <button
            id="carousel-play-pause-btn"
            type="button"
            aria-label={isPlaying ? 'Pause promotional carousel' : 'Play promotional carousel'}
            onClick={() => setIsPlaying(!isPlaying)}
            className="text-white/80 hover:text-white transition-colors cursor-pointer p-0.5 focus:outline-none"
          >
            {isPlaying ? (
              <Pause className="w-3 h-3 text-amber-300" />
            ) : (
              <Play className="w-3 h-3 text-emerald-300" />
            )}
          </button>

          {/* Dot Indicators */}
          <div className="flex items-center gap-1.5">
            {banners.map((_, dotIndex) => (
              <button
                key={`dot-${dotIndex}`}
                id={`carousel-dot-${dotIndex}`}
                type="button"
                aria-label={`Go to slide ${dotIndex + 1}`}
                onClick={() => setCurrentIndex(dotIndex)}
                className={`transition-all duration-300 rounded-full cursor-pointer focus:outline-none ${
                  dotIndex === currentIndex
                    ? 'w-4 h-1.5 bg-amber-400 shadow-xs'
                    : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Slide Counter */}
          <span className="text-[10px] font-semibold text-white/70 tracking-tight pl-0.5">
            {currentIndex + 1}/{banners.length}
          </span>
        </div>
      </div>
    </div>
  );
}
