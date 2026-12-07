import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  Check,
  ChevronRight,
  Minus,
  Package,
  Plus,
  Search,
  SlidersHorizontal,
  Tag,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { OPTION2_LISTING_PRODUCTS, type Product } from '../data/homepageData';
import type { CartItem } from './InteractiveSheets';
import { TrustAndHelpSection } from './TrustAndHelpSection';

export type Option2ListingCategory =
  | 'all'
  | 'Latest'
  | 'New Arrivals'
  | 'Ready PC & Offers'
  | 'Computer Parts'
  | 'Keyboards'
  | 'Gaming Chairs & Tables'
  | 'Mouse'
  | 'Monitor'
  | 'Accessories'
  | 'Smart Appliances'
  | 'Vending Machine';

export type Option2Sort = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'offers-first';
export type Option2Availability = 'all' | 'in-stock' | 'out-of-stock';

const CATEGORY_OPTIONS: { id: Option2ListingCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'Latest', label: 'Latest' },
  { id: 'Ready PC & Offers', label: 'Ready PC & Offers' },
  { id: 'Computer Parts', label: 'Computer Parts' },
  { id: 'Accessories', label: 'Accessories' },
  { id: 'Monitor', label: 'Monitor' },
  { id: 'Smart Appliances', label: 'Smart Appliances' },
  { id: 'Vending Machine', label: 'Vending Machine' },
  { id: 'Keyboards', label: 'Keyboards' },
  { id: 'Gaming Chairs & Tables', label: 'Gaming Chairs & Tables' },
  { id: 'Mouse', label: 'Mouse' },
];

const BRAND_FILTERS = [
  'All',
  'Lian-Li',
  'Mastermind',
  'DXRacer',
  'ASUS',
  'ASRock',
  'Fractal',
  'DeepCool',
  'Samsung',
  'AOC',
  'Alienware',
  'Attack Shark',
  'Redragon',
  'Acegeek',
  'Divoom',
  'HP',
  'NZXT',
  'Cafe Desire',
] as const;

const AVAILABILITY_OPTIONS: { id: Option2Availability; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'in-stock', label: 'In Stock' },
  { id: 'out-of-stock', label: 'Out of Stock' },
];

const SORT_OPTIONS: { id: Option2Sort; label: string; shortLabel: string }[] = [
  { id: 'featured', label: 'Featured', shortLabel: 'Sort by' },
  { id: 'offers-first', label: 'Special Offers First', shortLabel: 'Offers' },
  { id: 'price-asc', label: 'Price: Low to High', shortLabel: 'Price ↑' },
  { id: 'price-desc', label: 'Price: High to Low', shortLabel: 'Price ↓' },
  { id: 'name-asc', label: 'Name: A to Z', shortLabel: 'A–Z' },
];

interface Option2ListingPageProps {
  initialCategory?: Option2ListingCategory;
  initialBrand?: string;
  cartItems: CartItem[];
  onBackToHomepage: () => void;
  onAddToCart: (product: Product) => void;
  onUpdateCartQty: (id: string, delta: number) => void;
  onOpenCart: () => void;
  onOpenProduct: (product: Product) => void;
  onContactAction: (method: 'WhatsApp' | 'Call') => void;
  onShowToast: (msg: string) => void;
}

function matchesCategory(product: Product, category: Option2ListingCategory) {
  if (category === 'all') return true;
  if (category === 'New Arrivals' && product.section === 'Latest') return true;
  if (product.section === category) return true;
  if (product.websiteCategory === category) return true;
  if (category === 'Ready PC & Offers') {
    return (
      product.websiteCategory === 'Ready PC & Offers' ||
      product.badge === 'New' ||
      product.badge === 'Sale' ||
      Boolean(product.discountBadge)
    );
  }
  return false;
}

function matchesBrand(product: Product, brand: string) {
  if (brand === 'All') return true;
  const b = brand.toLowerCase();
  return (
    product.brand?.toLowerCase().includes(b) ||
    product.name.toLowerCase().includes(b)
  );
}

