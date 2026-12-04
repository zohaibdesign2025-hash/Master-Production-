import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HERO_SLIDES,
  OPTION2_CATEGORIES,
  OPTION2_CHAIRS_TABLES_PRODUCTS,
  OPTION2_HERO_SLIDES,
  OPTION2_KEYBOARD_PRODUCTS,
  OPTION2_LATEST_PRODUCTS,
  OPTION2_MOUSE_PRODUCTS,
  type CategoryItem,
  type Product,
} from '../data/homepageData';
import type { DesignOption } from './MobileHeader';

interface Opt2BannerSlide {
  id: string;
  title: string;
  image: string;
  hasBakedArtwork: boolean;
  bgClass: string;
  imgScaleClass?: string;
  kicker?: string;
  subtitle?: string;
}

const OPT2_BANNER_SLIDES: Opt2BannerSlide[] = OPTION2_HERO_SLIDES.map((s) => ({
  id: s.id,
  title: s.title,
  image: s.image,
  hasBakedArtwork: true,
  bgClass: s.bgClass,
  imgScaleClass:
    s.id === 'zotac-rtx-50'
      ? 'scale-[1.015]'
      : s.id === 'samsung-monitors'
      ? 'scale-[1.045]'
      : undefined,
}));

type ShowcaseEntry =
  | {
      key: string;
      kind: 'product';
      label: string;
      sublabel: string;
      image: string;
      product: Product;
    }
  | {
      key: string;
      kind: 'category';
      label: string;
      sublabel: string;
      image: string;
      category: CategoryItem;
    };

const OPT2_SHOWCASE_PRODUCTS: Product[] = [
  ...OPTION2_LATEST_PRODUCTS,
  ...OPTION2_KEYBOARD_PRODUCTS,
  ...OPTION2_CHAIRS_TABLES_PRODUCTS,
  ...OPTION2_MOUSE_PRODUCTS,
];

const OPT2_SHOWCASE_ITEMS: ShowcaseEntry[] = [
  {
    key: `prod-${OPT2_SHOWCASE_PRODUCTS[0].id}`,
    kind: 'product',
    label: OPT2_SHOWCASE_PRODUCTS[0].shortName ?? OPT2_SHOWCASE_PRODUCTS[0].name,
    sublabel: OPT2_SHOWCASE_PRODUCTS[0].price,
    image: OPT2_SHOWCASE_PRODUCTS[0].image,
    product: OPT2_SHOWCASE_PRODUCTS[0],
  },
  {
    key: `cat-${OPTION2_CATEGORIES[0].id}`,
    kind: 'category',
    label: OPTION2_CATEGORIES[0].name,
    sublabel: 'Category',
    image: OPTION2_CATEGORIES[0].image,
    category: OPTION2_CATEGORIES[0],
  },
  {
    key: `prod-${OPT2_SHOWCASE_PRODUCTS[1].id}`,
    kind: 'product',
    label: OPT2_SHOWCASE_PRODUCTS[1].shortName ?? OPT2_SHOWCASE_PRODUCTS[1].name,
    sublabel: OPT2_SHOWCASE_PRODUCTS[1].price,
    image: OPT2_SHOWCASE_PRODUCTS[1].image,
    product: OPT2_SHOWCASE_PRODUCTS[1],
  },
  {
    key: `cat-${OPTION2_CATEGORIES[1].id}`,
    kind: 'category',
    label: OPTION2_CATEGORIES[1].name,
    sublabel: 'Category',
    image: OPTION2_CATEGORIES[1].image,
    category: OPTION2_CATEGORIES[1],
  },
  {
    key: `prod-${OPT2_SHOWCASE_PRODUCTS[3].id}`,
    kind: 'product',
    label: OPT2_SHOWCASE_PRODUCTS[3].shortName ?? OPT2_SHOWCASE_PRODUCTS[3].name,
    sublabel: OPT2_SHOWCASE_PRODUCTS[3].price,
    image: OPT2_SHOWCASE_PRODUCTS[3].image,
    product: OPT2_SHOWCASE_PRODUCTS[3],
  },
  {
    key: `cat-${OPTION2_CATEGORIES[2].id}`,
    kind: 'category',
    label: OPTION2_CATEGORIES[2].name,
    sublabel: 'Category',
    image: OPTION2_CATEGORIES[2].image,
    category: OPTION2_CATEGORIES[2],
  },
  {
    key: `prod-${OPT2_SHOWCASE_PRODUCTS[4].id}`,
    kind: 'product',
    label: OPT2_SHOWCASE_PRODUCTS[4].shortName ?? OPT2_SHOWCASE_PRODUCTS[4].name,
    sublabel: OPT2_SHOWCASE_PRODUCTS[4].price,
    image: OPT2_SHOWCASE_PRODUCTS[4].image,
    product: OPT2_SHOWCASE_PRODUCTS[4],
  },
  {
    key: `cat-${OPTION2_CATEGORIES[3].id}`,
    kind: 'category',
    label: OPTION2_CATEGORIES[3].name,
    sublabel: 'Category',
    image: OPTION2_CATEGORIES[3].image,
    category: OPTION2_CATEGORIES[3],
  },
  ...OPT2_SHOWCASE_PRODUCTS.slice(5).map(
    (product): ShowcaseEntry => ({
      key: `prod-${product.id}`,
      kind: 'product',
      label: product.shortName ?? product.name,
      sublabel: product.price,
      image: product.image,
      product,
    })
  ),
];

