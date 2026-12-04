import { useEffect, useState } from 'react';
import {
  Bell,
  ChevronDown,
  Cpu,
  Headphones,
  LayoutGrid,
  MapPin,
  Menu,
  Monitor,
  Package,
  PcCase,
  Search,
  ShoppingCart,
  Speaker,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export type DesignOption = 'option2' | 'option3' | 'option4';
export type HeaderFilterTab =
  | 'all'
  | 'ready-pc-offers'
  | 'computer-parts'
  | 'accessories'
  | 'monitor'
  | 'smart-appliances'
  | 'vending-machine';

const SEARCH_HINTS = [
  '"Ready PC"',
  '"Computer Parts"',
  '"Monitor"',
  '"Accessories"',
];

export const OPT2_HEADER_CATEGORIES: {
  id: HeaderFilterTab;
  label: string;
  icon: typeof LayoutGrid;
}[] = [
  { id: 'all', label: 'All', icon: LayoutGrid },
  { id: 'ready-pc-offers', label: 'Ready PC & Offers', icon: PcCase },
  { id: 'computer-parts', label: 'Computer Parts', icon: Cpu },
  { id: 'accessories', label: 'Accessories', icon: Headphones },
  { id: 'monitor', label: 'Monitor', icon: Monitor },
  { id: 'smart-appliances', label: 'Smart Appliances', icon: Speaker },
  { id: 'vending-machine', label: 'Vending Machine', icon: Package },
];

interface MobileHeaderProps {
  variant: DesignOption;
  cartCount: number;
  searchOpen: boolean;
  searchQuery: string;
  activeFilter?: HeaderFilterTab;
  onSelectFilter?: (filter: HeaderFilterTab) => void;
  onToggleMenu: () => void;
  onToggleSearch: () => void;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  onOpenLocation?: () => void;
  onOpenNotifications?: () => void;
}

export function MobileHeader({
  variant,
  cartCount,
  searchOpen,
  searchQuery,
  activeFilter = 'all',
  onSelectFilter,
  onToggleMenu,
  onToggleSearch,
  onSearchChange,
  onOpenCart,
  onOpenLocation,
  onOpenNotifications,
}: MobileHeaderProps) {
  const [hintIndex, setHintIndex] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const isOpt2 = variant === 'option2';
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  useEffect(() => {
    if (!isOpt2 || searchQuery.length > 0) return;
    const timer = window.setInterval(() => {
      setHintIndex((prev) => (prev + 1) % SEARCH_HINTS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isOpt2, searchQuery]);

  if (isOpt2) {
    return (
      <header className="sticky top-0 z-30 bg-[#DC1E2D]">
        {/* Row 1: Location selector bar */}
        <div className="px-3.5 pt-3 pb-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenLocation ?? onToggleMenu}
            className="min-w-0 flex-1 flex items-center gap-1.5 text-left text-white py-0.5 focus:outline-none"
          >
            <MapPin className="w-4 h-4 shrink-0 text-white" strokeWidth={2.1} />
            <span className="text-[13.5px] font-semibold tracking-[-0.01em] truncate">
              Saudi Arabia, Kuwait, Oman
            </span>
            <ChevronDown className="w-4 h-4 shrink-0 text-white/90" strokeWidth={2.1} />
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onOpenNotifications ?? onToggleMenu}
            aria-label="Notifications"
            className="relative w-7 h-7 rounded-full flex items-center justify-center text-white/95 hover:bg-white/15 shrink-0 transition-colors"
          >
            <Bell className="w-[18px] h-[18px]" strokeWidth={2} />
          </motion.button>
        </div>

        {/* Row 2: White rounded search box */}
        <div className="px-3.5 pb-2.5">
          <div className="relative flex items-center">
            <Search
              className="w-[19px] h-[19px] text-[#4B5563] absolute left-3.5 pointer-events-none z-10"
              strokeWidth={1.9}
            />

            {searchQuery.length === 0 && !isSearchFocused && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-10 right-9 flex items-center gap-1.5 overflow-hidden select-none"
              >
                <span className="text-[14.5px] font-normal text-[#6B7280] shrink-0">
                  Search
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={SEARCH_HINTS[hintIndex]}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="text-[14px] font-normal text-[#9CA3AF] truncate"
                  >
                    {SEARCH_HINTS[hintIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            )}

            <input
              type="search"
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isSearchFocused ? 'Search ready PCs, parts, monitors...' : ''}
              aria-label="Search Master Production products"
              className="w-full h-[44px] pl-10 pr-9 rounded-[12px] bg-white text-[14.5px] font-normal text-[#0D0E12] placeholder:text-[#6B7280] shadow-[0_2px_8px_rgba(13,14,18,0.08)] focus:outline-none focus:ring-2 focus:ring-[#0D0E12]/20 transition-all"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2 w-7 h-7 rounded-full flex items-center justify-center text-[#6B7280] hover:text-[#0D0E12] hover:bg-black/5 transition-colors z-10"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Row 3: Master Productions Website Category Tabs */}
        <div className="px-2.5 flex items-end gap-1 overflow-x-auto no-scrollbar">
          {OPT2_HEADER_CATEGORIES.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectFilter?.(tab.id)}
                className={`relative shrink-0 pt-2 pb-2 px-3 rounded-t-[16px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  tab.id === 'all' ? 'min-w-[60px]' : ''
                } ${
                  isActive
                    ? 'text-[#0D0E12]'
                    : 'text-white/95 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="opt2-icon-tab"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-t-[16px] bg-white/45"
                  />
                )}
                <Icon
                  className={`relative z-10 w-[21px] h-[21px] ${
                    isActive ? 'text-[#0D0E12]' : 'text-white'
                  }`}
                  strokeWidth={1.85}
                />
                <span className="relative z-10 text-[11px] font-semibold tracking-[-0.01em] whitespace-nowrap leading-none">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </header>
    );
  }

  return (
    <header
      className={
        isOpt4
          ? 'sticky top-0 z-30 bg-white/95 backdrop-blur-md'
          : isOpt3
          ? 'sticky top-0 z-30 bg-[#F3F4F6]/95 backdrop-blur-md'
          : 'sticky top-0 z-30 h-0 overflow-visible pointer-events-none'
      }
    >
      <div
        className={`px-4 flex items-center justify-between ${
          isOpt4 ? 'pt-3.5 pb-3' : isOpt3 ? 'pt-3.5 pb-2.5' : 'pt-3.5 pb-2'
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-3 min-w-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onToggleMenu}
            aria-label="Open navigation menu"
            className={`rounded-full flex items-center justify-center shrink-0 transition-colors ${
              isOpt4
                ? 'w-10 h-10 bg-[#F5F5F7] text-[#0D0E12] hover:bg-[#E5E7EB]'
                : isOpt3
                ? 'w-11 h-11 bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04]'
                : 'w-10 h-10 text-white bg-black/25 backdrop-blur-xs hover:bg-black/40'
            }`}
          >
            <Menu className="w-[19px] h-[19px]" strokeWidth={1.9} />
          </motion.button>

          {isOpt4 && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="text-left min-w-0 leading-tight"
            >
              <p className="text-[14px] font-semibold text-[#0D0E12] truncate">
                Guest Account
              </p>
              <p className="text-[11.5px] font-normal text-[#8E8E93] truncate mt-0.5">
                Saudi Arabia, Kuwait, Oman
              </p>
            </button>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onToggleSearch}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            className={`rounded-full flex items-center justify-center transition-colors ${
              isOpt3 ? 'w-11 h-11' : 'w-10 h-10'
            } ${
              searchOpen
                ? 'bg-[#DC1E2D] text-white shadow-sm'
                : isOpt4
                ? 'bg-[#F5F5F7] text-[#0D0E12] hover:bg-[#E5E7EB]'
                : isOpt3
                ? 'bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04]'
                : 'backdrop-blur-xs text-white bg-black/25 hover:bg-black/40'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {searchOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <X className="w-[18px] h-[18px]" strokeWidth={2} />
                </motion.span>
              ) : (
                <motion.span
                  key="search"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Search className="w-[18px] h-[18px]" strokeWidth={1.85} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onOpenCart}
            aria-label={`Shopping cart, ${cartCount} items`}
            className={`relative rounded-full flex items-center justify-center transition-colors ${
              isOpt4
                ? 'w-10 h-10 bg-[#F5F5F7] text-[#0D0E12] hover:bg-[#E5E7EB]'
                : isOpt3
                ? 'w-11 h-11 bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04]'
                : 'w-10 h-10 backdrop-blur-xs text-white bg-black/25 hover:bg-black/40'
            }`}
          >
            <ShoppingCart className="w-[18px] h-[18px]" strokeWidth={1.85} />
            <AnimatePresence mode="popLayout">
              {cartCount > 0 ? (
                <motion.span
                  key={`cart-${cartCount}`}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#DC1E2D] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs"
                >
                  {cartCount > 99 ? '99+' : cartCount}
                </motion.span>
              ) : isOpt3 || isOpt4 ? (
                <span
                  key="dot"
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#DC1E2D]"
                />
              ) : null}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="pointer-events-auto mx-4 mt-1 mb-2 p-2 bg-white shadow-xl border border-black/[0.08] rounded-2xl"
          >
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3.5 pointer-events-none"
                strokeWidth={2}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products, categories, brands..."
                autoFocus
                className="w-full h-10 pl-10 pr-9 bg-[#F3F4F6] text-[13.5px] text-[#0D0E12] placeholder:text-[#6B7280] focus:outline-none focus:ring-1 focus:ring-[#DC1E2D] focus:bg-white transition-all rounded-xl"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-1.5 min-w-[30px] min-h-[30px] flex items-center justify-center text-[#6B7280] hover:text-[#0D0E12]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