function isOfferProduct(product: Product) {
  return (
    product.badge === 'Sale' ||
    product.badge === 'New' ||
    Boolean(product.discountBadge) ||
    Boolean(product.originalPrice)
  );
}

function getCardBadgeColor(product: Product) {
  if (product.discountBadge || product.badge === 'Sale') return 'text-[#DC1E2D]';
  if (product.badge === 'Out of Stock') return 'text-[#6B7280]';
  return 'text-[#0D0E12]';
}

export function Option2ListingPage({
  initialCategory = 'all',
  initialBrand = 'All',
  cartItems,
  onBackToHomepage,
  onAddToCart,
  onUpdateCartQty,
  onOpenCart,
  onOpenProduct,
  onContactAction,
  onShowToast,
}: Option2ListingPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<Option2ListingCategory>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [availability, setAvailability] = useState<Option2Availability>('all');
  const [maxPrice, setMaxPrice] = useState<number>(1300);
  const [offersOnly, setOffersOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<Option2Sort>('featured');

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = OPTION2_LISTING_PRODUCTS.filter((product) => {
      if (!matchesCategory(product, selectedCategory)) return false;
      if (!matchesBrand(product, selectedBrand)) return false;
      if (availability === 'in-stock' && !product.inStock) return false;
      if (availability === 'out-of-stock' && product.inStock) return false;
      if (product.numericPrice > maxPrice) return false;
      if (offersOnly && !isOfferProduct(product)) return false;
      if (
        q &&
        !product.name.toLowerCase().includes(q) &&
        !product.section.toLowerCase().includes(q) &&
        !(product.brand ?? '').toLowerCase().includes(q) &&
        !(product.description ?? '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.numericPrice - b.numericPrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.numericPrice - a.numericPrice);
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'offers-first') {
      return [...list].sort((a, b) => Number(isOfferProduct(b)) - Number(isOfferProduct(a)));
    }
    return list;
  }, [
    selectedCategory,
    selectedBrand,
    availability,
    maxPrice,
    offersOnly,
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'all') count += 1;
    if (selectedBrand !== 'All') count += 1;
    if (availability !== 'all') count += 1;
    if (maxPrice < 1300) count += 1;
    return count;
  }, [selectedCategory, selectedBrand, availability, maxPrice]);

  const pageTitle = useMemo(() => {
    if (offersOnly && selectedCategory === 'all') return 'Special Offers';
    if (selectedBrand !== 'All' && selectedCategory === 'all') {
      return `${selectedBrand} Products`;
    }
    if (selectedCategory === 'all') return 'All Products';
    return selectedCategory;
  }, [offersOnly, selectedBrand, selectedCategory]);

  const currentSort = SORT_OPTIONS.find((s) => s.id === sortBy) ?? SORT_OPTIONS[0];

  const handleResetAll = () => {
    setSelectedCategory('all');
    setSelectedBrand('All');
    setAvailability('all');
    setMaxPrice(1300);
    setOffersOnly(false);
    setSortBy('featured');
    setSearchQuery('');
    onShowToast('Filters reset');
  };

  const cartQtyById = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.product.id] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const totalCartQty = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalCartAmount = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.numericPrice * item.quantity,
        0
      ),
    [cartItems]
  );

  const previewThumbItems = useMemo(
    () => [...cartItems].reverse().slice(0, 2),
    [cartItems]
  );

  const latestCartItem = cartItems[cartItems.length - 1];

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    if (!product.inStock) {
      onShowToast('Currently Out of Stock');
      return;
    }
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 950);
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Top Header matching reference: Circular Back + Left-Aligned Title + Circular Search */}
      <header className="sticky top-0 z-30 bg-white border-b border-black/[0.08]">
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1 flex items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.14 }}
              onClick={onBackToHomepage}
              aria-label="Back to Option 2 homepage"
              className="w-9 h-9 rounded-full border border-black/[0.12] bg-white text-[#4B5563] hover:text-[#0D0E12] hover:border-black/25 flex items-center justify-center shrink-0 transition-colors"
            >
              <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={1.9} />
            </motion.button>

            <h1 className="text-[18.5px] font-bold tracking-[-0.02em] text-[#0D0E12] truncate leading-tight">
              {pageTitle}
            </h1>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.14 }}
            onClick={() => {
              setSearchOpen((prev) => {
                if (prev) setSearchQuery('');
                return !prev;
              });
            }}
            aria-label={searchOpen ? 'Close search' : 'Search products'}
            className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
              searchOpen
                ? 'border-[#DC1E2D] bg-[#DC1E2D] text-white'
                : 'border-black/[0.12] bg-white text-[#4B5563] hover:text-[#0D0E12] hover:border-black/25'
            }`}
          >
            {searchOpen ? (
              <X className="w-[17px] h-[17px]" strokeWidth={2} />
            ) : (
              <Search className="w-[18px] h-[18px]" strokeWidth={1.9} />
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="px-3.5 pb-2.5"
            >
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-[#6B7280] absolute left-3.5 pointer-events-none"
                  strokeWidth={1.9}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search GPUs, chairs, monitors, accessories..."
                  autoFocus
                  aria-label="Search Master Productions catalog"
                  className="w-full h-10 pl-10 pr-9 rounded-full bg-[#F3F4F6] border border-black/[0.06] text-[13.5px] text-[#0D0E12] placeholder:text-[#6B7280] focus:outline-none focus:bg-white focus:border-[#DC1E2D] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 w-7 h-7 flex items-center justify-center text-[#6B7280] hover:text-[#0D0E12]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className={totalCartQty > 0 ? 'flex-1 pb-[162px]' : 'flex-1 pb-[104px]'}>
        {/* Horizontal Pill Filter Row matching reference: Filter | Sort by | Discount / Special Offers */}
        <section
          aria-label="Catalog filters"
          className="bg-white px-3 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            className={`h-[36px] px-3.5 rounded-full border text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              activeFilterCount > 0
                ? 'border-[#DC1E2D] bg-[#DC1E2D]/8 text-[#DC1E2D]'
                : 'border-[#D1D5DB] bg-white text-[#0D0E12] hover:border-[#9CA3AF]'
            }`}
          >
            <SlidersHorizontal className="w-[15px] h-[15px]" strokeWidth={1.9} />
            <span>
              Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSortSheetOpen(true)}
            className={`h-[36px] px-3.5 rounded-full border text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              sortBy !== 'featured'
                ? 'border-[#0D0E12] bg-[#0D0E12] text-white'
                : 'border-[#D1D5DB] bg-white text-[#0D0E12] hover:border-[#9CA3AF]'
            }`}
          >
            <ArrowUpDown className="w-[15px] h-[15px]" strokeWidth={1.9} />
            <span>{currentSort.shortLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setOffersOnly((prev) => {
                const next = !prev;
                onShowToast(next ? 'Showing Special Offers & New' : 'Showing all deals');
                return next;
              });
            }}
            className={`h-[36px] px-3.5 rounded-full border text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              offersOnly
                ? 'border-[#DC1E2D] bg-[#DC1E2D] text-white'
                : 'border-[#D1D5DB] bg-white text-[#0D0E12] hover:border-[#9CA3AF]'
            }`}
          >
            <Tag className="w-[15px] h-[15px]" strokeWidth={1.9} />
            <span>Discount</span>
          </button>
        </section>

        {/* Active Filter Indicator Strip (visible only when narrowed down) */}
        {(activeFilterCount > 0 || searchQuery.trim().length > 0) && (
          <div className="px-3 pb-2 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="h-7 px-2.5 rounded-full bg-[#F3F4F6] text-[11.5px] font-medium text-[#0D0E12] flex items-center gap-1"
                >
                  <span>{selectedCategory}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {selectedBrand !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedBrand('All')}
                  className="h-7 px-2.5 rounded-full bg-[#F3F4F6] text-[11.5px] font-medium text-[#0D0E12] flex items-center gap-1"
                >
                  <span>{selectedBrand}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {availability !== 'all' && (
                <button
                  type="button"
                  onClick={() => setAvailability('all')}
                  className="h-7 px-2.5 rounded-full bg-[#F3F4F6] text-[11.5px] font-medium text-[#0D0E12] flex items-center gap-1"
                >
                  <span>{availability === 'in-stock' ? 'In Stock' : 'Out of Stock'}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleResetAll}
              className="text-[12px] font-semibold text-[#DC1E2D] shrink-0"
            >
              Reset
            </button>
          </div>
        )}

        {/* 3-Column Product Grid matching reference layout */}
        <section aria-label="Products listing" className="px-3 pt-1 pb-6">
          {filteredProducts.length === 0 ? (
            <div className="rounded-[16px] bg-[#F6F6F7] border border-black/[0.06] p-8 text-center flex flex-col items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white text-[#6B7280] flex items-center justify-center border border-black/[0.06]">
                <Package className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <div>
                <p className="text-[14.5px] font-bold text-[#0D0E12]">
                  No products found
                </p>
                <p className="text-[12px] text-[#6B7280] mt-0.5">
                  Try adjusting your filters or search keyword.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAll}
                className="h-9 px-4 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[12.5px] font-semibold transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              {filteredProducts.map((product, idx) => {
                const isJustAdded = justAddedId === product.id;
                const cartQty = cartQtyById[product.id] ?? 0;
                const imgFailed = Boolean(failedImages[product.id]);
                const pillLabel = product.discountBadge ?? product.badge;

                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min((idx % 9) * 0.03, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => onOpenProduct(product)}
                    className="bg-white rounded-[14px] p-1.5 pb-2.5 border border-black/[0.06] shadow-[0_1px_6px_rgba(13,14,18,0.05)] hover:shadow-[0_6px_16px_rgba(13,14,18,0.08)] flex flex-col justify-between cursor-pointer group transition-shadow min-w-0"
                  >
                    <div>
                      {/* Square Product Image Container */}
                      <div
                        className={`relative w-full aspect-square rounded-[10px] overflow-hidden ${
                          product.imageFit === 'contain' ? 'bg-white' : 'bg-[#F6F6F7]'
                        }`}
                      >
                        {!imgFailed ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                            }
                            className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                              product.imageFit === 'contain'
                                ? 'object-contain p-1.5'
                                : 'object-cover'
                            }`}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-1 bg-[#F3F4F6] text-[#9CA3AF] p-2 text-center">
                            <Package className="w-5 h-5" strokeWidth={1.6} />
                            <span className="text-[10px] font-medium line-clamp-2">
                              {product.name}
                            </span>
                          </div>
                        )}

                        {/* Top-left floating white capsule pill */}
                        <span
                          className={`absolute top-1 left-1 px-2 py-[2px] rounded-full bg-white/95 shadow-[0_1px_4px_rgba(13,14,18,0.12)] text-[9.5px] sm:text-[10px] font-bold leading-tight whitespace-nowrap ${getCardBadgeColor(
                            product
                          )}`}
                        >
                          {pillLabel}
                        </span>

                        {/* Bottom-right floating Quick-Add / Quantity Stepper */}
                        {cartQty > 0 && product.inStock ? (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute bottom-1.5 right-1.5 h-7 sm:h-8 px-1.5 rounded-full bg-white shadow-[0_2px_10px_rgba(13,14,18,0.16)] border border-black/[0.08] flex items-center gap-1"
                          >
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.85 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                onUpdateCartQty(product.id, -1);
                              }}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[#0D0E12] hover:bg-[#F3F4F6] transition-colors"
                            >
                              <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={2.2} />
                            </motion.button>
                            <span className="min-w-[14px] text-center text-[11.5px] sm:text-[12px] font-bold text-[#0D0E12] tabular-nums select-none">
                              {cartQty}
                            </span>
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.85 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                onAddToCart(product);
                              }}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[#0D0E12] hover:bg-[#DC1E2D] hover:text-white transition-colors"
                            >
                              <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={2.2} />
                            </motion.button>
                          </div>
                        ) : (
                          <motion.button
                            type="button"
                            whileTap={product.inStock ? { scale: 0.85 } : undefined}
                            onClick={(e) => handleQuickAdd(e, product)}
                            disabled={!product.inStock}
                            aria-label={
                              product.inStock
                                ? `Add ${product.name} to cart`
                                : `${product.name} is out of stock`
                            }
                            className={`absolute bottom-1.5 right-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-[0_2px_8px_rgba(13,14,18,0.16)] border transition-colors ${
                              !product.inStock
                                ? 'bg-white/85 border-black/[0.06] text-[#9CA3AF] cursor-not-allowed'
                                : isJustAdded
                                ? 'bg-[#DC1E2D] border-[#DC1E2D] text-white'
                                : 'bg-white border-black/[0.06] text-[#0D0E12] hover:bg-[#DC1E2D] hover:text-white hover:border-[#DC1E2D]'
                            }`}
                          >
                            {isJustAdded ? (
                              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                            ) : (
                              <Plus className="w-4 h-4" strokeWidth={2.2} />
                            )}
                          </motion.button>
                        )}
                      </div>

                      {/* 2-line Product Title */}
                      <h2 className="mt-2 px-0.5 text-[11.5px] sm:text-[12px] font-medium text-[#0D0E12] leading-[1.3] line-clamp-2 min-h-[30px] text-left">
                        {product.name}
                      </h2>
                    </div>

                    {/* Price Row */}
                    <div className="mt-1.5 px-0.5 flex items-baseline gap-1 flex-wrap">
                      <span className="text-[12px] sm:text-[13px] font-bold tracking-[-0.02em] text-[#0D0E12] tabular-nums whitespace-nowrap">
                        {product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] font-normal text-[#9CA3AF] line-through tabular-nums whitespace-nowrap">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>

        {/* Existing Master Productions Footer Section (Store Benefits + Need any help?) */}
        <div className="pt-4 pb-2 border-t border-black/[0.06] bg-white">
          <TrustAndHelpSection variant="option2" onContactAction={onContactAction} />
        </div>
      </main>

      {/* Floating View Cart Pill — visible only when at least 1 item is in cart */}
      <AnimatePresence>
        {totalCartQty > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="fixed bottom-[calc(90px+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-[332px] pointer-events-none flex justify-center"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onOpenCart}
              aria-label={`View cart, ${totalCartQty} ${totalCartQty === 1 ? 'item' : 'items'}, BHD ${totalCartAmount.toFixed(3)}`}
              className="pointer-events-auto w-full rounded-full bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-[0_10px_28px_rgba(13,14,18,0.16)] pl-2.5 pr-4 py-2 flex items-center gap-2.5 text-left hover:shadow-[0_14px_32px_rgba(13,14,18,0.2)] transition-shadow"
            >
              <div className="flex items-center -space-x-2 shrink-0">
                {previewThumbItems.map((item, i) => (
                  <div
                    key={item.product.id}
                    style={{ zIndex: previewThumbItems.length - i }}
                    className="w-9 h-9 rounded-[10px] bg-white border border-black/[0.08] shadow-[0_1px_4px_rgba(13,14,18,0.08)] overflow-hidden p-0.5 flex items-center justify-center"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.shortName ?? item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain rounded-[7px]"
                    />
                  </div>
                ))}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1 min-w-0">
                  <span className="text-[14px] font-bold tracking-[-0.015em] text-[#0D0E12] leading-tight shrink-0">
                    View cart
                  </span>
                  {latestCartItem && (
                    <span className="text-[11px] font-medium text-[#6B7280] truncate">
                      · {latestCartItem.product.shortName ?? latestCartItem.product.name}
                    </span>
                  )}
                </div>
                <p className="text-[12px] font-medium text-[#4B5563] leading-tight mt-0.5 tabular-nums truncate">
                  {totalCartQty} {totalCartQty === 1 ? 'item' : 'items'} · BHD{' '}
                  {totalCartAmount.toFixed(3)}
                </p>
              </div>

              <ChevronRight
                className="w-4 h-4 text-[#4B5563] shrink-0"
                strokeWidth={2.2}
              />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Bottom Sheet */}
      <AnimatePresence>
        {filterSheetOpen && (
          <div className="fixed inset-0 z-50 flex justify-center items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setFilterSheetOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 35 }}
              className="relative z-10 w-full max-w-[460px] bg-white rounded-t-[24px] max-h-[85vh] flex flex-col shadow-2xl"
            >
              <div className="w-10 h-1 bg-[#D1D5DB] rounded-full mx-auto mt-3 mb-1" />
              <div className="px-5 py-3 flex items-center justify-between border-b border-black/[0.06]">
                <div>
                  <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#0D0E12]">
                    Filter Products
                  </h2>
                  <p className="text-[12px] text-[#6B7280] tabular-nums">
                    {filteredProducts.length} matching products
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  aria-label="Close filter sheet"
                  className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#4B5563]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                {/* Category */}
                <div className="space-y-2.5">
                  <p className="text-[13px] font-bold text-[#0D0E12]">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORY_OPTIONS.map((cat) => {
                      const active = selectedCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`h-8 px-3.5 rounded-full text-[12px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#DC1E2D] text-white'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Brand */}
                <div className="space-y-2.5">
                  <p className="text-[13px] font-bold text-[#0D0E12]">Brand</p>
                  <div className="flex flex-wrap gap-2">
                    {BRAND_FILTERS.map((brand) => {
                      const active = selectedBrand === brand;
                      return (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => setSelectedBrand(brand)}
                          className={`h-8 px-3.5 rounded-full text-[12px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#0D0E12] text-white'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {brand}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-bold text-[#0D0E12]">Max Price</p>
                    <span className="text-[12.5px] font-bold text-[#DC1E2D] tabular-nums">
                      Up to BHD {maxPrice}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={1300}
                    step={5}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    aria-label="Maximum price in Bahraini Dinars"
                    className="w-full accent-[#DC1E2D] cursor-pointer"
                  />
                </div>

                {/* Availability */}
                <div className="space-y-2.5">
                  <p className="text-[13px] font-bold text-[#0D0E12]">Availability</p>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABILITY_OPTIONS.map((opt) => {
                      const active = availability === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAvailability(opt.id)}
                          className={`h-8 px-3.5 rounded-full text-[12px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#DC1E2D] text-white'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-black/[0.06] bg-white grid grid-cols-3 gap-2.5 pb-[calc(16px+env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="h-11 rounded-full bg-[#F3F4F6] text-[13px] font-semibold text-[#0D0E12] hover:bg-[#E5E7EB] transition-colors"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  className="col-span-2 h-11 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[13.5px] font-semibold tabular-nums transition-colors"
                >
                  Show {filteredProducts.length} Products
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sort By Bottom Sheet */}
      <AnimatePresence>
        {sortSheetOpen && (
          <div className="fixed inset-0 z-50 flex justify-center items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSortSheetOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 35 }}
              className="relative z-10 w-full max-w-[460px] bg-white rounded-t-[24px] p-5 pb-[calc(20px+env(safe-area-inset-bottom))] shadow-2xl"
            >
              <div className="w-10 h-1 bg-[#D1D5DB] rounded-full mx-auto mb-3" />
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#0D0E12]">
                  Sort by
                </h2>
                <button
                  type="button"
                  onClick={() => setSortSheetOpen(false)}
                  aria-label="Close sort options"
                  className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#4B5563]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                {SORT_OPTIONS.map((opt) => {
                  const active = sortBy === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSortBy(opt.id);
                        setSortSheetOpen(false);
                        onShowToast(`Sorted by: ${opt.label}`);
                      }}
                      className={`w-full px-3.5 py-3 rounded-xl flex items-center justify-between text-[14px] font-medium transition-colors ${
                        active
                          ? 'bg-[#DC1E2D]/8 text-[#DC1E2D] font-semibold'
                          : 'text-[#0D0E12] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="w-4 h-4 text-[#DC1E2D]" strokeWidth={2.4} />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
