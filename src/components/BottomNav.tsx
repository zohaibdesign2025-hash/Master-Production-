import { LayoutGrid, Heart, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { motion } from 'motion/react';
import type { DesignOption } from './MobileHeader';

export type NavTab = 'catalog' | 'favorites' | 'center' | 'cart' | 'profile';

interface BottomNavProps {
  variant: DesignOption;
  activeTab: NavTab;
  favoritesCount: number;
  cartCount: number;
  onSelectTab: (tab: NavTab) => void;
}

export function BottomNav({
  variant,
  activeTab,
  favoritesCount,
  cartCount,
  onSelectTab,
}: BottomNavProps) {
  if (variant === 'option4') {
    return (
      <nav
        aria-label="Bottom navigation"
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[460px] z-40 bg-white border-t border-black/[0.06] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 items-center h-[64px] px-1">
          <button
            type="button"
            onClick={() => onSelectTab('catalog')}
            className={`flex flex-col items-center justify-center gap-1 min-h-[48px] transition-colors ${
              activeTab === 'catalog'
                ? 'text-[#0D0E12]'
                : 'text-[#8E8E93] hover:text-[#0D0E12]'
            }`}
          >
            <LayoutGrid
              className="w-[21px] h-[21px]"
              strokeWidth={activeTab === 'catalog' ? 2 : 1.6}
              fill={activeTab === 'catalog' ? 'currentColor' : 'none'}
            />
            <span
              className={`text-[11px] tracking-[-0.01em] whitespace-nowrap ${
                activeTab === 'catalog' ? 'font-semibold' : 'font-normal'
              }`}
            >
              Catalog
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('favorites')}
            className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] transition-colors ${
              activeTab === 'favorites'
                ? 'text-[#0D0E12]'
                : 'text-[#8E8E93] hover:text-[#0D0E12]'
            }`}
          >
            <div className="relative">
              <Heart
                className="w-[21px] h-[21px]"
                strokeWidth={activeTab === 'favorites' ? 2 : 1.6}
                fill={activeTab === 'favorites' ? 'currentColor' : 'none'}
              />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#DC1E2D] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {favoritesCount}
                </span>
              )}
            </div>
            <span
              className={`text-[11px] tracking-[-0.01em] whitespace-nowrap ${
                activeTab === 'favorites' ? 'font-semibold' : 'font-normal'
              }`}
            >
              Favorites
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('center')}
            aria-label="Center Action"
            className="flex flex-col items-center justify-center min-h-[48px] active:scale-95 transition-transform"
          >
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M5 6.5L11.5 14L5 21.5" stroke="#DC1E2D" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M23 6.5L16.5 14L23 21.5" stroke="#0D0E12" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 5L14 10.5L18.5 5" stroke="#0D0E12" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 23L14 17.5L18.5 23" stroke="#DC1E2D" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('cart')}
            className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] transition-colors ${
              activeTab === 'cart'
                ? 'text-[#0D0E12]'
                : 'text-[#8E8E93] hover:text-[#0D0E12]'
            }`}
          >
            <div className="relative">
              <ShoppingCart
                className="w-[21px] h-[21px]"
                strokeWidth={activeTab === 'cart' ? 2 : 1.6}
                fill={activeTab === 'cart' ? 'currentColor' : 'none'}
              />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#DC1E2D] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </div>
            <span
              className={`text-[11px] tracking-[-0.01em] whitespace-nowrap ${
                activeTab === 'cart' ? 'font-semibold' : 'font-normal'
              }`}
            >
              Cart
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            className={`flex flex-col items-center justify-center gap-1 min-h-[48px] transition-colors ${
              activeTab === 'profile'
                ? 'text-[#0D0E12]'
                : 'text-[#8E8E93] hover:text-[#0D0E12]'
            }`}
          >
            <User
              className="w-[21px] h-[21px]"
              strokeWidth={activeTab === 'profile' ? 2 : 1.6}
              fill={activeTab === 'profile' ? 'currentColor' : 'none'}
            />
            <span
              className={`text-[11px] tracking-[-0.01em] whitespace-nowrap ${
                activeTab === 'profile' ? 'font-semibold' : 'font-normal'
              }`}
            >
              Profile
            </span>
          </button>
        </div>
      </nav>
    );
  }

  if (variant === 'option3') {
    return (
      <div className="fixed bottom-3.5 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[428px] z-40 pointer-events-none pb-[env(safe-area-inset-bottom)]">
        <motion.nav
          aria-label="Bottom navigation"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30, delay: 0.08 }}
          className="pointer-events-auto h-[64px] rounded-[26px] bg-white text-[#0D0E12] shadow-[0_10px_30px_rgba(13,14,18,0.1)] px-2.5 grid grid-cols-5 items-center border border-black/[0.05]"
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelectTab('catalog')}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[46px] transition-colors ${
              activeTab === 'catalog'
                ? 'text-[#DC1E2D]'
                : 'text-[#4B5563] hover:text-[#0D0E12]'
            }`}
          >
            <span className="relative w-8 h-8 rounded-full flex items-center justify-center">
              {activeTab === 'catalog' && (
                <motion.span
                  layoutId="opt3-nav-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#DC1E2D]/10"
                />
              )}
              <LayoutGrid className="relative z-10 w-[18px] h-[18px]" strokeWidth={1.85} />
            </span>
            <span className="text-[10px] font-semibold tracking-[-0.01em] whitespace-nowrap">
              Catalog
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelectTab('favorites')}
            className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[46px] transition-colors ${
              activeTab === 'favorites'
                ? 'text-[#DC1E2D]'
                : 'text-[#4B5563] hover:text-[#0D0E12]'
            }`}
          >
            <span className="relative w-8 h-8 rounded-full flex items-center justify-center">
              {activeTab === 'favorites' && (
                <motion.span
                  layoutId="opt3-nav-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#DC1E2D]/10"
                />
              )}
              <Heart
                className="relative z-10 w-[18px] h-[18px]"
                strokeWidth={1.85}
                fill={activeTab === 'favorites' ? 'currentColor' : 'none'}
              />
              {favoritesCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 z-20 min-w-[15px] h-[15px] px-1 rounded-full bg-[#DC1E2D] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {favoritesCount}
                </span>
              )}
            </span>
            <span className="text-[10px] font-semibold tracking-[-0.01em] whitespace-nowrap">
              Favorites
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={() => onSelectTab('center')}
            aria-label="Center Action"
            className="flex flex-col items-center justify-center min-h-[46px]"
          >
            <span className="w-10 h-10 rounded-full bg-[#F3F4F6] border border-black/[0.05] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path d="M5 6.5L11.5 14L5 21.5" stroke="#DC1E2D" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M23 6.5L16.5 14L23 21.5" stroke="#0D0E12" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9.5 5L14 10.5L18.5 5" stroke="#0D0E12" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9.5 23L14 17.5L18.5 23" stroke="#DC1E2D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelectTab('cart')}
            className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[46px] transition-colors ${
              activeTab === 'cart'
                ? 'text-[#DC1E2D]'
                : 'text-[#4B5563] hover:text-[#0D0E12]'
            }`}
          >
            <span className="relative w-8 h-8 rounded-full flex items-center justify-center">
              {activeTab === 'cart' && (
                <motion.span
                  layoutId="opt3-nav-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#DC1E2D]/10"
                />
              )}
              <ShoppingCart className="relative z-10 w-[18px] h-[18px]" strokeWidth={1.85} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 z-20 min-w-[15px] h-[15px] px-1 rounded-full bg-[#DC1E2D] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </span>
            <span className="text-[10px] font-semibold tracking-[-0.01em] whitespace-nowrap">
              Cart
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelectTab('profile')}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[46px] transition-colors ${
              activeTab === 'profile'
                ? 'text-[#DC1E2D]'
                : 'text-[#4B5563] hover:text-[#0D0E12]'
            }`}
          >
            <span className="relative w-8 h-8 rounded-full flex items-center justify-center">
              {activeTab === 'profile' && (
                <motion.span
                  layoutId="opt3-nav-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#DC1E2D]/10"
                />
              )}
              <User className="relative z-10 w-[18px] h-[18px]" strokeWidth={1.85} />
            </span>
            <span className="text-[10px] font-semibold tracking-[-0.01em] whitespace-nowrap">
              Profile
            </span>
          </motion.button>
        </motion.nav>
      </div>
    );
  }

  return (
    <div className="fixed bottom-3.5 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[428px] z-40 pointer-events-none pb-[env(safe-area-inset-bottom)]">
      <nav
        aria-label="Bottom navigation"
        className="pointer-events-auto h-[66px] rounded-full bg-white text-[#0D0E12] shadow-[0_10px_30px_rgba(13,14,18,0.14)] px-2.5 grid grid-cols-5 items-center border border-black/[0.06]"
      >
        <button
          type="button"
          onClick={() => onSelectTab('catalog')}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors ${
            activeTab === 'catalog'
              ? 'text-[#DC1E2D]'
              : 'text-[#4B5563] hover:text-[#0D0E12]'
          }`}
        >
          <span
            className={`w-12 h-7 rounded-full flex items-center justify-center transition-colors ${
              activeTab === 'catalog' ? 'bg-[#DC1E2D]/12' : ''
            }`}
          >
            <LayoutGrid
              className="w-[19px] h-[19px]"
              strokeWidth={1.85}
              fill={activeTab === 'catalog' ? 'currentColor' : 'none'}
            />
          </span>
          <span
            className={`text-[10.5px] tracking-[-0.01em] whitespace-nowrap ${
              activeTab === 'catalog' ? 'font-bold text-[#0D0E12]' : 'font-medium'
            }`}
          >
            Catalog
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('favorites')}
          className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors ${
            activeTab === 'favorites'
              ? 'text-[#DC1E2D]'
              : 'text-[#4B5563] hover:text-[#0D0E12]'
          }`}
        >
          <span
            className={`relative w-12 h-7 rounded-full flex items-center justify-center transition-colors ${
              activeTab === 'favorites' ? 'bg-[#DC1E2D]/12' : ''
            }`}
          >
            <Heart
              className="w-[19px] h-[19px]"
              strokeWidth={1.85}
              fill={activeTab === 'favorites' ? 'currentColor' : 'none'}
            />
            {favoritesCount > 0 && (
              <span className="absolute -top-0.5 right-1.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#DC1E2D] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {favoritesCount}
              </span>
            )}
          </span>
          <span
            className={`text-[10.5px] tracking-[-0.01em] whitespace-nowrap ${
              activeTab === 'favorites' ? 'font-bold text-[#0D0E12]' : 'font-medium'
            }`}
          >
            Favorites
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('center')}
          aria-label="Center Action"
          className="flex flex-col items-center justify-center gap-0.5 min-h-[48px] active:scale-90 transition-transform"
        >
          <span className="w-10 h-7 rounded-full bg-[#F3F4F6] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M5 6.5L11.5 14L5 21.5" stroke="#DC1E2D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M23 6.5L16.5 14L23 21.5" stroke="#0D0E12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 5L14 10.5L18.5 5" stroke="#0D0E12" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 23L14 17.5L18.5 23" stroke="#DC1E2D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[10.5px] font-medium text-[#4B5563] tracking-[-0.01em] whitespace-nowrap">
            Deals
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('cart')}
          className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors ${
            activeTab === 'cart'
              ? 'text-[#DC1E2D]'
              : 'text-[#4B5563] hover:text-[#0D0E12]'
          }`}
        >
          <span
            className={`relative w-12 h-7 rounded-full flex items-center justify-center transition-colors ${
              activeTab === 'cart' ? 'bg-[#DC1E2D]/12' : ''
            }`}
          >
            <ShoppingBag
              className="w-[19px] h-[19px]"
              strokeWidth={1.85}
              fill={activeTab === 'cart' ? 'currentColor' : 'none'}
            />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#DC1E2D] text-white text-[9.5px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                {cartCount}
              </span>
            )}
          </span>
          <span
            className={`text-[10.5px] tracking-[-0.01em] whitespace-nowrap ${
              activeTab === 'cart' ? 'font-bold text-[#0D0E12]' : 'font-medium'
            }`}
          >
            Cart
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors ${
            activeTab === 'profile'
              ? 'text-[#DC1E2D]'
              : 'text-[#4B5563] hover:text-[#0D0E12]'
          }`}
        >
          <span
            className={`w-12 h-7 rounded-full flex items-center justify-center transition-colors ${
              activeTab === 'profile' ? 'bg-[#DC1E2D]/12' : ''
            }`}
          >
            <User
              className="w-[19px] h-[19px]"
              strokeWidth={1.85}
              fill={activeTab === 'profile' ? 'currentColor' : 'none'}
            />
          </span>
          <span
            className={`text-[10.5px] tracking-[-0.01em] whitespace-nowrap ${
              activeTab === 'profile' ? 'font-bold text-[#0D0E12]' : 'font-medium'
            }`}
          >
            Profile
          </span>
        </button>
      </nav>
    </div>
  );
}
