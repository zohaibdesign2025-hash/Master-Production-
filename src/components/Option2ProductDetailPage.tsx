import { useMemo, useRef, useState, type TouchEvent } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Heart,
  Package,
  Plus,
  Share,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  OPTION2_LISTING_PRODUCTS,
  OPTION2_PDP_FEATURED_PRODUCT,
  type Product,
} from '../data/homepageData';
import { TrustAndHelpSection } from './TrustAndHelpSection';

interface Option2ProductDetailData {
  sku: string;
  brand: string;
  discountLabel?: string;
  summaryBullets: string[];
  specs: { label: string; value: string }[];
  fullDescription: string;
  galleryImages: { src: string; alt: string; fit?: 'cover' | 'contain' }[];
}

function getProductDetailData(product: Product): Option2ProductDetailData {
  const gallerySources =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [product.image];

  return {
    sku: product.sku ?? product.id.toUpperCase(),
    brand: product.brand ?? 'Master Productions',
    discountLabel: product.discountBadge,
    summaryBullets:
      product.summaryBullets && product.summaryBullets.length > 0
        ? product.summaryBullets
        : [
            product.description ??
              `${product.name} available at Master Productions Bahrain.`,
            `Category: ${product.websiteCategory ?? product.section}`,
            'One year Warranty From Masterproductions.',
            'We deliver to Saudi Arabia, Kuwait, Oman.',
          ],
    specs:
      product.specs && product.specs.length > 0
        ? product.specs
        : [
            { label: 'Brand', value: product.brand ?? 'Master Productions' },
            { label: 'Model / SKU', value: product.sku ?? product.id.toUpperCase() },
            { label: 'Categories', value: product.websiteCategory ?? product.section },
            {
              label: 'Availability',
              value: product.inStock ? 'In Stock' : 'Out Of Stock (Notify when available)',
            },
            { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
          ],
    fullDescription:
      product.description ??
      `${product.name} — available at Master Productions Bahrain with chat technical support and regional delivery to Saudi Arabia, Kuwait, and Oman.`,
    galleryImages: gallerySources.map((src, idx) => ({
      src,
      alt: idx === 0 ? product.name : `${product.shortName ?? product.name} view ${idx + 1}`,
      fit: product.imageFit ?? 'contain',
    })),
  };
}

interface Option2ProductDetailPageProps {
  product?: Product;
  favoriteIds: string[];
  onBack: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onExploreBrand: (brand: string) => void;
  onContactAction: (method: 'WhatsApp' | 'Call') => void;
  onShowToast: (msg: string) => void;
}

export function Option2ProductDetailPage({
  product = OPTION2_PDP_FEATURED_PRODUCT,
  favoriteIds,
  onBack,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onExploreBrand,
  onContactAction,
  onShowToast,
}: Option2ProductDetailPageProps) {
  const detail = getProductDetailData(product);
  const [activeSlide, setActiveSlide] = useState(0);
  const [summaryOpen, setSummaryOpen] = useState(true);
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [notified, setNotified] = useState(false);
  const [justAddedSimilarId, setJustAddedSimilarId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const isFavorite = favoriteIds.includes(product.id);
  const totalSlides = detail.galleryImages.length;

  const similarProducts = useMemo(() => {
    const candidates = OPTION2_LISTING_PRODUCTS.filter((p) => p.id !== product.id);
    const sameCat = candidates.filter(
      (p) => p.section === product.section || p.websiteCategory === product.websiteCategory
    );
    const others = candidates.filter(
      (p) => p.section !== product.section && p.websiteCategory !== product.websiteCategory
    );
    return [...sameCat, ...others].slice(0, 6);
  }, [product]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || totalSlides <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta < -35) {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    } else if (delta > 35) {
      setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
    touchStartX.current = null;
  };

  const handleShare = async () => {
    const shareTitle = product.name;
    const shareUrl = product.productUrl ?? 'https://www.masterproductionsbh.com/';
    try {
      if (navigator.share) {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        onShowToast('Product link copied');
        return;
      }
    } catch {
      // Fallback to toast when native share is dismissed or unavailable
    }
    onShowToast('Link ready to share');
  };

  const handlePrimaryCta = () => {
    if (!product.inStock) {
      setNotified(true);
      onShowToast(`We'll notify you when ${detail.sku} is back in stock`);
      return;
    }
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1000);
  };

  const handleSimilarQuickAdd = (e: React.MouseEvent, item: Product) => {
    e.stopPropagation();
    if (!item.inStock) {
      onShowToast('Currently Out of Stock');
      return;
    }
    onAddToCart(item);
    setJustAddedSimilarId(item.id);
    window.setTimeout(() => {
      setJustAddedSimilarId((curr) => (curr === item.id ? null : curr));
    }, 950);
  };

  const currentSlide = detail.galleryImages[activeSlide] ?? detail.galleryImages[0];
  const currentImgKey = `${product.id}-${activeSlide}`;

  return (
    <div className="flex-1 flex flex-col bg-[#F6F6F7]">
      <main className="flex-1 pb-[96px]">
        {/* Hero Image Gallery with Top Floating Back / Favorite / Share */}
        <section
          aria-label="Product gallery"
          className="relative bg-white pt-3 pb-4 border-b border-black/[0.06]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Floating Top Controls */}
          <div className="absolute top-3 left-3.5 right-3.5 z-20 flex items-center justify-between pointer-events-none">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              aria-label="Go back"
              className="pointer-events-auto w-10 h-10 rounded-full bg-white/95 border border-black/[0.08] shadow-[0_2px_10px_rgba(13,14,18,0.08)] flex items-center justify-center text-[#0D0E12] hover:border-black/20 transition-colors"
            >
              <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={1.9} />
            </motion.button>

            <div className="pointer-events-auto flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
                className="w-10 h-10 rounded-full bg-white/95 border border-black/[0.08] shadow-[0_2px_10px_rgba(13,14,18,0.08)] flex items-center justify-center text-[#0D0E12] hover:border-black/20 transition-colors"
              >
                <Heart
                  className={`w-[18px] h-[18px] ${
                    isFavorite ? 'text-[#DC1E2D]' : 'text-[#0D0E12]'
                  }`}
                  strokeWidth={1.9}
                  fill={isFavorite ? 'currentColor' : 'none'}
                />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={handleShare}
                aria-label="Share product"
                className="w-10 h-10 rounded-full bg-white/95 border border-black/[0.08] shadow-[0_2px_10px_rgba(13,14,18,0.08)] flex items-center justify-center text-[#0D0E12] hover:border-black/20 transition-colors"
              >
                <Share className="w-[17px] h-[17px]" strokeWidth={1.9} />
              </motion.button>
            </div>
          </div>

          {/* Product Slide Viewport */}
          <div className="relative h-[265px] sm:h-[300px] w-full flex items-center justify-center px-8 pt-6 pb-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImgKey}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="w-full h-full flex items-center justify-center"
              >
                {!failedImages[currentImgKey] ? (
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [currentImgKey]: true }))
                    }
                    className={`max-h-full max-w-full rounded-[14px] ${
                      currentSlide.fit === 'contain'
                        ? 'object-contain'
                        : 'object-contain shadow-[0_8px_24px_rgba(13,14,18,0.08)]'
                    }`}
                  />
                ) : (
                  <div className="w-48 h-48 rounded-2xl bg-[#F3F4F6] flex flex-col items-center justify-center gap-2 text-[#9CA3AF]">
                    <Package className="w-8 h-8" strokeWidth={1.6} />
                    <span className="text-[12px] font-medium px-3 text-center">
                      {product.name}
                    </span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots Pill matching reference */}
            {totalSlides > 1 && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/30 backdrop-blur-xs px-2 py-1 rounded-full flex items-center gap-1.5">
                {detail.galleryImages.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      activeSlide === idx ? 'w-2 bg-white' : 'w-1.5 bg-white/55'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Compact Key Attribute Mini-Card matching reference ORIGIN/UAE box */}
        <div className="px-3 pt-3">
          <div className="inline-flex flex-col bg-white rounded-[12px] border border-black/[0.07] shadow-[0_1px_4px_rgba(13,14,18,0.04)] px-3.5 py-2">
            <span className="text-[10.5px] font-bold tracking-[0.04em] text-[#6B7280] uppercase">
              SKU
            </span>
            <span className="text-[13.5px] font-bold text-[#0D0E12] mt-0.5 tabular-nums">
              {detail.sku}
            </span>
          </div>
        </div>

        {/* Main Product Info Card */}
        <section aria-label="Product overview" className="px-3 mt-2.5">
          <div className="bg-white rounded-[16px] border border-black/[0.06] shadow-[0_1px_6px_rgba(13,14,18,0.04)] p-4">
            <button
              type="button"
              onClick={() => onExploreBrand(detail.brand)}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1D4ED8] hover:text-[#DC1E2D] transition-colors text-left"
            >
              <span className="underline underline-offset-2">
                Explore products from {detail.brand}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#4B5563]" strokeWidth={2} />
            </button>

            <h1 className="mt-1.5 text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#0D0E12] leading-[1.3]">
              {product.name}
            </h1>

            <div className="mt-2.5 flex items-baseline gap-2 flex-wrap">
              <span className="text-[19px] font-bold tracking-[-0.02em] text-[#0D0E12] tabular-nums">
                {product.price}
              </span>
              {product.originalPrice && (
                <span className="text-[13.5px] text-[#6B7280] line-through tabular-nums">
                  {product.originalPrice}
                </span>
              )}
              {(product.discountBadge || !product.inStock) && (
                <span className="text-[13px] font-bold text-[#DC1E2D]">
                  {product.discountBadge ?? product.badge}
                </span>
              )}
              <span className="text-[12px] text-[#6B7280]">
                ( Inclusive of VAT )
              </span>
            </div>
          </div>
        </section>

        {/* Accordion Card: Product Summary, Product Information Table, Product Description */}
        <section aria-label="Product details and specifications" className="px-3 mt-2.5">
          <div className="bg-white rounded-[16px] border border-black/[0.06] shadow-[0_1px_6px_rgba(13,14,18,0.04)] overflow-hidden">
            {/* Accordion 1: Product Summary */}
            <button
              type="button"
              onClick={() => setSummaryOpen((prev) => !prev)}
              aria-expanded={summaryOpen}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-black/[0.015] transition-colors"
            >
              <span className="text-[15.5px] font-bold tracking-[-0.01em] text-[#0D0E12]">
                Product Summary
              </span>
              {summaryOpen ? (
                <ChevronUp className="w-[18px] h-[18px] text-[#374151]" strokeWidth={2} />
              ) : (
                <ChevronDown className="w-[18px] h-[18px] text-[#374151]" strokeWidth={2} />
              )}
            </button>

            <AnimatePresence initial={false}>
              {summaryOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="px-3.5 pb-4 space-y-3"
                >
                  {/* Soft Grey Bulleted Summary Sub-Card */}
                  <div className="bg-[#F7F7F8] rounded-[14px] p-4 border border-black/[0.04]">
                    <ul className="list-disc pl-4 space-y-2 text-[13px] text-[#374151] leading-[1.5]">
                      {detail.summaryBullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Nested Product Information Specification Table */}
                  <div className="bg-white rounded-[14px] border border-black/[0.06] px-4 py-3">
                    <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#0D0E12] pb-2.5 border-b border-black/[0.06]">
                      Product Information
                    </h2>
                    <div className="divide-y divide-black/[0.06]">
                      {detail.specs.map((row) => (
                        <div
                          key={row.label}
                          className="py-3 last:pb-1 grid grid-cols-[112px_1fr] gap-3 items-start text-[13px]"
                        >
                          <span className="text-[#6B7280] font-normal">
                            {row.label}
                          </span>
                          <span
                            className={`leading-[1.45] ${
                              row.label === 'Availability' && !product.inStock
                                ? 'text-[#DC1E2D] font-semibold'
                                : 'text-[#0D0E12] font-normal'
                            }`}
                          >
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Accordion 2: Product Description */}
            <button
              type="button"
              onClick={() => setDescriptionOpen((prev) => !prev)}
              aria-expanded={descriptionOpen}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left border-t border-black/[0.06] hover:bg-black/[0.015] transition-colors"
            >
              <span className="text-[15.5px] font-bold tracking-[-0.01em] text-[#0D0E12]">
                Product Description
              </span>
              {descriptionOpen ? (
                <ChevronUp className="w-[18px] h-[18px] text-[#374151]" strokeWidth={2} />
              ) : (
                <ChevronDown className="w-[18px] h-[18px] text-[#374151]" strokeWidth={2} />
              )}
            </button>

            <AnimatePresence initial={false}>
              {descriptionOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="px-4 pb-4 text-[13px] text-[#4B5563] leading-[1.6]"
                >
                  {detail.fullDescription}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Similar Products Strip matching reference 3-up card style */}
        <section aria-label="Similar Products" className="mt-4">
          <div className="px-3 mb-2.5 flex items-baseline justify-between">
            <h2 className="text-[17.5px] font-bold tracking-[-0.02em] text-[#0D0E12]">
              Similar Products
            </h2>
          </div>

          <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-3 pb-2">
            {similarProducts.map((item) => {
              const isQuickAdded = justAddedSimilarId === item.id;
              const simImgFailed = Boolean(failedImages[`sim-${item.id}`]);
              const badgeText = item.discountBadge ?? item.badge;
              const badgeColor =
                item.discountBadge || item.badge === 'Sale'
                  ? 'text-[#DC1E2D]'
                  : item.badge === 'Out of Stock'
                  ? 'text-[#6B7280]'
                  : 'text-[#0D0E12]';

              return (
                <article
                  key={item.id}
                  onClick={() => {
                    setActiveSlide(0);
                    setNotified(false);
                    onSelectProduct(item);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-[126px] sm:w-[136px] shrink-0 bg-white rounded-[14px] p-1.5 pb-2.5 border border-black/[0.06] shadow-[0_1px_6px_rgba(13,14,18,0.05)] hover:shadow-[0_6px_16px_rgba(13,14,18,0.08)] flex flex-col justify-between cursor-pointer group transition-shadow"
                >
                  <div>
                    <div
                      className={`relative w-full aspect-square rounded-[10px] overflow-hidden ${
                        item.imageFit === 'contain' ? 'bg-white' : 'bg-[#F6F6F7]'
                      }`}
                    >
                      {!simImgFailed ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [`sim-${item.id}`]: true,
                            }))
                          }
                          className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                            item.imageFit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                          }`}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#9CA3AF]">
                          <Package className="w-5 h-5" />
                        </div>
                      )}

                      <span
                        className={`absolute top-1 left-1 px-2 py-[2px] rounded-full bg-white/95 shadow-[0_1px_4px_rgba(13,14,18,0.12)] text-[9.5px] font-bold leading-tight whitespace-nowrap ${badgeColor}`}
                      >
                        {badgeText}
                      </span>

                      <motion.button
                        type="button"
                        whileTap={item.inStock ? { scale: 0.85 } : undefined}
                        onClick={(e) => handleSimilarQuickAdd(e, item)}
                        disabled={!item.inStock}
                        aria-label={
                          item.inStock
                            ? `Add ${item.name} to cart`
                            : `${item.name} is out of stock`
                        }
                        className={`absolute bottom-1.5 right-1.5 w-7 h-7 rounded-full flex items-center justify-center shadow-[0_2px_8px_rgba(13,14,18,0.16)] border transition-colors ${
                          !item.inStock
                            ? 'bg-white/85 border-black/[0.06] text-[#9CA3AF] cursor-not-allowed'
                            : isQuickAdded
                            ? 'bg-[#DC1E2D] border-[#DC1E2D] text-white'
                            : 'bg-white border-black/[0.06] text-[#0D0E12] hover:bg-[#DC1E2D] hover:text-white hover:border-[#DC1E2D]'
                        }`}
                      >
                        {isQuickAdded ? (
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={2.2} />
                        )}
                      </motion.button>
                    </div>

                    <h3 className="mt-2 px-0.5 text-[11.5px] font-medium text-[#0D0E12] leading-[1.3] line-clamp-2 min-h-[30px] text-left">
                      {item.name}
                    </h3>
                  </div>

                  <div className="mt-1.5 px-0.5 flex items-baseline gap-1 flex-wrap">
                    <span className="text-[12.5px] font-bold tracking-[-0.02em] text-[#0D0E12] tabular-nums whitespace-nowrap">
                      {item.price}
                    </span>
                    {item.originalPrice && (
                      <span className="text-[10px] font-normal text-[#9CA3AF] line-through tabular-nums whitespace-nowrap">
                        {item.originalPrice}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Sticky Price + ADD TO CART Action Bar docked above Option 2 BottomNav & resting cleanly above Footer */}
        <div className="sticky bottom-[84px] z-30 mx-3 mt-3 mb-4 rounded-[20px] bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-[0_8px_24px_rgba(13,14,18,0.1)] px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[17px] font-bold tracking-[-0.02em] text-[#0D0E12] tabular-nums leading-tight truncate">
              {product.price}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              {product.originalPrice && (
                <span className="text-[11.5px] text-[#6B7280] line-through tabular-nums">
                  {product.originalPrice}
                </span>
              )}
              <span
                className={`text-[11.5px] font-semibold ${
                  product.inStock ? 'text-[#6B7280]' : 'text-[#DC1E2D]'
                }`}
              >
                {product.discountBadge ?? (product.inStock ? 'Inclusive of VAT' : 'Out of Stock')}
              </span>
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handlePrimaryCta}
            className={`h-11 px-6 rounded-full text-[13px] font-bold tracking-[0.02em] uppercase flex items-center justify-center gap-1.5 shrink-0 transition-colors ${
              !product.inStock
                ? notified
                  ? 'bg-[#DC1E2D] text-white'
                  : 'bg-[#0D0E12] hover:bg-black text-white'
                : justAdded
                ? 'bg-[#DC1E2D] text-white'
                : 'bg-[#0D0E12] hover:bg-black text-white'
            }`}
          >
            {!product.inStock ? (
              notified ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2.4} />
                  <span>Notified</span>
                </>
              ) : (
                <>
                  <Bell className="w-3.5 h-3.5" strokeWidth={2.2} />
                  <span>Notify Me</span>
                </>
              )
            ) : justAdded ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2.5} />
                <span>Added</span>
              </>
            ) : (
              <span>Add to Cart</span>
            )}
          </motion.button>
        </div>

        {/* Existing Master Productions Footer Section (Store Benefits + Need any help?) */}
        <div className="pt-4 pb-2 border-t border-black/[0.06] bg-white">
          <TrustAndHelpSection variant="option2" onContactAction={onContactAction} />
        </div>
      </main>
    </div>
  );
}