interface PromoSliderProps {
  variant: DesignOption;
  selectedCategory?: string | null;
  onSelectCategory?: (cat: CategoryItem) => void;
  onSelectSlide?: (slideId: string) => void;
  onOpenProduct?: (product: Product) => void;
}

export function PromoSlider({
  variant,
  selectedCategory = null,
  onSelectCategory,
  onSelectSlide,
  onOpenProduct,
}: PromoSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isStripPaused, setIsStripPaused] = useState(false);
  const miniSliderRef = useRef<HTMLDivElement | null>(null);

  const isOpt2 = variant === 'option2';
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  const opt2SlidesCount = OPT2_BANNER_SLIDES.length;

  useEffect(() => {
    if (!isOpt2 || isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % opt2SlidesCount);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isOpt2, isPaused, opt2SlidesCount]);

  useEffect(() => {
    if (!isOpt2 || isStripPaused) return;
    const timer = window.setInterval(() => {
      const el = miniSliderRef.current;
      if (!el) return;
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0 && el.scrollLeft >= halfWidth - 4) {
        el.scrollLeft = el.scrollLeft - halfWidth;
      }
      el.scrollBy({ left: 114, behavior: 'smooth' });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isOpt2, isStripPaused]);

  const goToSlide = (nextIdx: number, dir: 1 | -1) => {
    setDirection(dir);
    setActiveIndex(nextIdx);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
    setIsPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    const total = isOpt2 ? opt2SlidesCount : HERO_SLIDES.length;
    if (Math.abs(diff) > 36) {
      if (diff > 0) {
        goToSlide((activeIndex + 1) % total, 1);
      } else {
        goToSlide((activeIndex - 1 + total) % total, -1);
      }
    }
    setTouchStartX(null);
    setIsPaused(false);
  };

  const currentSlide = HERO_SLIDES[activeIndex % HERO_SLIDES.length];
  const currentOpt2Slide = OPT2_BANNER_SLIDES[activeIndex % opt2SlidesCount];

  if (isOpt4) {
    return (
      <section aria-label="Promotions" className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => onSelectSlide?.(currentSlide.id)}
          className="relative w-full h-[202px] rounded-[20px] overflow-hidden bg-[#0D0E12] cursor-pointer select-none shadow-[0_8px_24px_rgba(13,14,18,0.08)]"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0.45, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.45, scale: 0.98 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-right"
            />
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D0E12] via-[#0D0E12]/80 to-[#0D0E12]/20"
          />

          <div className="relative z-10 h-full p-5 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={`opt4-copy-${currentSlide.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="max-w-[225px]"
              >
                <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#FF4754] mb-1">
                  {currentSlide.kicker}
                </p>
                <h1 className="text-[22px] font-bold text-white tracking-[-0.02em] leading-[1.15] mb-1.5 text-balance">
                  {currentSlide.title}
                </h1>
                <p className="text-[12px] font-normal text-white/80 leading-[1.4] line-clamp-2">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSlide?.(currentSlide.id);
                }}
                className="h-9 px-6 rounded-full bg-white hover:bg-[#F3F4F6] text-[#0D0E12] text-[13px] font-semibold shadow-xs transition-colors"
              >
                Shop Now
              </motion.button>

              <div
                className="flex items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-[5px] rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-5 bg-[#DC1E2D]'
                          : 'w-[5px] bg-white/45 hover:bg-white/80'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    );
  }

  if (isOpt3) {
    return (
      <section aria-label="Promotions" className="px-4 pt-1">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="rounded-[24px] bg-white p-2.5 shadow-[0_4px_22px_rgba(13,14,18,0.05)] border border-black/[0.04] select-none"
        >
          <div
            onClick={() => onSelectSlide?.(currentSlide.id)}
            className="relative w-full h-[264px] rounded-[18px] overflow-hidden bg-[#0D0E12] cursor-pointer"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide.id}
                src={currentSlide.image}
                alt={currentSlide.title}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.4, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4, scale: 0.98 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover object-center"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-black/20"
            />

            {/* Top floating controls echoing reference canvas */}
            <div
              className="absolute top-3 inset-x-3 flex items-center justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-9 px-2 rounded-full bg-white/95 backdrop-blur-xs shadow-sm flex items-center gap-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#0D0E12] hover:bg-[#F3F4F6] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={2} />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#0D0E12] hover:bg-[#F3F4F6] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={2} />
                </motion.button>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                onClick={() => onSelectSlide?.(currentSlide.id)}
                aria-label="Explore featured collection"
                className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-sm flex items-center justify-center text-[#DC1E2D]"
              >
                <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={2.2} />
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${currentSlide.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 bottom-0 p-4"
              >
                <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#FF4754] mb-1">
                  {currentSlide.kicker}
                </p>
                <h1 className="text-[26px] font-bold text-white tracking-[-0.02em] leading-[1.1] mb-1 text-balance">
                  {currentSlide.title}
                </h1>
                <p className="text-[12.5px] font-normal text-white/90 leading-[1.35] max-w-[270px]">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom bar inside the card frame */}
          <div className="pt-2.5 px-1 pb-0.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={slide.id}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-9 px-3 rounded-full text-[12px] font-semibold transition-colors ${
                      isActive ? 'text-white' : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-slide-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0D0E12]"
                      />
                    )}
                    <span className="relative z-10">0{idx + 1}</span>
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
              onClick={() => onSelectSlide?.(currentSlide.id)}
              className="h-9 px-5 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[12.5px] font-semibold shadow-[0_4px_14px_rgba(220,30,45,0.24)] transition-colors"
            >
              Shop Now
            </motion.button>
          </div>
        </motion.div>
      </section>
    );
  }

  const opt2SafeIndex = activeIndex % opt2SlidesCount;

  const showcaseLoopItems = [...OPT2_SHOWCASE_ITEMS, ...OPT2_SHOWCASE_ITEMS];

  return (
    <section aria-label="Promotions" className="relative bg-[#DC1E2D] overflow-hidden">
      {/* Responsive 5-Slide Auto-Playing Carousel Banner */}
      <div className="px-2.5 pt-2.5 pb-2.5">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => onSelectSlide?.(currentOpt2Slide.id)}
          className="relative w-full aspect-[2.72/1] rounded-[16px] overflow-hidden bg-[#0D0E12] shadow-[0_12px_28px_rgba(13,14,18,0.28)] cursor-pointer select-none"
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentOpt2Slide.id}
              custom={direction}
              initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0.6 }}
              animate={{ x: '0%', opacity: 1 }}
              exit={{ x: direction > 0 ? '-35%' : '35%', opacity: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full overflow-hidden bg-[#0D0E12]"
            >
              <img
                src={currentOpt2Slide.image}
                alt={currentOpt2Slide.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-center ${
                  currentOpt2Slide.imgScaleClass ?? ''
                }`}
              />

              {!currentOpt2Slide.hasBakedArtwork && (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#0D0E12]/92 via-[#0D0E12]/65 to-transparent"
                  />
                  <div className="absolute inset-y-0 left-0 p-4 flex flex-col justify-center max-w-[75%]">
                    <p className="text-[9.5px] font-bold tracking-[0.12em] uppercase text-[#FF4754]">
                      {currentOpt2Slide.kicker}
                    </p>
                    <h2 className="text-[20px] font-bold uppercase tracking-[-0.02em] text-white leading-[1.08] mt-0.5">
                      {currentOpt2Slide.title}
                    </h2>
                    <p className="text-[11.5px] font-medium text-white/90 mt-1">
                      {currentOpt2Slide.subtitle}
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Subtle ambient gloss highlight */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent skew-x-[-18deg] pointer-events-none z-10"
          />
        </div>

        {/* Clean Carousel Indicator Dots below the banner so artwork stays 100% unobstructed */}
        <div
          className="flex items-center justify-center gap-1.5 pt-2"
          aria-label="Banner slide pagination"
        >
          {OPT2_BANNER_SLIDES.map((slide, idx) => {
            const isActive = idx === opt2SafeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                onClick={() => goToSlide(idx, idx >= opt2SafeIndex ? 1 : -1)}
                className={`h-[5px] rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-white shadow-2xs'
                    : 'w-[6px] bg-white/45 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Automatic Seamless Product & Category Slider (no side arrows) */}
      <div
        ref={miniSliderRef}
        onMouseEnter={() => setIsStripPaused(true)}
        onMouseLeave={() => setIsStripPaused(false)}
        onTouchStart={() => setIsStripPaused(true)}
        onTouchEnd={() => setIsStripPaused(false)}
        aria-label="Featured products and categories slider"
        className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar px-3.5 pb-6 pt-0.5 select-none"
      >
        {showcaseLoopItems.map((entry, idx) => {
          const isSelected =
            entry.kind === 'category' && selectedCategory === entry.category.id;
          return (
            <motion.button
              key={`${entry.key}-${idx}`}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                if (entry.kind === 'product') {
                  onOpenProduct?.(entry.product);
                } else {
                  onSelectCategory?.(entry.category);
                }
              }}
              className={`w-[104px] shrink-0 rounded-[12px] bg-white p-1.5 pb-2 flex flex-col items-stretch text-left shadow-[0_4px_12px_rgba(13,14,18,0.14)] transition-all ${
                isSelected ? 'ring-2 ring-[#0D0E12]' : ''
              }`}
            >
              <span className="w-full text-[10.5px] font-bold tracking-[-0.015em] text-[#0D0E12] leading-tight truncate mb-1 px-0.5 capitalize">
                {entry.label}
              </span>
              <div className="w-full aspect-[4/3] rounded-[8px] overflow-hidden bg-[#F3F4F6]">
                <img
                  src={entry.image}
                  alt={entry.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className={`mt-1.5 w-full px-0.5 text-[9.5px] font-semibold leading-none truncate tabular-nums ${
                  entry.kind === 'product' ? 'text-[#DC1E2D]' : 'text-[#6B7280]'
                }`}
              >
                {entry.sublabel}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Crisp scalloped wave edge separating red header zone from white catalog */}
      <div className="w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 360 14"
          preserveAspectRatio="none"
          className="w-full h-[12px] block"
        >
          <path
            d="M0,14 L0,6 Q9,0 18,6 T36,6 T54,6 T72,6 T90,6 T108,6 T126,6 T144,6 T162,6 T180,6 T198,6 T216,6 T234,6 T252,6 T270,6 T288,6 T306,6 T324,6 T342,6 T360,6 L360,14 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
