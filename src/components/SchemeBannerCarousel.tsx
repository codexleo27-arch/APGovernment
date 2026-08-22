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
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number>(0);
  const touchStartY = useRef<number>(0);
  const touchStartTime = useRef<number>(0);
  const isHorizontalSwipe = useRef<boolean | null>(null);

  const autoPlayInterval = 5000; // 5 seconds

  // Fetch or refresh banners dynamically
  const fetchBanners = useCallback(async () => {
    try {
      setBanners(PROMOTIONAL_BANNERS);
    } catch {
      setBanners(PROMOTIONAL_BANNERS);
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

  // Autoplay timer effect - paused during dragging, hover, or when manually paused
  useEffect(() => {
    if (!isPlaying || isHovered || isDragging || banners.length <= 1) return;

    const timer = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isPlaying, isHovered, isDragging, banners.length, handleNext]);

  // Keyboard navigation for accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    }
  };

  // Touch & Pointer Gesture Handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    touchStartTime.current = Date.now();
    isHorizontalSwipe.current = null;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    // Determine swipe direction intent on first significant movement (> 6px)
    if (isHorizontalSwipe.current === null) {
      if (Math.abs(deltaX) > 6 || Math.abs(deltaY) > 6) {
        isHorizontalSwipe.current = Math.abs(deltaX) > Math.abs(deltaY);
      }
    }

    // If horizontal swipe detected, update real-time drag offset
    if (isHorizontalSwipe.current === true) {
      // Apply slight resistance at carousel bounds if not looping infinitely
      const containerWidth = containerRef.current?.offsetWidth || 350;
      const clampedOffset = Math.max(Math.min(deltaX, containerWidth * 0.8), -containerWidth * 0.8);
      setDragOffset(clampedOffset);
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    const dragDuration = Date.now() - touchStartTime.current;
    const containerWidth = containerRef.current?.offsetWidth || 350;
    const swipeThreshold = Math.min(containerWidth * 0.18, 50); // 18% of container width or 50px

    // Fast flick gesture check
    const isQuickFlick = dragDuration < 250 && Math.abs(dragOffset) > 25;

    if (isHorizontalSwipe.current === true) {
      if (dragOffset < -swipeThreshold || (isQuickFlick && dragOffset < 0)) {
        handleNext();
      } else if (dragOffset > swipeThreshold || (isQuickFlick && dragOffset > 0)) {
        handlePrev();
      }
    }

    setIsDragging(false);
    setDragOffset(0);
    isHorizontalSwipe.current = null;
  };

  const handleTouchCancel = () => {
    setIsDragging(false);
    setDragOffset(0);
    isHorizontalSwipe.current = null;
  };

  // Mouse Drag Support (for desktop testing / trackpad dragging)
  const mouseStartX = useRef<number | null>(null);
  const isMouseDown = useRef(false);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only trigger on primary left mouse click and not on interactive buttons
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) return;

    mouseStartX.current = e.clientX;
    touchStartTime.current = Date.now();
    isMouseDown.current = true;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isMouseDown.current || mouseStartX.current === null) return;
    const deltaX = e.clientX - mouseStartX.current;
    setDragOffset(deltaX);
  };

  const handleMouseUp = () => {
    if (!isMouseDown.current) return;
    const containerWidth = containerRef.current?.offsetWidth || 350;
    const swipeThreshold = Math.min(containerWidth * 0.18, 50);

    if (dragOffset < -swipeThreshold) {
      handleNext();
    } else if (dragOffset > swipeThreshold) {
      handlePrev();
    }

    isMouseDown.current = false;
    mouseStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (isMouseDown.current) {
      handleMouseUp();
    }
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
      ref={containerRef}
      id="cm-chandrababu-naidu-poster-banner"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="AP Government Welfare Schemes Promotional Carousel"
      onKeyDown={handleKeyDown}
      className="mb-4 sm:mb-5 rounded-2xl overflow-hidden shadow-xl border border-amber-400/50 bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white relative group select-none animate-fade-in-up touch-pan-y focus:outline-none focus:ring-2 focus:ring-amber-400/50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      {/* Visual Aspect Ratio Container */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-slate-950 cursor-grab active:cursor-grabbing">
        {/* Horizontal Sliding Track */}
        <div
          className="flex h-full w-full will-change-transform"
          style={{
            transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
            transition: isDragging ? 'none' : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {banners.map((banner, index) => {
            const isActive = index === currentIndex;
            return (
              <div
                key={banner.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${banners.length}: ${banner.title}`}
                className="w-full h-full flex-shrink-0 relative overflow-hidden"
              >
                <img
                  src={banner.imageUrl}
                  alt={banner.imageAlt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`w-full h-full object-cover object-center pointer-events-none transition-transform duration-700 ease-out ${
                    isActive ? 'scale-100' : 'scale-105'
                  }`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />

                {/* Multi-layered Contrast Gradient Backdrop */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-transparent hidden sm:block pointer-events-none" />

                {/* Overlay Content Box */}
                <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-5 z-20 pointer-events-none">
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
        </div>

        {/* Quick Action Button (Desktop & Mobile) */}
        {currentBanner.targetSchemeId && (
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 pointer-events-auto">
            <button
              id="carousel-apply-now-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleApplyScheme(currentBanner.targetSchemeId);
              }}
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
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-1.5 sm:p-2 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white/90 hover:text-white border border-white/20 backdrop-blur-xs transition-all opacity-80 hover:opacity-100 cursor-pointer shadow-md focus:outline-none"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Right Navigation Arrow */}
        <button
          id="carousel-next-btn"
          type="button"
          aria-label="Next promotional slide"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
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
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(!isPlaying);
            }}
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
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(dotIndex);
                }}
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

