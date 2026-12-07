import { useMemo, useState } from 'react';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BestSellerSection } from './components/BestSellerSection';
import { BottomNav, type NavTab } from './components/BottomNav';
import { ChairsPromoBanner } from './components/ChairsPromoBanner';
import {
  CartSheet,
  FavoritesSheet,
  MenuDrawer,
  ProductQuickView,
  ProfileSheet,
  type CartItem,
} from './components/InteractiveSheets';
import {
  MobileHeader,
  OPT2_HEADER_CATEGORIES,
  type DesignOption,
  type HeaderFilterTab,
} from './components/MobileHeader';
import {
  Option2ListingPage,
  type Option2ListingCategory,
} from './components/Option2ListingPage';
import { Option2ProductDetailPage } from './components/Option2ProductDetailPage';
import { ProductCard } from './components/ProductCard';
import { PromoSlider } from './components/PromoSlider';
import { SectionHeader } from './components/SectionHeader';
import { BrandSection, CategorySection } from './components/ShopSections';
import { TrustAndHelpSection } from './components/TrustAndHelpSection';
import {
  ALL_PRODUCTS,
  CHAIRS_TABLES_PRODUCTS,
  KEYBOARD_PRODUCTS,
  MOUSE_PRODUCTS,
  NEW_ARRIVALS_PRODUCTS,
  OPTION2_BEST_SELLER_PRODUCTS,
  OPTION2_LISTING_PRODUCTS,
  OPTION2_NEW_ARRIVALS_CAROUSEL_PRODUCTS,
  OPTION2_NEW_ITEMS_PRODUCTS,
  OPTION2_PDP_FEATURED_PRODUCT,
  type BrandItem,
  type CategoryItem,
  type Product,
} from './data/homepageData';

type QuickFilter = 'all' | 'new-arrivals' | 'keyboards' | 'chairs-tables' | 'mouse';

const QUICK_FILTERS: { id: QuickFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'keyboards', label: 'Keyboards' },
  { id: 'chairs-tables', label: 'Gaming Chairs & Tables' },
  { id: 'mouse', label: 'Mouse' },
];

