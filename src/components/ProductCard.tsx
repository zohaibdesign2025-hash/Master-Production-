import { useState } from 'react';
import { Check, Heart, Minus, Package, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Product, ProductBadge } from '../data/homepageData';
import type { DesignOption } from './MobileHeader';

interface ProductCardProps {
  product: Product;
  variant: DesignOption;
  index?: number;
  isFavorite: boolean;
  cartQuantity?: number;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onUpdateCartQty?: (id: string, delta: number) => void;
  onOpenProduct: (product: Product) => void;
}

function getBadgeStyle(badge: ProductBadge) {
  switch (badge) {
    case 'New':
      return 'bg-[#0D0E12]/88 text-white';
    case 'In Stock':
      return 'bg-white/92 text-[#0D0E12] border border-black/[0.06]';
    case 'Out of Stock':
      return 'bg-[#F3F4F6]/95 text-[#6B7280] border border-black/[0.06]';
    case 'Sale':
      return 'bg-[#DC1E2D] text-white';
  }
}

export function ProductCard({
  product,
  variant,
  index = 0,
  isFavorite,
  cartQuantity = 0,
  onToggleFavorite,
  onAddToCart,
  onUpdateCartQty,
  onOpenProduct,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 950);
  };

  const handleHeart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  if (isOpt4) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.34,
          delay: (index % 2) * 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ y: -2 }}
        onClick={() => onOpenProduct(product)}
        className="flex flex-col cursor-pointer group"
      >
        <div className="relative w-full aspect-square rounded-[18px] overflow-hidden bg-[#F5F5F7]">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-[#F3F4F6] text-[#9CA3AF] p-3 text-center">
              <Package className="w-7 h-7" strokeWidth={1.6} />
              <span className="text-[11px] font-medium line-clamp-2">{product.name}</span>
            </div>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.82 }}
            onClick={handleHeart}
            aria-label={
              isFavorite
                ? `Remove ${product.name} from favorites`
                : `Add ${product.name} to favorites`
            }
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/18 backdrop-blur-[2px] flex items-center justify-center transition-colors"
          >
            <motion.span
              animate={isFavorite ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
              className="flex items-center justify-center"
            >
              <Heart
                className={`w-[18px] h-[18px] transition-colors ${
                  isFavorite ? 'text-[#DC1E2D]' : 'text-white'
                }`}
                strokeWidth={1.85}
                fill={isFavorite ? 'currentColor' : 'none'}
              />
            </motion.span>
          </motion.button>
        </div>

        <div className="mt-2.5 px-0.5 flex items-baseline justify-between gap-2">
          <h3 className="min-w-0 text-[13.5px] font-medium text-[#0D0E12] truncate">
            {product.name}
          </h3>
          <span className="text-[13.5px] font-semibold text-[#0D0E12] tabular-nums shrink-0 whitespace-nowrap">
            {product.price}
          </span>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.36,
        delay: (index % 2) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -2 }}
      onClick={() => onOpenProduct(product)}
      className={`flex flex-col justify-between cursor-pointer group transition-shadow ${
        isOpt3
          ? 'bg-white rounded-[22px] p-2.5 shadow-[0_2px_14px_rgba(13,14,18,0.04)] hover:shadow-[0_8px_22px_rgba(13,14,18,0.08)] border border-black/[0.04]'
          : ''
      }`}
    >
      <div>
        <div
          className={`relative w-full overflow-hidden ${
            isOpt3
              ? 'aspect-square rounded-[16px] bg-[#F3F4F6]'
              : 'aspect-square rounded-[16px] bg-[#F6F6F7]'
          }`}
        >
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-[#F3F4F6] text-[#9CA3AF] p-3 text-center">
              <Package className="w-7 h-7" strokeWidth={1.6} />
              <span className="text-[11px] font-medium line-clamp-2">{product.name}</span>
            </div>
          )}

          <span
            className={`absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-[0.01em] leading-tight backdrop-blur-xs ${getBadgeStyle(
              product.badge
            )}`}
          >
            {product.badge}
          </span>

          <motion.button
            type="button"
            whileTap={{ scale: 0.82 }}
            onClick={handleHeart}
            aria-label={
              isFavorite
                ? `Remove ${product.name} from favorites`
                : `Add ${product.name} to favorites`
            }
            className={`absolute top-1.5 right-1.5 w-8 h-8 rounded-full backdrop-blur-xs flex items-center justify-center transition-colors ${
              isOpt3 ? 'bg-white/95 shadow-xs' : 'bg-white/82'
            }`}
          >
            <motion.span
              animate={isFavorite ? { scale: [1, 1.32, 1] } : { scale: 1 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="flex items-center justify-center"
            >
              <Heart
                className={`w-[16px] h-[16px] transition-colors ${
                  isFavorite ? 'text-[#DC1E2D]' : 'text-[#0D0E12]'
                }`}
                strokeWidth={1.75}
                fill={isFavorite ? 'currentColor' : 'none'}
              />
            </motion.span>
          </motion.button>
        </div>

        <h3
          className={
            isOpt3
              ? 'mt-2.5 px-0.5 text-[13px] font-semibold text-[#0D0E12] leading-[1.35] line-clamp-2 min-h-[36px]'
              : 'mt-2 px-0.5 text-left text-[12.5px] font-semibold text-[#0D0E12] leading-[1.32] tracking-[-0.01em] line-clamp-2 min-h-[33px]'
          }
        >
          {product.name}
        </h3>
      </div>

      <div
        className={`mt-2 px-0.5 flex items-center justify-between gap-2`}
      >
        <div className="flex items-baseline gap-1.5 flex-wrap min-w-0">
          <span className="text-[13.5px] font-bold tracking-[-0.015em] text-[#0D0E12] tabular-nums whitespace-nowrap">
            {product.price}
          </span>
          {product.originalPrice && (
            <span className="text-[11px] font-normal text-[#9CA3AF] line-through tabular-nums whitespace-nowrap">
              {product.originalPrice}
            </span>
          )}
        </div>

        {cartQuantity > 0 && product.inStock && onUpdateCartQty ? (
          <motion.div
            key="qty-stepper"
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="h-7 px-1 rounded-full bg-white shadow-[0_2px_10px_rgba(13,14,18,0.14)] border border-black/[0.08] flex items-center gap-1 shrink-0"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={(e) => {
                e.stopPropagation();
                onUpdateCartQty(product.id, -1);
              }}
              aria-label={`Decrease quantity of ${product.name}`}
              className="w-5 h-5 rounded-full flex items-center justify-center text-[#0D0E12] hover:bg-[#F3F4F6] transition-colors"
            >
              <Minus className="w-3 h-3" strokeWidth={2.2} />
            </motion.button>
            <span className="min-w-[14px] text-center text-[11.5px] font-bold text-[#0D0E12] tabular-nums select-none">
              {cartQuantity}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              aria-label={`Increase quantity of ${product.name}`}
              className="w-5 h-5 rounded-full flex items-center justify-center text-[#0D0E12] hover:bg-[#DC1E2D] hover:text-white transition-colors"
            >
              <Plus className="w-3 h-3" strokeWidth={2.2} />
            </motion.button>
          </motion.div>
        ) : (
          <motion.button
            type="button"
            whileTap={product.inStock ? { scale: 0.85 } : undefined}
            transition={{ type: 'spring', stiffness: 500, damping: 24 }}
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={
              product.inStock
                ? `Add ${product.name} to cart`
                : `${product.name} is out of stock`
            }
            className={`flex items-center justify-center shrink-0 rounded-full transition-colors duration-150 ${
              isOpt3 ? 'w-8 h-8' : 'w-7 h-7'
            } ${
              !product.inStock
                ? 'bg-[#EAECEF] text-[#9CA3AF] cursor-not-allowed'
                : justAdded
                ? 'bg-[#0D0E12] text-white'
                : 'bg-[#DC1E2D] hover:bg-[#C11624] text-white shadow-[0_3px_10px_rgba(220,30,45,0.22)]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.5, opacity: 0, rotate: -30 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Check className="w-[14px] h-[14px]" strokeWidth={2.5} />
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="flex items-center justify-center"
                >
                  <Plus className="w-[15px] h-[15px]" strokeWidth={2.4} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </div>
    </motion.article>
  );
}
