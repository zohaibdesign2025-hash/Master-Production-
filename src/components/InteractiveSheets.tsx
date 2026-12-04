import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Product } from '../data/homepageData';
import type { DesignOption } from './MobileHeader';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface MenuDrawerProps {
  open: boolean;
  variant: DesignOption;
  onChangeVariant: (v: DesignOption) => void;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenOption2Listing?: () => void;
  onOpenOption2Pdp?: () => void;
}

const MENU_LINKS = [
  { id: 'section-new-arrivals', label: 'Latest' },
  { id: 'section-categories', label: 'Shop by Category' },
  { id: 'section-keyboards', label: 'Keyboards' },
  { id: 'section-chairs-tables', label: 'Gaming Chairs & Tables' },
  { id: 'section-mouse', label: 'Mouse' },
  { id: 'section-brands', label: 'Shop by Brand' },
  { id: 'section-help', label: 'Need any help?' },
];

export function MenuDrawer({
  open,
  variant,
  onChangeVariant,
  onClose,
  onNavigateSection,
  onOpenOption2Listing,
  onOpenOption2Pdp,
}: MenuDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-center">
          <div className="w-full max-w-[460px] relative flex" onClick={onClose}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-[80%] max-w-[320px] h-full bg-white shadow-2xl flex flex-col"
            >
          <div className="h-14 px-4 flex items-center justify-between border-b border-black/[0.06]">
            <span className="font-editorial text-[19px] font-semibold text-[#0D0E12]">
              Catalog
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#4B5563] hover:bg-[#F3F4F6]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {MENU_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigateSection(item.id);
                  onClose();
                }}
                className="w-full px-3.5 py-3 rounded-xl flex items-center justify-between text-left text-[14px] font-semibold text-[#0D0E12] hover:bg-[#F7F7F8] active:bg-[#EFEFF1] transition-colors"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-black/[0.06] space-y-2">
            {onOpenOption2Listing && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOption2Listing();
                }}
                className="w-full h-10 rounded-xl bg-[#0D0E12] text-white text-[12.5px] font-semibold hover:bg-black transition-colors"
              >
                Option 2 Listing Page
              </button>
            )}
            {onOpenOption2Pdp && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOption2Pdp();
                }}
                className="w-full h-10 rounded-xl bg-[#F3F4F6] text-[#0D0E12] border border-black/10 text-[12.5px] font-semibold hover:bg-[#E5E7EB] transition-colors"
              >
                Option 2 Product Detail
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onChangeVariant('option2');
                onClose();
              }}
              className="w-full h-10 rounded-xl bg-[#F3F4F6] text-[#0D0E12] border border-black/10 text-[12.5px] font-semibold hover:bg-[#E5E7EB] transition-colors"
            >
              Option 2 Home Page
            </button>
          </div>
            </motion.aside>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface CartSheetProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartSheet({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartSheetProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.numericPrice * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-center items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 35 }}
            className="relative z-10 w-full max-w-[460px] bg-white rounded-t-[26px] max-h-[82vh] flex flex-col shadow-2xl"
          >
        <div className="w-10 h-1 bg-[#D1D5DB] rounded-full mx-auto mt-3 mb-1" />
        <div className="px-5 py-3 flex items-center justify-between border-b border-black/[0.06]">
          <h3 className="font-editorial text-[20px] font-semibold text-[#0D0E12]">
            Cart ({items.reduce((acc, i) => acc + i.quantity, 0)})
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#4B5563] hover:bg-[#F3F4F6]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="py-12 flex flex-col items-center text-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-[#F4F4F6] text-[#6B7280] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.7} />
              </div>
              <p className="text-[14px] font-semibold text-[#0D0E12]">
                Your cart is empty
              </p>
              <p className="text-[12.5px] text-[#6B7280] max-w-[240px]">
                Tap the red + button on any in-stock item to add it here.
              </p>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F7F7F8] border border-black/[0.04]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-white"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-[#0D0E12] line-clamp-1">
                    {product.name}
                  </p>
                  <p className="text-[13px] font-bold text-[#DC1E2D] tabular-nums mt-0.5">
                    {product.price}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      aria-label="Decrease quantity"
                      className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-[#0D0E12]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[13px] font-semibold tabular-nums min-w-[18px] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      aria-label="Increase quantity"
                      className="w-7 h-7 rounded-lg bg-white border border-black/10 flex items-center justify-center text-[#0D0E12]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(product.id)}
                  aria-label={`Remove ${product.name}`}
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-[#6B7280] hover:text-[#DC1E2D]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-black/[0.06] bg-white space-y-3 pb-[calc(16px+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-medium text-[#6B7280]">Subtotal</span>
              <span className="font-display text-[17px] font-bold text-[#0D0E12] tabular-nums">
                BHD {subtotal.toFixed(3)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={onClearCart}
                className="h-11 rounded-[4px] border border-black/15 text-[13px] font-semibold text-[#4B5563] hover:bg-[#F7F7F8]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={onClose}
                className="col-span-2 h-11 rounded-[4px] bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[13.5px] font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface FavoritesSheetProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
}

export function FavoritesSheet({
  open,
  products,
  onClose,
  onToggleFavorite,
  onAddToCart,
}: FavoritesSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-center items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 35 }}
            className="relative z-10 w-full max-w-[460px] bg-white rounded-t-[26px] max-h-[82vh] flex flex-col shadow-2xl"
          >
        <div className="w-10 h-1 bg-[#D1D5DB] rounded-full mx-auto mt-3 mb-1" />
        <div className="px-5 py-3 flex items-center justify-between border-b border-black/[0.06]">
          <h3 className="font-editorial text-[20px] font-semibold text-[#0D0E12]">
            Favorites ({products.length})
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close favorites"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#4B5563] hover:bg-[#F3F4F6]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-[calc(20px+env(safe-area-inset-bottom))]">
          {products.length === 0 ? (
            <div className="py-12 flex flex-col items-center text-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-[#F4F4F6] text-[#6B7280] flex items-center justify-center">
                <Heart className="w-6 h-6" strokeWidth={1.7} />
              </div>
              <p className="text-[14px] font-semibold text-[#0D0E12]">
                No favorites saved yet
              </p>
              <p className="text-[12.5px] text-[#6B7280] max-w-[240px]">
                Tap the heart icon on any product to save it for later.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F7F7F8] border border-black/[0.04]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-white"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-[#0D0E12] line-clamp-1">
                    {product.name}
                  </p>
                  <p className="text-[13px] font-bold text-[#0D0E12] tabular-nums mt-0.5">
                    {product.price}
                  </p>
                  <span className="inline-block text-[11px] font-medium text-[#6B7280] mt-0.5">
                    {product.badge}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    aria-label="Remove from favorites"
                    className="w-9 h-9 rounded-xl bg-white border border-black/10 flex items-center justify-center text-[#DC1E2D]"
                  >
                    <Heart className="w-4 h-4" fill="currentColor" />
                  </button>
                  <button
                    type="button"
                    disabled={!product.inStock}
                    onClick={() => onAddToCart(product)}
                    aria-label="Add to cart"
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      product.inStock
                        ? 'bg-[#DC1E2D] text-white'
                        : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface ProductQuickViewProps {
  product: Product | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductQuickView({
  product,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddToCart,
}: ProductQuickViewProps) {
  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex justify-center items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 35 }}
            className="relative z-10 w-full max-w-[460px] bg-white rounded-t-[26px] p-5 pb-[calc(20px+env(safe-area-inset-bottom))] shadow-2xl"
          >
        <div className="w-10 h-1 bg-[#D1D5DB] rounded-full mx-auto mb-3" />
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="text-[11.5px] font-semibold text-[#6B7280]">
            {product.section} · {product.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product preview"
            className="w-8 h-8 rounded-lg bg-[#F4F4F6] flex items-center justify-center text-[#4B5563]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          className={`aspect-[16/10] w-full rounded-2xl overflow-hidden mb-4 ${
            product.imageFit === 'contain' ? 'bg-white border border-black/[0.06]' : 'bg-[#F4F4F6]'
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`w-full h-full ${
              product.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover'
            }`}
          />
        </div>

        <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[#0D0E12] leading-snug">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2 mt-1.5">
          <p className="text-[19px] font-bold text-[#DC1E2D] tabular-nums">
            {product.price}
          </p>
          {product.originalPrice && (
            <p className="text-[13px] text-[#9CA3AF] line-through tabular-nums">
              {product.originalPrice}
            </p>
          )}
        </div>
        {product.description && (
          <p className="mt-2 text-[13px] text-[#4B5563] leading-relaxed">
            {product.description}
          </p>
        )}

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-label="Toggle favorite"
            className={`w-12 h-12 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
              isFavorite
                ? 'border-[#DC1E2D]/30 bg-[#DC1E2D]/10 text-[#DC1E2D]'
                : 'border-black/15 text-[#4B5563]'
            }`}
          >
            <Heart
              className="w-5 h-5"
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => {
              if (!product.inStock) return;
              onAddToCart(product);
              onClose();
            }}
            className={`flex-1 h-12 rounded-[4px] font-semibold text-[14px] flex items-center justify-center gap-2 transition-all ${
              product.inStock
                ? 'bg-[#DC1E2D] hover:bg-[#C11624] text-white'
                : 'bg-[#ECEEEF] text-[#9CA3AF] cursor-not-allowed'
            }`}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface ProfileSheetProps {
  open: boolean;
  onClose: () => void;
  onOpenHelp: () => void;
}

export function ProfileSheet({ open, onClose, onOpenHelp }: ProfileSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-center items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 35 }}
            className="relative z-10 w-full max-w-[460px] bg-white rounded-t-[26px] p-5 pb-[calc(20px+env(safe-area-inset-bottom))] shadow-2xl"
          >
        <div className="w-10 h-1 bg-[#D1D5DB] rounded-full mx-auto mb-3" />
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#F4F4F6] text-[#0D0E12] flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-[16px] font-bold text-[#0D0E12]">
                Guest Account
              </h3>
              <p className="text-[12.5px] text-[#6B7280]">
                Delivery to Saudi Arabia, Kuwait, Oman
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="w-9 h-9 rounded-xl bg-[#F4F4F6] flex items-center justify-center text-[#4B5563]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenHelp();
          }}
          className="w-full h-11 rounded-xl bg-[#0D0E12] text-white text-[13.5px] font-semibold"
        >
          Support over Chat
        </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
