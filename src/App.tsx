/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HomePage, type CartAddItem } from './components/HomePage';
import { MenuLocationPage } from './components/MenuLocationPage';
import { Navbar, type ActivePage, type NavKey } from './components/Navbar';
import { ReservationModal } from './components/ReservationModal';
import { buildWhatsAppOrderUrl } from './data/catalog';

const BURST_PARTICLES = [
  { x: -54, y: -38, color: '#E11D1D', delay: 0.02 },
  { x: 56, y: -42, color: '#FFC700', delay: 0.05 },
  { x: -64, y: 12, color: '#FFC700', delay: 0.08 },
  { x: 64, y: 18, color: '#25D366', delay: 0.04 },
  { x: -24, y: -56, color: '#25D366', delay: 0.07 },
  { x: 28, y: -58, color: '#E11D1D', delay: 0.03 },
];

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [activeNav, setActiveNav] = useState<NavKey>('home');
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [addedToast, setAddedToast] = useState<string | null>(null);
  const [showWelcomeBurst, setShowWelcomeBurst] = useState(false);

  const handleNavigate = (
    page: ActivePage,
    sectionId?: string,
    navKey?: NavKey
  ) => {
    setActivePage(page);
    if (navKey) {
      setActiveNav(navKey);
    } else if (sectionId === 'location-section') {
      setActiveNav('location');
    } else if (sectionId === 'contact-section') {
      setActiveNav('contact');
    } else if (page === 'menu-location') {
      setActiveNav('menu');
    } else {
      setActiveNav('home');
    }

    if (sectionId) {
      setPendingSectionId(sectionId);
    } else {
      setPendingSectionId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const seoByNav: Record<NavKey, { title: string; description: string }> = {
      home: {
        title:
          'HTML Chops — Akure Flagship Restaurant, Nigerian Meals & Christmas Hampers 2026',
        description:
          'Dine at Fonts Hall Complex, Akure or order HTML Chops Christmas Hampers 2026 (Options A–E) and authentic Nigerian dishes across all 36 states via WhatsApp.',
      },
      menu: {
        title:
          'Menu & Christmas Hampers 2026 — HTML Chops Akure & Nationwide Delivery',
        description:
          'Browse HTML Chops Akure dining menu (Pounded Yam, Wood-Fired Jollof, Catfish Pepper Soup) and Christmas Hamper packages A–E from ₦100,000 to ₦300,000.',
      },
      location: {
        title:
          'Akure Location, Hours & Directions — HTML Chops at Fonts Hall Complex',
        description:
          'Visit HTML Chops at Fonts Hall Complex, Opposite Agape Ministries, Akure-Ilesha Road, Akure, Ondo State. Open Monday–Sunday for dine-in and dispatch.',
      },
      contact: {
        title:
          'Contact & Bulk Catering — HTML Chops Akure, Abuja, Lagos & Export',
        description:
          'Message HTML Chops on WhatsApp (0906 701 9742) for custom Christmas hampers, corporate gifting, table reservations, and diaspora foodstuff export.',
      },
    };

    const meta = seoByNav[activeNav] || seoByNav.home;
    document.title = meta.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', meta.description);
    updateMeta('meta[property="og:title"]', meta.title);
    updateMeta('meta[property="og:description"]', meta.description);
    updateMeta('meta[name="twitter:title"]', meta.title);
    updateMeta('meta[name="twitter:description"]', meta.description);
  }, [activeNav]);

  useEffect(() => {
    const burstTimer = window.setTimeout(() => {
      setShowWelcomeBurst(true);
    }, 7000);
    return () => window.clearTimeout(burstTimer);
  }, []);

  useEffect(() => {
    if (!pendingSectionId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingSectionId(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [activePage, pendingSectionId]);

  useEffect(() => {
    if (!addedToast) return;
    const timer = window.setTimeout(() => setAddedToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [addedToast]);

  const handleAddToCart = (item: CartAddItem) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setAddedToast(item.name);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.id] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const floatingWhatsAppUrl = buildWhatsAppOrderUrl(
    'Hello HTML Chops! I would like to place an order.'
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#18181B]">
      <Navbar
        activePage={activePage}
        activeNav={activeNav}
        onNavigate={handleNavigate}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <div className="flex-1">
        {activePage === 'home' ? (
          <HomePage
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
            onOpenReservation={() => setReservationOpen(true)}
            onOpenCart={() => setCartOpen(true)}
            cartQuantities={cartQuantities}
          />
        ) : (
          <MenuLocationPage
            onAddToCart={handleAddToCart}
            onOpenReservation={() => setReservationOpen(true)}
            cartQuantities={cartQuantities}
          />
        )}
      </div>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />

      {/* 7-Second Animated Welcome Burst Prompt */}
      <AnimatePresence>
        {showWelcomeBurst && (
          <motion.div
            initial={{ opacity: 0, scale: 0.45, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 18,
              mass: 0.7,
            }}
            role="dialog"
            aria-label="Welcome greeting"
            className="fixed bottom-22 sm:bottom-6 left-4 sm:left-6 z-40 w-[calc(100%-2rem)] max-w-xs sm:max-w-sm"
          >
            {/* Burst Spark Particles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              {BURST_PARTICLES.map((particle, idx) => (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{
                    x: particle.x * 2.1,
                    y: particle.y * 1.9,
                    scale: [0, 1.35, 0],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    duration: 0.85,
                    delay: particle.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ backgroundColor: particle.color }}
                  className="absolute w-2.5 h-2.5 rounded-full"
                />
              ))}
            </div>

            <div className="relative bg-white border-2 border-[#FFC700] rounded-2xl p-4 sm:p-5 shadow-[0_20px_50px_-12px_rgba(24,24,27,0.22)] space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#FFF5E6] text-[#E11D1D] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-[#E11D1D]">
                    Welcome to HTML Chops
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowWelcomeBurst(false)}
                  aria-label="Dismiss welcome prompt"
                  className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#71717A] hover:bg-[#FAF4E8] hover:text-[#18181B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="font-display text-base sm:text-lg font-bold text-[#18181B] leading-snug">
                What do you want to get today?
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowWelcomeBurst(false);
                    handleNavigate('menu-location', 'dining-menu-section', 'menu');
                  }}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors cursor-pointer"
                >
                  Hot Meals
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowWelcomeBurst(false);
                    handleNavigate('menu-location', 'packages-section', 'menu');
                  }}
                  className="px-3.5 py-2 text-xs font-semibold text-[#18181B] bg-[#FFC700] hover:bg-[#F5B800] rounded-full transition-colors cursor-pointer"
                >
                  Foodstuff Bundles
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Square/Circular WhatsApp Icon Button (Icon-only, not horizontal) */}
      <motion.a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        whileHover={{ scale: 1.08, y: -3 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.55)] flex items-center justify-center"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="w-7 h-7"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.736-12.8 12.796 0 2.256.592 4.46 1.716 6.404L3.2 28.8l6.544-1.716a12.76 12.76 0 0 0 6.26 1.632h.004c7.056 0 12.796-5.736 12.796-12.796 0-3.416-1.332-6.628-3.748-9.044A12.715 12.715 0 0 0 16.004 3.2Zm7.46 18.216c-.316.888-1.844 1.696-2.556 1.8-.652.096-1.476.136-2.38-.152-.548-.176-1.252-.408-2.152-.8-3.788-1.636-6.26-5.448-6.448-5.7-.188-.252-1.54-2.048-1.54-3.904 0-1.856.972-2.768 1.316-3.144.344-.376.752-.472 1-.472.252 0 .504.004.724.012.232.012.544-.088.852.652.316.756 1.072 2.612 1.164 2.8.096.188.16.408.032.66-.128.252-.192.408-.376.628-.188.22-.396.492-.564.66-.188.188-.384.392-.164.768.22.376.976 1.612 2.096 2.612 1.44 1.284 2.652 1.684 3.028 1.872.376.188.596.156.816-.096.22-.252.94-1.096 1.192-1.472.252-.376.504-.316.848-.188.344.128 2.192 1.036 2.568 1.224.376.188.628.28.72.436.096.156.096.908-.22 1.796Z" />
        </svg>
      </motion.a>

      {addedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-22 right-4 sm:right-6 z-40 flex items-center gap-3 bg-[#18181B] text-white px-4 py-3 rounded-2xl shadow-xl max-w-sm"
        >
          <span className="w-6 h-6 rounded-full bg-[#E11D1D] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-white" />
          </span>
          <span className="text-xs sm:text-sm font-medium truncate">
            Added {addedToast}
          </span>
          <button
            type="button"
            onClick={() => {
              setAddedToast(null);
              setCartOpen(true);
            }}
            className="text-xs font-semibold text-[#FFC700] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
      </div>
    </MotionConfig>
  );
}
