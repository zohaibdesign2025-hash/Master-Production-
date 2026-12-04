import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CHAIRS_BANNER, OPTION2_COLLECTION_BANNERS } from '../data/homepageData';
import type { DesignOption } from './MobileHeader';

const MASTER_COLLECTION_BANNERS = OPTION2_COLLECTION_BANNERS;

interface ChairsPromoBannerProps {
  variant: DesignOption;
  onClick?: () => void;
  onSelectSection?: (sectionId: string) => void;
}

export function ChairsPromoBanner({
  variant,
  onClick,
  onSelectSection,
}: ChairsPromoBannerProps) {
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  const trackRef = useRef<HTMLDivElement | null>(null);
  const wheelCooldownRef = useRef<number>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = MASTER_COLLECTION_BANNERS.length;

  useEffect(() => {
    if (isOpt3 || isOpt4 || isPaused) return;
    const timer = window.setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const slideWidth = el.clientWidth;
      if (slideWidth <= 0) return;
      const nextIdx = (activeIndex + 1) % totalSlides;
      el.scrollTo({
        left: nextIdx * slideWidth,
        behavior: 'smooth',
      });
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isOpt3, isOpt4, isPaused, activeIndex, totalSlides]);

  useEffect(() => {
    if (isOpt3 || isOpt4) return;
    const el = trackRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const primaryDelta = absX > absY ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 2) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      const atStart = el.scrollLeft <= 2;
      const atEnd = el.scrollLeft >= maxScroll - 2;

      if (absX <= absY && ((atStart && primaryDelta < 0) || (atEnd && primaryDelta > 0))) {
        return;
      }

      e.preventDefault();
      setIsPaused(true);

      if (absX > absY) {
        el.scrollLeft += primaryDelta;
        return;
      }

      const now = Date.now();
      if (now - wheelCooldownRef.current < 260) return;
      wheelCooldownRef.current = now;

      const slideWidth = el.clientWidth;
      const currentSlide = Math.round(el.scrollLeft / slideWidth);
      const targetSlide = Math.max(
        0,
        Math.min(totalSlides - 1, currentSlide + (primaryDelta > 0 ? 1 : -1))
      );
      el.scrollTo({
        left: targetSlide * slideWidth,
        behavior: 'smooth',
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [isOpt3, isOpt4, totalSlides]);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      setActiveIndex(0);
      return;
    }
    const ratio = Math.max(0, Math.min(1, el.scrollLeft / maxScroll));
    setScrollProgress(ratio);
    const nextActive = Math.round(el.scrollLeft / el.clientWidth);
    if (nextActive !== activeIndex) {
      setActiveIndex(Math.max(0, Math.min(totalSlides - 1, nextActive)));
    }
  };

  if (isOpt4) {
    return (
      <section aria-label="Gaming Chairs Promotion" className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileTap={{ scale: 0.985 }}
          onClick={onClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick?.();
            }
          }}
          className="relative w-full h-[176px] rounded-[20px] overflow-hidden bg-[#0D0E12] cursor-pointer group shadow-[0_8px_22px_rgba(13,14,18,0.08)]"
        >
          <img
            src={CHAIRS_BANNER.image}
            alt={CHAIRS_BANNER.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D0E12] via-[#0D0E12]/72 to-black/15"
          />
          <div className="absolute inset-0 p-5 flex flex-col justify-center">
            <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#FF4754] mb-1">
              {CHAIRS_BANNER.kicker}
            </p>
            <h2 className="text-[23px] font-bold text-white tracking-[-0.02em] leading-[1.12] mb-1">
              {CHAIRS_BANNER.title}
            </h2>
            <p className="text-[12.5px] font-normal text-white/85">
              {CHAIRS_BANNER.subtitle}
            </p>
          </div>
        </motion.div>
      </section>
    );
  }

  if (isOpt3) {
    return (
      <section aria-label="Gaming Chairs Promotion" className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          whileTap={{ scale: 0.985 }}
          onClick={onClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick?.();
            }
          }}
          className="rounded-[24px] bg-white p-2.5 shadow-[0_4px_20px_rgba(13,14,18,0.05)] border border-black/[0.04] cursor-pointer group"
        >
          <div className="relative w-full h-[182px] rounded-[18px] overflow-hidden bg-[#0D0E12]">
            <img
              src={CHAIRS_BANNER.image}
              alt={CHAIRS_BANNER.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/52 to-black/15"
            />
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-[#DC1E2D] transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
            </div>
            <div className="absolute inset-0 px-4 flex flex-col justify-center">
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#FF4754] mb-1">
                {CHAIRS_BANNER.kicker}
              </p>
              <h2 className="text-[25px] font-bold text-white tracking-[-0.02em] leading-[1.1] mb-1">
                {CHAIRS_BANNER.title}
              </h2>
              <p className="text-[12.5px] font-normal text-white/90">
                {CHAIRS_BANNER.subtitle}
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      aria-label="Master Production Gaming Collections"
      className="px-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Horizontal Snap Slider — touch swipe & mouse wheel scroll, no side arrows */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="w-full flex overflow-x-auto no-scrollbar snap-x snap-mandatory rounded-[24px] shadow-[0_10px_26px_rgba(13,14,18,0.12)] touch-pan-x"
      >
        {MASTER_COLLECTION_BANNERS.map((banner) => (
          <div
            key={banner.id}
            role="button"
            tabIndex={0}
            aria-label={banner.title}
            onClick={() => {
              if (onSelectSection) {
                onSelectSection(banner.targetSectionId);
              } else {
                onClick?.();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (onSelectSection) {
                  onSelectSection(banner.targetSectionId);
                } else {
                  onClick?.();
                }
              }
            }}
            className="relative w-full shrink-0 snap-center snap-always aspect-[2.72/1] bg-[#0D0E12] overflow-hidden cursor-pointer select-none"
          >
            <img
              src={banner.image}
              alt={banner.title}
              referrerPolicy="no-referrer"
              draggable={false}
              className={`w-full h-full object-cover object-center ${
                banner.id === 'samsung-collection' ? 'scale-[1.045]' : ''
              }`}
            />
          </div>
        ))}
      </div>

      {/* Thin interactive progress indicator line below banners */}
      <div
        role="progressbar"
        aria-label="Banner slider position"
        aria-valuemin={1}
        aria-valuemax={totalSlides}
        aria-valuenow={activeIndex + 1}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          const targetSlide = Math.min(totalSlides - 1, Math.floor(clickRatio * totalSlides));
          const el = trackRef.current;
          if (el) {
            el.scrollTo({ left: targetSlide * el.clientWidth, behavior: 'smooth' });
          }
        }}
        className="mt-2.5 w-full h-[3.5px] rounded-full bg-[#E5E7EB] overflow-hidden cursor-pointer"
      >
        <div
          className="h-full w-1/4 rounded-full bg-[#DC1E2D] transition-transform duration-75 ease-out will-change-transform"
          style={{
            transform: `translateX(${scrollProgress * (totalSlides - 1) * 100}%)`,
          }}
        />
      </div>
    </section>
  );
}
