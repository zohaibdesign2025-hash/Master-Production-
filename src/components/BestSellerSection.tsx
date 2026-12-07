import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { Product } from '../data/homepageData';
import type { DesignOption } from './MobileHeader';
import { ProductCard } from './ProductCard';

interface HorizontalProductSectionProps {
  id?: string;
  title?: string;
  products: Product[];
  variant?: DesignOption;
  favoriteIds: string[];
  cartQtyById?: Record<string, number>;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onUpdateCartQty?: (id: string, delta: number) => void;
  onOpenProduct: (product: Product) => void;
  onViewMore?: () => void;
}

export function BestSellerSection({
  id = 'section-best-sellers',
  title = 'Best Sellers',
  products,
  variant = 'option2',
  favoriteIds,
  cartQtyById = {},
  onToggleFavorite,
  onAddToCart,
  onUpdateCartQty,
  onOpenProduct,
  onViewMore,
}: HorizontalProductSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(products.length > 2);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [products.length]);

  const scrollByCards = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(180, Math.round(el.clientWidth + 14));
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  if (products.length === 0) return null;

  return (
    <section
      id={id}
      aria-label={title}
      className="px-4 scroll-mt-16"
    >
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0D0E12] leading-tight">
          {title}
        </h2>

        <div className="flex items-center gap-2 shrink-0">
          {onViewMore && (
            <button
              type="button"
              onClick={onViewMore}
              className="group flex items-center gap-0.5 min-h-[32px] text-[13px] font-medium text-[#6B7280] hover:text-[#DC1E2D] whitespace-nowrap transition-colors mr-0.5"
            >
              <span>View More</span>
              <ChevronRight
                className="w-3.5 h-3.5 text-[#DC1E2D] transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </button>
          )}

          <div className="flex items-center gap-1.5" role="group" aria-label={`Scroll ${title} products`}>
            <motion.button
              type="button"
              whileTap={canScrollLeft ? { scale: 0.9 } : undefined}
              onClick={() => scrollByCards('left')}
              disabled={!canScrollLeft}
              aria-label={`Scroll ${title} left`}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                canScrollLeft
                  ? 'bg-white border-black/[0.12] text-[#0D0E12] hover:border-[#DC1E2D] hover:text-[#DC1E2D] shadow-xs'
                  : 'bg-[#F6F6F7] border-black/[0.06] text-[#9CA3AF] cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2.2} />
            </motion.button>

            <motion.button
              type="button"
              whileTap={canScrollRight ? { scale: 0.9 } : undefined}
              onClick={() => scrollByCards('right')}
              disabled={!canScrollRight}
              aria-label={`Scroll ${title} right`}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                canScrollRight
                  ? 'bg-white border-black/[0.12] text-[#0D0E12] hover:border-[#DC1E2D] hover:text-[#DC1E2D] shadow-xs'
                  : 'bg-[#F6F6F7] border-black/[0.06] text-[#9CA3AF] cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-4 h-4" strokeWidth={2.2} />
            </motion.button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory touch-pan-x pb-0.5"
      >
        {products.map((product, idx) => (
          <div
            key={product.id}
            className="w-[calc((100%-14px)/2)] shrink-0 snap-start"
          >
            <ProductCard
              product={product}
              variant={variant}
              index={idx}
              isFavorite={favoriteIds.includes(product.id)}
              cartQuantity={cartQtyById[product.id] ?? 0}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onUpdateCartQty={onUpdateCartQty}
              onOpenProduct={onOpenProduct}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
