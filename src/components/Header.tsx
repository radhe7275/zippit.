import { useEffect, useState } from 'react';
import { ChevronDown, Search, ShoppingCart, User, X } from 'lucide-react';
import { SEARCH_SUGGESTIONS, type DeliveryLocation } from '../data/catalog';
import { formatINR } from '../utils/cartRules';

interface HeaderProps {
  location: DeliveryLocation;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onLogoClick: () => void;
  onOpenLocation: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
  cartCount: number;
  cartTotal: number;
  userName: string | null;
}

export function Header({
  location,
  searchQuery,
  onSearchChange,
  onLogoClick,
  onOpenLocation,
  onOpenAccount,
  onOpenCart,
  cartCount,
  cartTotal,
  userName,
}: HeaderProps) {
  const [hintIndex, setHintIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHintIndex((prev) => (prev + 1) % SEARCH_SUGGESTIONS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-4 lg:px-6">
          <div className="h-14 md:h-[78px] flex items-center justify-between gap-2 sm:gap-3 lg:gap-6">
            {/* Left: Distinct Zippit Brand Wordmark + Location Selector */}
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-6 min-w-0 flex-1 md:flex-initial">
              <button
                type="button"
                onClick={onLogoClick}
                aria-label="Zippit Home"
                className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D8A4E] rounded-lg px-0.5 py-0.5 cursor-pointer shrink-0"
              >
                <span className="font-display text-[23px] sm:text-[26px] lg:text-[31px] font-extrabold tracking-[-0.04em] leading-none">
                  <span className="text-[#FF6B2C]">zipp</span>
                  <span className="text-[#0D8A4E]">it</span>
                </span>
              </button>

              <div className="hidden lg:block h-10 w-px bg-[#EEEEEE]" aria-hidden="true" />

              <button
                type="button"
                onClick={onOpenLocation}
                aria-label={`Change delivery location, currently ${location.area}, ${location.city}`}
                className="text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D8A4E] rounded-lg px-1 py-0.5 cursor-pointer min-w-0 max-w-[168px] sm:max-w-[230px]"
              >
                <div className="font-display text-[12px] sm:text-[13.5px] lg:text-[15px] font-extrabold text-[#1C1C1C] leading-tight whitespace-nowrap">
                  Delivery in {location.etaMinutes} minutes
                </div>
                <div className="flex items-center gap-0.5 sm:gap-1 text-[11px] sm:text-[12.5px] lg:text-[13px] text-[#555555] group-hover:text-[#1C1C1C] transition-colors mt-0.5">
                  <span className="truncate">
                    {location.area}, {location.city}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[#1C1C1C]" />
                </div>
              </button>
            </div>

            {/* Center: Desktop Live Search Bar */}
            <div className="hidden md:flex flex-1 max-w-[560px]">
              <label htmlFor="desktop-search-input" className="sr-only">
                Search groceries and daily essentials
              </label>
              <div className="relative w-full">
                <Search
                  className="w-[18px] h-[18px] text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="desktop-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={`Search "${SEARCH_SUGGESTIONS[hintIndex]}"`}
                  className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#F8F8F8] border border-[#E8E8E8] text-[14px] text-[#1C1C1C] placeholder:text-[#767676] focus:bg-white focus:border-[#0D8A4E] focus:outline-none focus:ring-2 focus:ring-[#0D8A4E]/15 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#666666] hover:text-[#1C1C1C] hover:bg-[#EFEFEF] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Right: Login / Account + Emerald My Cart CTA */}
            <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-5 shrink-0">
              <button
                type="button"
                onClick={onOpenAccount}
                aria-label={userName ? `Account for ${userName}` : 'Login'}
                className="flex items-center justify-center gap-1.5 h-10 sm:h-auto px-2 sm:px-2.5 py-2 text-[14px] lg:text-[15px] font-medium text-[#333333] hover:text-[#0D8A4E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#0D8A4E]"
              >
                <User className="w-5 h-5 sm:w-4 sm:h-4 md:hidden" aria-hidden="true" />
                <span className="hidden sm:inline">{userName ? userName : 'Login'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={
                  cartCount > 0
                    ? `Open cart with ${cartCount} items totaling ${formatINR(cartTotal)}`
                    : 'Open empty cart'
                }
                className={`h-10 md:h-[50px] px-2.5 sm:px-3.5 lg:px-4 rounded-xl flex items-center gap-2 font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D8A4E] ${
                  cartCount > 0
                    ? 'bg-[#0D8A4E] hover:bg-[#0A7240] text-white shadow-sm'
                    : 'bg-[#F3F4F6] hover:bg-[#E8ECEF] text-[#333333]'
                }`}
              >
                <ShoppingCart className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] shrink-0" aria-hidden="true" />
                {cartCount > 0 ? (
                  <>
                    <span className="sm:hidden text-[12.5px] font-bold tabular-nums">
                      {cartCount}
                    </span>
                    <div className="hidden sm:block text-left leading-tight tabular-nums">
                      <div className="text-[12px] font-bold">
                        {cartCount} {cartCount === 1 ? 'item' : 'items'}
                      </div>
                      <div className="text-[13px] font-extrabold">{formatINR(cartTotal)}</div>
                    </div>
                  </>
                ) : (
                  <span className="hidden sm:inline text-[14px] font-bold">My Cart</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Search Row (scrolls naturally to keep sticky surface height under 15%) */}
      <div className="md:hidden bg-white border-b border-[#EFEFEF] px-3 py-2.5">
        <label htmlFor="mobile-search-input" className="sr-only">
          Search groceries and daily essentials
        </label>
        <div className="relative w-full">
          <Search
            className="w-4 h-4 text-[#666666] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="mobile-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search "${SEARCH_SUGGESTIONS[hintIndex]}"`}
            className="w-full h-10 pl-9 pr-9 rounded-xl bg-[#F8F8F8] border border-[#E8E8E8] text-[14px] text-[#1C1C1C] placeholder:text-[#767676] focus:bg-white focus:border-[#0D8A4E] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear mobile search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#666666]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