export default function App() {
  const [screenMode, setScreenMode] = useState<
    | 'homepage'
    | 'option2-listing'
    | 'option2-pdp'
  >('homepage');
  const [variant, setVariant] = useState<DesignOption>('option2');
  const [opt2ListingCategory, setOpt2ListingCategory] =
    useState<Option2ListingCategory>('all');
  const [opt2ListingBrand, setOpt2ListingBrand] = useState<string>('All');
  const [opt2PdpProduct, setOpt2PdpProduct] = useState<Product>(
    OPTION2_PDP_FEATURED_PRODUCT
  );
  const [opt2PdpReturnTo, setOpt2PdpReturnTo] = useState<'homepage' | 'option2-listing'>(
    'option2-listing'
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<NavTab>('catalog');

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<QuickFilter>('all');
  const [opt2HeaderFilter, setOpt2HeaderFilter] = useState<HeaderFilterTab>('all');
  const [inStockOnly, setInStockOnly] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2200);
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartQtyById = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.product.id] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const cartTotalAmount = useMemo(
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

  const favoriteProducts = useMemo(
    () =>
      [...OPTION2_LISTING_PRODUCTS, OPTION2_PDP_FEATURED_PRODUCT].filter((p) =>
        favoriteIds.includes(p.id)
      ),
    [favoriteIds]
  );

  const filterStock = (products: Product[]) =>
    inStockOnly ? products.filter((p) => p.inStock) : products;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.section.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q) ||
        (p.brand?.toLowerCase().includes(q) ?? false) ||
        (p.sku?.toLowerCase().includes(q) ?? false) ||
        (p.websiteCategory?.toLowerCase().includes(q) ?? false)
    );
  }, [searchQuery]);

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed from Favorites');
        return prev.filter((item) => item !== id);
      }
      showToast('Added to Favorites');
      return [...prev, id];
    });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    if (!product.inStock) return;
    const safeQty = Math.max(1, quantity);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        );
      }
      return [...prev, { product, quantity: safeQty }];
    });
    showToast(safeQty > 1 ? `Added ${safeQty} items to Cart` : 'Added to Cart');
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openOption2Listing = (
    category: Option2ListingCategory = 'all',
    brand = 'All'
  ) => {
    setVariant('option2');
    setOpt2ListingCategory(category);
    setOpt2ListingBrand(brand);
    setScreenMode('option2-listing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openOption2Pdp = (
    product: Product = OPTION2_PDP_FEATURED_PRODUCT,
    returnTo: 'homepage' | 'option2-listing' = 'option2-listing'
  ) => {
    setVariant('option2');
    setOpt2PdpProduct(product);
    setOpt2PdpReturnTo(returnTo);
    setScreenMode('option2-pdp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNavTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'catalog') {
      if (screenMode === 'option2-listing') {
        setOpt2ListingCategory('all');
        setOpt2ListingBrand('All');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (tab === 'favorites') {
      setFavoritesOpen(true);
    } else if (tab === 'cart') {
      setCartOpen(true);
    } else if (tab === 'profile') {
      setProfileOpen(true);
    } else if (tab === 'center') {
      if (screenMode === 'option2-listing') {
        setOpt2ListingCategory('Ready PC & Offers');
        setOpt2ListingBrand('All');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (screenMode === 'option2-pdp') {
        openOption2Listing('Ready PC & Offers');
      } else {
        scrollToSection('section-new-arrivals');
      }
      showToast(
        screenMode === 'option2-listing' || screenMode === 'option2-pdp'
          ? 'Showing Ready PC & Offers'
          : isOpt2
          ? 'Showing Latest'
          : 'Showing New Arrivals'
      );
    }
  };

  const handleSelectCategory = (cat: CategoryItem) => {
    const next = selectedCategory === cat.id ? null : cat.id;
    setSelectedCategory(next);
    if (variant === 'option2') {
      openOption2Listing((cat.listingCategory as Option2ListingCategory) ?? 'all');
      return;
    }
    if (cat.id === 'motherboards') {
      scrollToSection('section-new-arrivals');
    } else if (next) {
      showToast(`Category: ${cat.name}`);
    }
  };

  const handleSelectBrand = (brand: BrandItem) => {
    const next = selectedBrand === brand.id ? null : brand.id;
    setSelectedBrand(next);
    if (variant === 'option2') {
      const b = brand.name.toLowerCase();
      const hasMatchingProducts = OPTION2_LISTING_PRODUCTS.some(
        (p) =>
          (p.brand?.toLowerCase().includes(b) ?? false) ||
          p.name.toLowerCase().includes(b)
      );
      if (hasMatchingProducts) {
        openOption2Listing('all', brand.name);
        return;
      }
    }
    if (next) {
      showToast(`Brand: ${brand.name}`);
    }
  };

  const handleContactAction = (method: 'WhatsApp' | 'Call') => {
    if (method === 'WhatsApp') {
      showToast('WhatsApp Support: +973 39904707');
    } else {
      showToast('Call Support: +973 17401204');
    }
  };

  const isOpt2 = variant === 'option2';
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';
  const showAll = isOpt4 || (isOpt2 ? opt2HeaderFilter === 'all' : activeFilter === 'all');

  const opt2FilteredProducts = useMemo(() => {
    let items: Product[] = [];
    switch (opt2HeaderFilter) {
      case 'ready-pc-offers':
        items = OPTION2_LISTING_PRODUCTS.filter(
          (p) =>
            p.websiteCategory === 'Ready PC & Offers' ||
            p.badge === 'Sale' ||
            p.badge === 'New' ||
            Boolean(p.discountBadge)
        );
        break;
      case 'computer-parts':
        items = OPTION2_LISTING_PRODUCTS.filter(
          (p) => p.websiteCategory === 'Computer Parts'
        );
        break;
      case 'accessories':
        items = OPTION2_LISTING_PRODUCTS.filter(
          (p) =>
            p.websiteCategory === 'Accessories' ||
            p.websiteCategory === 'Gaming Chairs & Tables'
        );
        break;
      case 'monitor':
        items = OPTION2_LISTING_PRODUCTS.filter(
          (p) => p.websiteCategory === 'Monitor'
        );
        break;
      case 'smart-appliances':
        items = OPTION2_LISTING_PRODUCTS.filter(
          (p) => p.websiteCategory === 'Smart Appliances'
        );
        break;
      case 'vending-machine':
        items = OPTION2_LISTING_PRODUCTS.filter(
          (p) => p.websiteCategory === 'Vending Machine'
        );
        break;
      default:
        items = [];
    }
    return filterStock(items);
  }, [opt2HeaderFilter, inStockOnly]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#EFEFF1] flex flex-col items-center">
        {/* Desktop preview switcher outside the mobile app viewport */}
        <div className="hidden sm:flex flex-wrap justify-center items-center gap-1 p-1 my-3 mx-3 rounded-full bg-white border border-black/[0.08] shadow-xs">
          <button
            type="button"
            onClick={() => {
              setVariant('option2');
              setScreenMode('homepage');
            }}
            className={`relative px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap ${
              screenMode === 'homepage' && variant === 'option2'
                ? 'text-white'
                : 'text-[#6B7280] hover:text-[#0D0E12]'
            }`}
          >
            {screenMode === 'homepage' && variant === 'option2' && (
              <motion.span
                layoutId="desktop-variant-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#0D0E12]"
              />
            )}
            <span className="relative z-10">Option 2</span>
          </button>
          <button
            type="button"
            onClick={() => openOption2Listing('all')}
            className={`relative px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap ${
              screenMode === 'option2-listing'
                ? 'text-white'
                : 'text-[#6B7280] hover:text-[#0D0E12]'
            }`}
          >
            {screenMode === 'option2-listing' && (
              <motion.span
                layoutId="desktop-variant-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#DC1E2D]"
              />
            )}
            <span className="relative z-10">Option 2 Listing</span>
          </button>
          <button
            type="button"
            onClick={() => openOption2Pdp(OPTION2_PDP_FEATURED_PRODUCT, 'option2-listing')}
            className={`relative px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap ${
              screenMode === 'option2-pdp'
                ? 'text-white'
                : 'text-[#6B7280] hover:text-[#0D0E12]'
            }`}
          >
            {screenMode === 'option2-pdp' && (
              <motion.span
                layoutId="desktop-variant-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#DC1E2D]"
              />
            )}
            <span className="relative z-10">Option 2 Detail</span>
          </button>
        </div>

        <div
          className={`w-full max-w-[460px] min-h-screen sm:min-h-[calc(100vh-64px)] sm:shadow-[0_0_48px_rgba(13,14,18,0.08)] flex flex-col relative transition-colors duration-300 ${
            isOpt3 ? 'bg-[#F3F4F6]' : 'bg-white'
          }`}
        >
          {screenMode === 'option2-pdp' ? (
            <Option2ProductDetailPage
              key={opt2PdpProduct.id}
              product={opt2PdpProduct}
              favoriteIds={favoriteIds}
              onBack={() => setScreenMode(opt2PdpReturnTo)}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(p) => handleAddToCart(p)}
              onSelectProduct={(p) => setOpt2PdpProduct(p)}
              onExploreBrand={(brand) => openOption2Listing('all', brand)}
              onContactAction={handleContactAction}
              onShowToast={showToast}
            />
          ) : screenMode === 'option2-listing' ? (
            <Option2ListingPage
              key={`${opt2ListingCategory}-${opt2ListingBrand}`}
              initialCategory={opt2ListingCategory}
              initialBrand={opt2ListingBrand}
              cartItems={cartItems}
              onBackToHomepage={() => {
                setVariant('option2');
                setScreenMode('homepage');
              }}
              onAddToCart={(p) => handleAddToCart(p)}
              onUpdateCartQty={handleUpdateQty}
              onOpenCart={() => setCartOpen(true)}
              onOpenProduct={(p) => openOption2Pdp(p, 'option2-listing')}
              onContactAction={handleContactAction}
              onShowToast={showToast}
            />
          ) : (
            <>
          <MobileHeader
            variant={variant}
            cartCount={cartCount}
            searchOpen={searchOpen}
            searchQuery={searchQuery}
            activeFilter={opt2HeaderFilter}
            onSelectFilter={(next) => {
              setOpt2HeaderFilter(next);
              if (next !== 'all') {
                const label = OPT2_HEADER_CATEGORIES.find((c) => c.id === next)?.label;
                if (label) showToast(label);
              }
            }}
            onToggleMenu={() => setMenuOpen(true)}
            onToggleSearch={() => {
              setSearchOpen((prev) => {
                if (prev) setSearchQuery('');
                return !prev;
              });
            }}
            onSearchChange={setSearchQuery}
            onOpenCart={() => setCartOpen(true)}
            onOpenLocation={() => setProfileOpen(true)}
            onOpenNotifications={() =>
              showToast('ZOTAC RTX 50 Series & Latest Arrivals live!')
            }
          />

          <main className={isOpt2 && cartCount > 0 ? 'flex-1 pb-[162px]' : 'flex-1 pb-[96px]'}>
            {/* Immediate live search results below search bar for Option 2 */}
            <AnimatePresence>
              {isOpt2 && searchQuery.trim().length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  aria-label="Search results"
                  className="px-4 pt-3 pb-5 bg-white"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0D0E12] leading-tight">
                      Results ({searchResults.length})
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-[12.5px] font-semibold text-[#DC1E2D]"
                    >
                      Clear
                    </button>
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="bg-[#F6F6F7] rounded-2xl p-6 text-center border border-black/[0.06]">
                      <p className="text-[13.5px] font-medium text-[#6B7280]">
                        No products matched &ldquo;{searchQuery}&rdquo;
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3.5">
                      {searchResults.map((product, idx) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          variant={variant}
                          index={idx}
                          isFavorite={favoriteIds.includes(product.id)}
                          cartQuantity={cartQtyById[product.id] ?? 0}
                          onToggleFavorite={handleToggleFavorite}
                          onAddToCart={handleAddToCart}
                          onUpdateCartQty={handleUpdateQty}
                          onOpenProduct={(p) => openOption2Pdp(p, 'homepage')}
                        />
                      ))}
                    </div>
                  )}
                </motion.section>
              )}
            </AnimatePresence>

            {/* Hero banner / framed showcase */}
            <PromoSlider
              variant={variant}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              onOpenProduct={(p) =>
                isOpt2 ? openOption2Pdp(p, 'homepage') : setQuickViewProduct(p)
              }
              onSelectSlide={(slideId) => {
                if (isOpt2) {
                  if (slideId === 'dxracer-chairs') {
                    scrollToSection('section-chairs-tables');
                  } else if (slideId === 'new-monitors' || slideId === 'samsung-monitors') {
                    openOption2Listing('Monitor');
                  } else if (slideId === 'flooss-bnpl') {
                    openOption2Listing('Ready PC & Offers');
                  } else {
                    openOption2Listing('Computer Parts');
                  }
                  return;
                }
                if (slideId === 'dxracer-chairs' || slideId === 'mastermind-chairs-hero') {
                  scrollToSection('section-chairs-tables');
                } else {
                  scrollToSection('section-new-arrivals');
                }
              }}
            />

            <div className={isOpt2 ? 'pt-4 space-y-7 bg-white' : 'pt-6 space-y-7'}>
              {/* Option 3 filter header & red/white segmented pill tabs directly below banner */}
              {isOpt3 && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="px-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <AnimatePresence mode="wait">
                      <motion.h2
                        key={activeFilter}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="text-[19px] font-semibold tracking-[-0.02em] text-[#0D0E12] leading-tight"
                      >
                        {activeFilter === 'all'
                          ? 'New Arrivals'
                          : QUICK_FILTERS.find((f) => f.id === activeFilter)?.label}
                      </motion.h2>
                    </AnimatePresence>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setInStockOnly((prev) => {
                          const next = !prev;
                          showToast(next ? 'Showing In Stock only' : 'Showing all items');
                          return next;
                        });
                      }}
                      aria-label="Filter in-stock items"
                      className={`px-3 py-1 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-colors ${
                        inStockOnly
                          ? 'bg-[#0D0E12] text-white'
                          : 'text-[#6B7280] hover:text-[#0D0E12]'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.8} />
                      <span>{inStockOnly ? 'In Stock' : 'View More'}</span>
                    </motion.button>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                    {QUICK_FILTERS.map((filter) => {
                      const isActive = activeFilter === filter.id;
                      return (
                        <motion.button
                          key={filter.id}
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => {
                            if (isActive && filter.id !== 'all') {
                              setActiveFilter('all');
                            } else {
                              setActiveFilter(filter.id);
                            }
                          }}
                          className={`relative h-9 px-4 rounded-full text-[12.5px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                            isActive
                              ? 'text-white'
                              : 'bg-white text-[#0D0E12] shadow-[0_2px_8px_rgba(13,14,18,0.04)] border border-black/[0.04] hover:border-black/15'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="opt3-filter-pill"
                              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#DC1E2D] shadow-[0_4px_12px_rgba(220,30,45,0.22)]"
                            />
                          )}
                          <span className="relative z-10">{filter.label}</span>
                          {isActive && filter.id !== 'all' && (
                            <X className="relative z-10 w-3.5 h-3.5 opacity-90" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Option 2 top section heading & filter bar directly below scalloped wave edge */}
              {isOpt2 && (
                <div className="px-4 mb-3.5 flex items-center justify-between gap-3">
                  <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0D0E12] leading-tight">
                    {opt2HeaderFilter === 'all'
                      ? 'Latest'
                      : OPT2_HEADER_CATEGORIES.find((c) => c.id === opt2HeaderFilter)?.label}
                  </h2>
                  <div className="flex items-center gap-2 shrink-0">
                    {opt2HeaderFilter !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setOpt2HeaderFilter('all')}
                        className="h-8 px-3 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[12px] font-semibold text-[#0D0E12] flex items-center gap-1 transition-colors"
                      >
                        <span>All</span>
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setInStockOnly((prev) => {
                          const next = !prev;
                          showToast(next ? 'Showing In Stock only' : 'Showing all items');
                          return next;
                        });
                      }}
                      aria-label="Filter in-stock items"
                      className={`h-8 px-3 rounded-full text-[12px] font-semibold flex items-center gap-1.5 border transition-colors ${
                        inStockOnly
                          ? 'bg-[#DC1E2D] border-[#DC1E2D] text-white shadow-xs'
                          : 'bg-[#F3F4F6] border-black/[0.06] text-[#0D0E12] hover:bg-[#EAECEF]'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={2} />
                      <span>{inStockOnly ? 'In Stock' : 'Filter'}</span>
                    </motion.button>
                  </div>
                </div>
              )}

              {/* Option 2 filtered category content when a header category tab is active */}
              {isOpt2 && opt2HeaderFilter !== 'all' && (
                <section aria-label="Selected website category" className="px-4 space-y-4">
                  {opt2HeaderFilter === 'monitor' && (
                    <div className="rounded-[16px] overflow-hidden bg-[#0D0E12] shadow-xs aspect-[2.72/1]">
                      <img
                        src="https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/114/NEWARRIVALMONITOR20241WEB11-1600x567.jpg"
                        alt="Master Productions Gaming Monitors"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  )}

                  {opt2FilteredProducts.length > 0 && (
                    <div className="grid grid-cols-2 gap-3.5">
                      {opt2FilteredProducts.map((product, idx) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          variant={variant}
                          index={idx}
                          isFavorite={favoriteIds.includes(product.id)}
                          cartQuantity={cartQtyById[product.id] ?? 0}
                          onToggleFavorite={handleToggleFavorite}
                          onAddToCart={handleAddToCart}
                          onUpdateCartQty={handleUpdateQty}
                          onOpenProduct={(p) => openOption2Pdp(p, 'homepage')}
                        />
                      ))}
                    </div>
                  )}
                </section>
              )}

              <AnimatePresence>
                {!isOpt2 && searchQuery.trim().length > 0 && (
                  <motion.section
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    aria-label="Search results"
                    className="px-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h2
                        className={
                          isOpt4
                            ? 'text-[19px] font-bold tracking-[-0.02em] text-[#0D0E12]'
                            : isOpt3
                            ? 'text-[19px] font-semibold tracking-[-0.02em] text-[#0D0E12]'
                            : 'font-editorial italic font-medium text-[22px] text-[#0D0E12]'
                        }
                      >
                        Results ({searchResults.length})
                      </h2>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="text-[12.5px] font-semibold text-[#DC1E2D]"
                      >
                        Clear
                      </button>
                    </div>
                    {searchResults.length === 0 ? (
                      <div className="bg-white rounded-2xl p-6 text-center border border-black/[0.06]">
                        <p className="text-[13.5px] font-medium text-[#6B7280]">
                          No products matched &ldquo;{searchQuery}&rdquo;
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3.5">
                        {searchResults.map((product, idx) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            variant={variant}
                            index={idx}
                            isFavorite={favoriteIds.includes(product.id)}
                            cartQuantity={cartQtyById[product.id] ?? 0}
                            onToggleFavorite={handleToggleFavorite}
                            onAddToCart={handleAddToCart}
                            onUpdateCartQty={handleUpdateQty}
                            onOpenProduct={(p) => setQuickViewProduct(p)}
                          />
                        ))}
                      </div>
                    )}
                  </motion.section>
                )}
              </AnimatePresence>

              {/* Option 4 places Shop by Category right under the hero */}
              {isOpt4 && (
                <CategorySection
                  variant={variant}
                  selectedCategory={selectedCategory}
                  onSelectCategory={handleSelectCategory}
                  onViewMore={() => showToast('All Categories')}
                />
              )}

              {/* New Arrivals */}
              {(showAll || (!isOpt2 && activeFilter === 'new-arrivals')) && (
                <section
                  id="section-new-arrivals"
                  aria-label="New Arrivals"
                  className="px-4 scroll-mt-16"
                >
                  {isOpt4 && (
                    <SectionHeader
                      title="New Arrivals"
                      variant={variant}
                      onViewMore={() => setQuickViewProduct(NEW_ARRIVALS_PRODUCTS[0])}
                    />
                  )}
                  <div className="grid grid-cols-2 gap-3.5">
                    {filterStock(NEW_ARRIVALS_PRODUCTS).map((product, idx) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        variant={variant}
                        index={idx}
                        isFavorite={favoriteIds.includes(product.id)}
                        cartQuantity={cartQtyById[product.id] ?? 0}
                        onToggleFavorite={handleToggleFavorite}
                        onAddToCart={handleAddToCart}
                        onUpdateCartQty={handleUpdateQty}
                        onOpenProduct={(p) =>
                          isOpt2 ? openOption2Pdp(p, 'homepage') : setQuickViewProduct(p)
                        }
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Option 2 & 3 place Shop by Category after New Arrivals */}
              {!isOpt4 && showAll && (
                <CategorySection
                  variant={variant}
                  selectedCategory={selectedCategory}
                  onSelectCategory={handleSelectCategory}
                  onViewMore={() =>
                    isOpt2 ? openOption2Listing('all') : showToast('All Categories')
                  }
                />
              )}

            {/* Keyboards */}
            {(showAll || (!isOpt2 && activeFilter === 'keyboards')) && (
              <section
                id="section-keyboards"
                aria-label="Keyboards"
                className="px-4 scroll-mt-16"
              >
                {showAll && (
                  <SectionHeader
                    title="Keyboards"
                    variant={variant}
                    onViewMore={() =>
                      isOpt2
                        ? openOption2Listing('Keyboards')
                        : setQuickViewProduct(KEYBOARD_PRODUCTS[0])
                    }
                  />
                )}
                <div className="grid grid-cols-2 gap-3.5">
                  {filterStock(KEYBOARD_PRODUCTS).map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant={variant}
                      index={idx}
                      isFavorite={favoriteIds.includes(product.id)}
                      cartQuantity={cartQtyById[product.id] ?? 0}
                      onToggleFavorite={handleToggleFavorite}
                      onAddToCart={handleAddToCart}
                      onUpdateCartQty={handleUpdateQty}
                      onOpenProduct={(p) =>
                        isOpt2 ? openOption2Pdp(p, 'homepage') : setQuickViewProduct(p)
                      }
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Gaming Chairs / Master Collection promotional banner slider */}
            {showAll && (
              <ChairsPromoBanner
                variant={variant}
                onClick={() => scrollToSection('section-chairs-tables')}
                onSelectSection={scrollToSection}
              />
            )}

            {/* Gaming Chairs & Tables */}
            {(showAll || (!isOpt2 && activeFilter === 'chairs-tables')) && (
              <section
                id="section-chairs-tables"
                aria-label="Gaming Chairs & Tables"
                className="px-4 scroll-mt-16"
              >
                {showAll && (
                  <SectionHeader
                    title="Gaming Chairs & Tables"
                    variant={variant}
                    onViewMore={() =>
                      isOpt2
                        ? openOption2Listing('Gaming Chairs & Tables')
                        : setQuickViewProduct(CHAIRS_TABLES_PRODUCTS[0])
                    }
                  />
                )}
                {filterStock(CHAIRS_TABLES_PRODUCTS).length === 0 ? (
                  <div className="bg-white rounded-2xl p-5 text-center border border-black/[0.05]">
                    <p className="text-[13px] font-medium text-[#6B7280]">
                      Currently Out of Stock
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3.5">
                    {filterStock(CHAIRS_TABLES_PRODUCTS).map((product, idx) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        variant={variant}
                        index={idx}
                        isFavorite={favoriteIds.includes(product.id)}
                        cartQuantity={cartQtyById[product.id] ?? 0}
                        onToggleFavorite={handleToggleFavorite}
                        onAddToCart={handleAddToCart}
                        onUpdateCartQty={handleUpdateQty}
                        onOpenProduct={(p) =>
                          isOpt2 ? openOption2Pdp(p, 'homepage') : setQuickViewProduct(p)
                        }
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Mouse */}
            {(showAll || (!isOpt2 && activeFilter === 'mouse')) && (
              <section
                id="section-mouse"
                aria-label="Mouse"
                className="px-4 scroll-mt-16"
              >
                {showAll && (
                  <SectionHeader
                    title="Mouse"
                    variant={variant}
                    onViewMore={() =>
                      isOpt2
                        ? openOption2Listing('Mouse')
                        : setQuickViewProduct(MOUSE_PRODUCTS[0])
                    }
                  />
                )}
                <div className="grid grid-cols-2 gap-3.5">
                  {filterStock(MOUSE_PRODUCTS).map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant={variant}
                      index={idx}
                      isFavorite={favoriteIds.includes(product.id)}
                      cartQuantity={cartQtyById[product.id] ?? 0}
                      onToggleFavorite={handleToggleFavorite}
                      onAddToCart={handleAddToCart}
                      onUpdateCartQty={handleUpdateQty}
                      onOpenProduct={(p) =>
                        isOpt2 ? openOption2Pdp(p, 'homepage') : setQuickViewProduct(p)
                      }
                    />
                  ))}
                </div>
              </section>
            )}

            {/* New Items — 2-visible horizontal scroller */}
            {showAll && isOpt2 && (
              <BestSellerSection
                id="section-new-items"
                title="New Items"
                products={filterStock(OPTION2_NEW_ITEMS_PRODUCTS)}
                variant={variant}
                favoriteIds={favoriteIds}
                cartQtyById={cartQtyById}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
                onUpdateCartQty={handleUpdateQty}
                onOpenProduct={(p) => openOption2Pdp(p, 'homepage')}
                onViewMore={() => openOption2Listing('Latest')}
              />
            )}

            {/* Best Sellers — 2-visible horizontal scroller */}
            {showAll && isOpt2 && (
              <BestSellerSection
                id="section-best-sellers"
                title="Best Sellers"
                products={filterStock(OPTION2_BEST_SELLER_PRODUCTS)}
                variant={variant}
                favoriteIds={favoriteIds}
                cartQtyById={cartQtyById}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
                onUpdateCartQty={handleUpdateQty}
                onOpenProduct={(p) => openOption2Pdp(p, 'homepage')}
                onViewMore={() => openOption2Listing('Ready PC & Offers')}
              />
            )}

            {/* New Arrivals — 2-visible horizontal scroller */}
            {showAll && isOpt2 && (
              <BestSellerSection
                id="section-new-arrivals-scroller"
                title="New Arrivals"
                products={filterStock(OPTION2_NEW_ARRIVALS_CAROUSEL_PRODUCTS)}
                variant={variant}
                favoriteIds={favoriteIds}
                cartQtyById={cartQtyById}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
                onUpdateCartQty={handleUpdateQty}
                onOpenProduct={(p) => openOption2Pdp(p, 'homepage')}
                onViewMore={() => openOption2Listing('New Arrivals')}
              />
            )}

            {/* Shop by Brand */}
            <BrandSection
              variant={variant}
              selectedBrand={selectedBrand}
              onSelectBrand={handleSelectBrand}
              onViewMore={() => showToast('All Brands')}
            />

            {/* Safe Payment, One Year Warranty, Delivery & Support + Need any help? */}
            <div id="section-help" className="scroll-mt-16">
              <TrustAndHelpSection
                variant={variant}
                onContactAction={handleContactAction}
              />
            </div>
          </div>
        </main>
            <AnimatePresence>
              {isOpt2 && cartCount > 0 && (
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
                    onClick={() => setCartOpen(true)}
                    aria-label={`View cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}, BHD ${cartTotalAmount.toFixed(3)}`}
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
                        {cartCount} {cartCount === 1 ? 'item' : 'items'} · BHD{' '}
                        {cartTotalAmount.toFixed(3)}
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
            </>
          )}

          <BottomNav
            variant={
              screenMode === 'option2-listing' || screenMode === 'option2-pdp'
                ? 'option2'
                : variant
            }
            activeTab={activeTab}
            favoritesCount={favoriteIds.length}
            cartCount={cartCount}
            onSelectTab={handleSelectNavTab}
          />

        <AnimatePresence>
          {toastMessage && (
            <motion.div
              key={toastMessage}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              className={`fixed left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#0D0E12] text-white text-[12.5px] font-medium shadow-lg whitespace-nowrap pointer-events-none ${
                cartCount > 0 && ((screenMode === 'homepage' && isOpt2) || screenMode === 'option2-listing')
                  ? 'bottom-[156px]'
                  : 'bottom-[86px]'
              }`}
            >
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>

        <MenuDrawer
          open={menuOpen}
          variant={variant}
          onChangeVariant={(next) => {
            setVariant(next);
            setScreenMode('homepage');
          }}
          onClose={() => setMenuOpen(false)}
          onNavigateSection={(sectionId) => {
            setScreenMode('homepage');
            window.setTimeout(() => scrollToSection(sectionId), 60);
          }}
          onOpenOption2Listing={() => openOption2Listing('all')}
          onOpenOption2Pdp={() =>
            openOption2Pdp(
              OPTION2_PDP_FEATURED_PRODUCT,
              screenMode === 'homepage' ? 'homepage' : 'option2-listing'
            )
          }
        />

        <CartSheet
          open={cartOpen}
          items={cartItems}
          onClose={() => {
            setCartOpen(false);
            setActiveTab('catalog');
          }}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={() => setCartItems([])}
        />

        <FavoritesSheet
          open={favoritesOpen}
          products={favoriteProducts}
          onClose={() => {
            setFavoritesOpen(false);
            setActiveTab('catalog');
          }}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
        />

        <ProductQuickView
          product={quickViewProduct}
          isFavorite={
            quickViewProduct ? favoriteIds.includes(quickViewProduct.id) : false
          }
          onClose={() => setQuickViewProduct(null)}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
        />

        <ProfileSheet
          open={profileOpen}
          onClose={() => {
            setProfileOpen(false);
            setActiveTab('catalog');
          }}
          onOpenHelp={() => scrollToSection('section-help')}
        />
      </div>
    </div>
    </MotionConfig>
  );
}
