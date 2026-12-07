import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  BRANDS,
  CATEGORIES,
  OPTION2_BRANDS,
  OPTION2_CATEGORIES,
  type BrandItem,
  type CategoryItem,
} from '../data/homepageData';
import type { DesignOption } from './MobileHeader';
import { SectionHeader } from './SectionHeader';

interface CategorySectionProps {
  variant?: DesignOption;
  selectedCategory: string | null;
  onSelectCategory: (cat: CategoryItem) => void;
  onViewMore: () => void;
}

export function CategorySection({
  variant = 'option2',
  selectedCategory,
  onSelectCategory,
  onViewMore,
}: CategorySectionProps) {
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  if (isOpt4) {
    return (
      <section id="section-categories" aria-label="Shop by Category">
        <div className="px-4">
          <SectionHeader title="Shop by Category" variant={variant} onViewMore={onViewMore} />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 pb-0.5">
          {CATEGORIES.map((cat, idx) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectCategory(cat)}
                className={`h-9 px-4 rounded-full flex items-center justify-center whitespace-nowrap shrink-0 text-[13px] font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#0D0E12] text-white'
                    : 'bg-[#F5F5F7] text-[#0D0E12] hover:bg-[#EAECEF]'
                }`}
              >
                <span>{cat.name}</span>
              </motion.button>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section id="section-categories" aria-label="Shop by Category" className="px-4">
      <SectionHeader title="Shop by Category" variant={variant} onViewMore={onViewMore} />

      <div className={isOpt3 ? 'grid grid-cols-4 gap-2.5' : 'grid grid-cols-4 gap-3'}>
        {(isOpt3 ? CATEGORIES : OPTION2_CATEGORIES).map((cat, idx) => {
          const isSelected = selectedCategory === cat.id;
          if (isOpt3) {
            return (
              <motion.button
                key={cat.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.34, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onSelectCategory(cat)}
                className={`group rounded-[20px] bg-white p-2 flex flex-col items-center text-center transition-colors duration-150 shadow-[0_2px_12px_rgba(13,14,18,0.04)] ${
                  isSelected
                    ? 'border-[1.5px] border-[#DC1E2D]'
                    : 'border border-black/[0.04] hover:border-black/15'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full overflow-hidden p-0.5 transition-colors ${
                    isSelected ? 'bg-[#DC1E2D]/10' : 'bg-[#F3F4F6]'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <span
                  className={`mt-2 text-[11px] leading-tight tracking-[-0.01em] line-clamp-1 ${
                    isSelected
                      ? 'font-bold text-[#DC1E2D]'
                      : 'font-semibold text-[#0D0E12]'
                  }`}
                >
                  {cat.name}
                </span>
              </motion.button>
            );
          }

          return (
            <motion.button
              key={cat.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.34, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectCategory(cat)}
              className="group flex flex-col items-center text-center focus:outline-none"
            >
              <div
                className={`w-full aspect-square rounded-full overflow-hidden bg-[#F3F4F6] p-1 transition-all duration-150 ${
                  isSelected
                    ? 'ring-2 ring-[#DC1E2D] ring-offset-2'
                    : 'ring-1 ring-black/[0.06] group-hover:ring-black/20'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <span
                className={`mt-2 text-[12px] leading-tight tracking-[-0.01em] line-clamp-1 ${
                  isSelected
                    ? 'font-bold text-[#DC1E2D]'
                    : 'font-medium text-[#0D0E12]'
                }`}
              >
                {cat.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

function BrandLogo({ id, active }: { id: string; active: boolean }) {
  const fg = active ? '#FFFFFF' : '#0D0E12';
  const accent = '#DC1E2D';

  if (id === 'steelseries') {
    return (
      <svg
        viewBox="0 0 156 32"
        className="w-full max-w-[110px] h-6"
        role="img"
        aria-label="SteelSeries"
        fill="none"
      >
        <circle cx="14" cy="16" r="7.5" stroke={fg} strokeWidth="2.1" />
        <circle cx="14" cy="16" r="2.2" fill={accent} />
        <path
          d="M14 5.5V9.5M14 22.5V26.5M3.5 16H7.5M20.5 16H24.5"
          stroke={fg}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="29"
          y="20.5"
          fill={fg}
          fontFamily="'DM Sans', sans-serif"
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="-0.03em"
        >
          steelseries
        </text>
      </svg>
    );
  }

  if (id === 'intel') {
    return (
      <svg
        viewBox="0 0 96 34"
        className="w-full max-w-[72px] h-7"
        role="img"
        aria-label="Intel"
        fill="none"
      >
        <rect x="19" y="4" width="4.5" height="4.5" fill={accent} />
        <rect x="19" y="11" width="4.5" height="16.5" fill={fg} />
        <path
          d="M28.5 27.5V11H33V13.2C34.2 11.5 36.2 10.7 38.5 10.7C42.4 10.7 45 13.3 45 17.5V27.5H40.5V18.2C40.5 15.8 39.2 14.5 37.1 14.5C34.8 14.5 33 16.1 33 18.8V27.5H28.5Z"
          fill={fg}
        />
        <path
          d="M52 6.5V11H56.5V14.7H52V21.7C52 23.3 52.8 24 54.4 24H56.5V27.5H53.4C49.6 27.5 47.6 25.6 47.6 21.8V14.7H45.2V11H47.6V6.5H52Z"
          fill={fg}
        />
        <path
          d="M66.2 27.8C61.2 27.8 57.8 24.4 57.8 19.2C57.8 14.1 61.1 10.7 66 10.7C71 10.7 74 14 74 19V20.5H62.3C62.7 22.8 64.3 24.1 66.5 24.1C68.2 24.1 69.5 23.4 70.3 22.2L73.5 24.4C72 26.6 69.4 27.8 66.2 27.8ZM62.4 17.3H69.5C69.2 15.2 67.9 14 66 14C64 14 62.7 15.2 62.4 17.3Z"
          fill={fg}
        />
        <rect x="77.2" y="4.5" width="4.4" height="23" fill={fg} />
      </svg>
    );
  }

  if (id === 'zotac') {
    return (
      <div className="flex flex-col items-center justify-center gap-1">
        <div className="px-2.5 py-1 rounded-md bg-[#0D0E12] text-white text-[13px] font-extrabold tracking-[0.08em] uppercase">
          ZOTAC
        </div>
        <span className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#DC1E2D]">
          GAMING
        </span>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 116 28"
      className="w-full max-w-[84px] h-6"
      role="img"
      aria-label="ASUS"
      fill="none"
    >
      <path d="M4 23L13 5H19L28 23H22.2L20.5 19.2H11.5L9.8 23H4ZM13.2 15.2H18.8L16 9.3L13.2 15.2Z" fill={fg} />
      <path
        d="M31 18.2H36.8C37 19.4 38 19.8 40.5 19.8C43.1 19.8 44 19.3 44 18.3C44 17.4 43.2 17 40.2 16.6L37.4 16.2C32.8 15.5 31.2 13.7 31.2 10.6C31.2 6.8 34.4 5 40.3 5C45.8 5 49 6.8 49.3 10.3H43.6C43.4 9.2 42.3 8.8 40.1 8.8C37.8 8.8 36.8 9.3 36.8 10.2C36.8 11.1 37.6 11.5 40.3 11.9L43.2 12.3C48.1 13 49.7 14.8 49.7 18C49.7 21.8 46.5 23.5 40.3 23.5C34.2 23.5 31.2 21.6 31 18.2Z"
        fill={fg}
      />
      <path
        d="M54 5H59.8V16.6C59.8 18.8 61.1 19.7 63.6 19.7C66.1 19.7 67.4 18.8 67.4 16.6V5H73.2V16.8C73.2 21.4 69.8 23.5 63.6 23.5C57.4 23.5 54 21.4 54 16.8V5Z"
        fill={fg}
      />
      <path
        d="M77.5 18.2H83.3C83.5 19.4 84.5 19.8 87 19.8C89.6 19.8 90.5 19.3 90.5 18.3C90.5 17.4 89.7 17 86.7 16.6L83.9 16.2C79.3 15.5 77.7 13.7 77.7 10.6C77.7 6.8 80.9 5 86.8 5C92.3 5 95.5 6.8 95.8 10.3H90.1C89.9 9.2 88.8 8.8 86.6 8.8C84.3 8.8 83.3 9.3 83.3 10.2C83.3 11.1 84.1 11.5 86.8 11.9L89.7 12.3C94.6 13 96.2 14.8 96.2 18C96.2 21.8 93 23.5 86.8 23.5C80.7 23.5 77.7 21.6 77.5 18.2Z"
        fill={fg}
      />
    </svg>
  );
}

interface BrandSectionProps {
  variant?: DesignOption;
  selectedBrand: string | null;
  onSelectBrand: (brand: BrandItem) => void;
  onViewMore: () => void;
}

const OPTION2_BRAND_PAGES: BrandItem[][] = [
  OPTION2_BRANDS.slice(0, 3),
  OPTION2_BRANDS.slice(3, 6),
  OPTION2_BRANDS.slice(6, 9),
  OPTION2_BRANDS.slice(9, 12),
];

export function BrandSection({
  variant = 'option2',
  selectedBrand,
  onSelectBrand,
  onViewMore,
}: BrandSectionProps) {
  const isOpt2 = variant === 'option2';
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';
  const brandTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeBrandPage, setActiveBrandPage] = useState(0);

  const handleBrandScroll = () => {
    const el = brandTrackRef.current;
    if (!el || el.clientWidth <= 0) return;
    const nextPage = Math.max(
      0,
      Math.min(OPTION2_BRAND_PAGES.length - 1, Math.round(el.scrollLeft / el.clientWidth))
    );
    if (nextPage !== activeBrandPage) {
      setActiveBrandPage(nextPage);
    }
  };

  const handleDotClick = (pageIndex: number) => {
    const el = brandTrackRef.current;
    setActiveBrandPage(pageIndex);
    if (!el) return;
    el.scrollTo({
      left: pageIndex * el.clientWidth,
      behavior: 'smooth',
    });
  };

  if (isOpt2) {
    return (
      <section
        id="section-brands"
        aria-label="Shop By Brand"
        className="bg-[#F6F6F7] px-4 py-5"
      >
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0D0E12] leading-tight mb-3.5">
          Shop By Brand
        </h2>

        <div
          ref={brandTrackRef}
          onScroll={handleBrandScroll}
          role="region"
          aria-label="Swipe horizontally to browse brands"
          className="w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar touch-pan-x"
        >
          {OPTION2_BRAND_PAGES.map((pageBrands, pageIdx) => (
            <div
              key={`brand-page-${pageIdx}`}
              className="w-full shrink-0 snap-start snap-always grid grid-cols-3 gap-2.5"
            >
              {pageBrands.map((brand, idx) => {
                const isSelected = selectedBrand === brand.id;
                return (
                  <motion.button
                    key={brand.id}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.3,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectBrand(brand)}
                    aria-label={brand.name}
                    className={`bg-white rounded-[14px] px-2.5 pt-3 pb-3.5 min-h-[134px] sm:min-h-[144px] flex flex-col items-center justify-between shadow-[0_2px_10px_rgba(13,14,18,0.04)] border transition-all duration-150 ${
                      isSelected
                        ? 'border-[#DC1E2D] ring-1 ring-[#DC1E2D]'
                        : 'border-black/[0.04] hover:border-black/15'
                    }`}
                  >
                    <span className="w-full text-[12.5px] font-semibold text-[#0D0E12] leading-[1.2] text-center line-clamp-2 min-h-[30px] flex items-center justify-center">
                      {brand.name}
                    </span>

                    <div className="flex-1 w-full flex items-center justify-center pt-1.5">
                      {brand.image ? (
                        <div className="w-full max-w-[92px] h-[74px] flex items-center justify-center overflow-hidden">
                          <img
                            src={brand.image}
                            alt={brand.name}
                            referrerPolicy="no-referrer"
                            draggable={false}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-full flex items-center justify-center px-0.5">
                          <BrandLogo id={brand.id} active={false} />
                        </div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>

        {/* 4 horizontal swipe indicator dots below Shop By Brand */}
        <div
          className="mt-3.5 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Brand pages"
        >
          {OPTION2_BRAND_PAGES.map((_, pageIdx) => {
            const isActive = activeBrandPage === pageIdx;
            return (
              <button
                key={`brand-dot-${pageIdx}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show brands page ${pageIdx + 1}`}
                onClick={() => handleDotClick(pageIdx)}
                className={`h-[7px] rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-5 bg-[#DC1E2D]'
                    : 'w-[7px] bg-[#D1D5DB] hover:bg-[#9CA3AF]'
                }`}
              />
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section id="section-brands" aria-label="Shop by Brand" className="px-4">
      <SectionHeader title="Shop by Brand" variant={variant} onViewMore={onViewMore} />

      <div className="grid grid-cols-3 gap-2.5">
        {BRANDS.map((brand, idx) => {
          const isSelected = selectedBrand === brand.id;
          return (
            <motion.button
              key={brand.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.34, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectBrand(brand)}
              aria-label={brand.name}
              className={`px-3 flex items-center justify-center transition-colors duration-150 ${
                isOpt3
                  ? 'h-[68px] rounded-[20px] shadow-[0_2px_12px_rgba(13,14,18,0.04)]'
                  : 'h-[64px] rounded-[16px]'
              } ${
                isSelected
                  ? 'bg-[#0D0E12] border border-[#0D0E12]'
                  : isOpt4
                  ? 'bg-[#F3F4F6] border border-transparent hover:border-black/10'
                  : isOpt3
                  ? 'bg-white border border-black/[0.04] hover:border-[#DC1E2D]/40'
                  : 'bg-[#F6F6F7] border border-black/[0.06] hover:border-black/20'
              }`}
            >
              <BrandLogo id={brand.id} active={isSelected} />
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
