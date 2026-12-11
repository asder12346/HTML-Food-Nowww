import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { motion } from 'motion/react';

export type ActivePage = 'home' | 'menu-location';
export type NavKey = 'home' | 'menu' | 'location' | 'contact';

interface NavbarProps {
  activePage: ActivePage;
  activeNav: NavKey;
  onNavigate: (page: ActivePage, sectionId?: string, navKey?: NavKey) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: {
  key: NavKey;
  label: string;
  page: ActivePage;
  sectionId?: string;
}[] = [
  { key: 'home', label: 'Home', page: 'home' },
  {
    key: 'menu',
    label: 'Menu',
    page: 'menu-location',
    sectionId: 'dining-menu-section',
  },
  {
    key: 'location',
    label: 'Location',
    page: 'menu-location',
    sectionId: 'location-section',
  },
  {
    key: 'contact',
    label: 'Contact',
    page: 'home',
    sectionId: 'contact-section',
  },
];

export function Navbar({
  activeNav,
  onNavigate,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    page: ActivePage,
    sectionId?: string,
    navKey?: NavKey
  ) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId, navKey);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/92 backdrop-blur-md border-b border-[#EFEAE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Vivid Red Emblem + Crisp Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', undefined, 'home')}
          className="inline-flex items-center gap-2.5 font-display text-lg sm:text-xl font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D1D]"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-full bg-[#E11D1D] flex items-center justify-center shadow-xs"
          >
            <span className="w-2.5 h-2.5 rounded-full border-2 border-white" />
          </span>
          <span>HTML FOODS</span>
        </button>

        {/* Zone 2: Clean Centered Navigation Links (NO WhatsApp in Navbar) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 bg-[#F7F3EC] border border-[#EAE3D7] p-1 rounded-full"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  handleLinkClick(item.page, item.sectionId, item.key)
                }
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D1D] ${
                  isActive
                    ? 'text-[#18181B] font-semibold'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 bg-white rounded-full shadow-xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Quick Menu Jump + Order Bag Action (Zero WhatsApp in Navbar) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleLinkClick('menu-location', 'dining-menu-section', 'menu')
            }
            aria-label="Browse food menu"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-3.5 text-xs font-medium text-[#52525B] bg-white border border-[#E5DFD3] hover:border-[#D4CCC0] hover:text-[#18181B] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#71717A]" />
            <span>Browse Menu</span>
          </button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 440, damping: 24 }}
            onClick={onOpenCart}
            aria-label={`Open Order Bag (${cartCount} items)`}
            className="relative inline-flex items-center justify-center gap-2 h-10 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D1D]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">Order</span>
            <span className="hidden sm:inline">Order Bag</span>
            <span className="tabular-nums bg-white text-[#E11D1D] text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none">
              {cartCount}
            </span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#18181B] hover:text-[#E11D1D] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Clean Responsive Mobile Navigation Drawer (No WhatsApp in Navbar) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EFEAE0] bg-[#FFFDF9] px-4 py-4">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    handleLinkClick(item.page, item.sectionId, item.key)
                  }
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E11D1D] text-white font-semibold'
                      : 'text-[#52525B] hover:bg-[#F7F3EC] hover:text-[#18181B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
