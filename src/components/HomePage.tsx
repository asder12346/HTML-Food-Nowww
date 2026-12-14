import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DINING_MENU,
  DISH_FILTER_TABS,
  EXPORT_CATEGORIES,
  EXPORT_FILTER_TABS,
  FOOD_IMAGES,
  GUEST_REVIEWS,
  HAMPER_GALLERY,
  IMAGES,
  PANTRY_PRODUCTS,
  WHATSAPP_CATALOG_URL,
  buildWhatsAppOrderUrl,
  formatNaira,
  type DishCategoryKey,
  type ExportCategoryKey,
  type PantryProduct,
} from '../data/catalog';
import { AnimatedProofStrip } from './AnimatedProofStrip';
import { GalleryLightboxModal, ProductInspectModal } from './CatalogModals';
import { CatalogPackageCard } from './CatalogPackageCard';
import { ContactSection } from './ContactSection';
import { HamperSpotlightCarousel } from './HamperSpotlightCarousel';
import type { ActivePage } from './Navbar';
import { ResilientImage } from './ResilientImage';
import { TrustedCitiesCarousel } from './TrustedCitiesCarousel';

export interface CartAddItem {
  id: string;
  name: string;
  priceNaira: number;
  meta: string;
  image: string;
  type: 'dish' | 'package';
}

interface HomePageProps {
  onAddToCart: (item: CartAddItem) => void;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onOpenReservation: () => void;
  onOpenCart: () => void;
  cartQuantities: Record<string, number>;
}

const SPRING_BOUNCE = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 20,
  mass: 0.78,
};

interface HeroSlide {
  src: string;
  alt: string;
  kicker: string;
  title: string;
  badge: string;
  ctaLabel: string;
  productId?: string;
  sectionId?: string;
}

const HERO_SHOWCASE_SLIDES: HeroSlide[] = [
  {
    src: FOOD_IMAGES.heroOnlineFeast,
    alt: 'Akure Jollof rice served with whole grilled fish, skewers, and fresh peppers',
    kicker: 'Akure Flagship Kitchen',
    title: 'Smoky Jollof, Grilled Fish & Skewers',
    badge: 'From ₦5,800',
    ctaLabel: 'View Dining Menu',
    sectionId: 'home-dining-menu',
  },
  {
    src: FOOD_IMAGES.foodSmallChops,
    alt: 'HTML Chops Akure Small Chops platter with puff-puff, samosa, spring rolls, and peppered chicken',
    kicker: 'Akure Small Chops',
    title: 'Puff-Puff, Samosa & Peppered Chicken',
    badge: '₦4,500',
    ctaLabel: 'Order Small Chops',
    sectionId: 'home-dining-menu',
  },
  {
    src: FOOD_IMAGES.foodRiceEfo,
    alt: 'Akure steamed white rice with fresh Ondo efo riro vegetable soup and peppered beef',
    kicker: 'Freshly Cooked in Akure',
    title: 'White Rice, Efo Riro & Peppered Beef',
    badge: '₦6,000',
    ctaLabel: 'Explore Akure Menu',
    sectionId: 'home-dining-menu',
  },
  {
    src: IMAGES.heroFeast,
    alt: 'Festive HTML Chops Christmas hamper wrapped in tulle with a Happy Holidays tag',
    kicker: 'Christmas 2026',
    title: 'Hand-packed hampers, ready to gift',
    badge: 'From ₦100,000',
    ctaLabel: 'Inspect Basket',
    productId: 'pkg-vitali-rice',
  },
];

const MARQUEE_ITEMS = [
  'Christmas Hampers 2026',
  'All 36 States Delivery',
  'Tulle & Crimson Ribbon Wrap',
  'Handwritten To / From Gift Tags',
  'Fonts Hall Complex, Akure',
  'Options A–E Worth ₦100k–₦300k',
  'Freshly Pounded Yam & Wood-Fired Jollof',
];

export function HomePage({
  onAddToCart,
  onNavigate,
  onOpenReservation,
  onOpenCart,
  cartQuantities,
}: HomePageProps) {
  const [selectedExportFilter, setSelectedExportFilter] =
    useState<ExportCategoryKey>('All');
  const [selectedDishFilter, setSelectedDishFilter] =
    useState<DishCategoryKey>('All');
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [heroDirection, setHeroDirection] = useState(1);
  const [heroPaused, setHeroPaused] = useState(false);
  const [inspectedProduct, setInspectedProduct] =
    useState<PantryProduct | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeHeroSlide = HERO_SHOWCASE_SLIDES[heroSlideIndex];

  const goToHeroSlide = (nextIdx: number) => {
    const normalized =
      (nextIdx + HERO_SHOWCASE_SLIDES.length) % HERO_SHOWCASE_SLIDES.length;
    setHeroDirection(nextIdx >= heroSlideIndex ? 1 : -1);
    setHeroSlideIndex(normalized);
  };

  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(() => {
      setHeroDirection(1);
      setHeroSlideIndex((prev) => (prev + 1) % HERO_SHOWCASE_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [heroPaused]);

  const handleInspectById = (productId: string) => {
    const match = PANTRY_PRODUCTS.find((p) => p.id === productId);
    if (match) {
      setInspectedProduct(match);
    }
  };

  const handleHeroSlideAction = (slide: HeroSlide) => {
    if (slide.productId) {
      handleInspectById(slide.productId);
      return;
    }
    if (slide.sectionId) {
      document
        .getElementById(slide.sectionId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredPackages =
    selectedExportFilter === 'All'
      ? PANTRY_PRODUCTS
      : PANTRY_PRODUCTS.filter((p) => p.category === selectedExportFilter);

  const filteredDishes =
    selectedDishFilter === 'All'
      ? DINING_MENU
      : DINING_MENU.filter((d) => d.category === selectedDishFilter);

  return (
    <main className="bg-white text-[#18181B]">
      {/* Warm Ivory Hero Section matching Reference Image */}
      <section className="bg-gradient-to-b from-[#FFF5E6] via-[#FFFBF3] to-white border-b border-[#F2ECE1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="text-sm font-semibold text-[#E11D1D] tracking-tight"
              >
                Akure Flagship Restaurant & Pantry · Trusted Across Nigeria
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-[#18181B] text-balance"
              >
                Hyper Tasty Nigerian Meals & Pantry Staples
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl"
              >
                Dine in Akure or send a Christmas hamper. Our WhatsApp catalog
                baskets are packed with rice, oil, cornflakes, spreads, and
                handwritten tags — then wrapped in tulle for gifting.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_BOUNCE}
                  onClick={onOpenCart}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#18181B] bg-[#FFC700] hover:bg-[#F5B800] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Order Online</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('menu-location', 'dining-menu-section')
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#18181B] bg-white border border-[#E5DFD3] hover:bg-[#FAF6EE] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Full Menu & Location</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#52525B] hover:text-[#E11D1D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#E11D1D]" />
                  <span>Reserve a Table</span>
                </button>
              </motion.div>
            </motion.div>

            {/* Right Column: Auto-Playing Interactive Real Hamper Carousel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              className="lg:col-span-6 flex flex-col items-center gap-3.5"
            >
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={SPRING_BOUNCE}
                className="relative w-full max-w-[540px] aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-[0_24px_60px_-15px_rgba(24,24,27,0.16)] bg-[#FAF4EA]"
              >
                <button
                  type="button"
                  onClick={() => handleHeroSlideAction(activeHeroSlide)}
                  aria-label={`${activeHeroSlide.ctaLabel}: ${activeHeroSlide.title}`}
                  className="w-full h-full block relative cursor-pointer"
                >
                  <AnimatePresence mode="wait" custom={heroDirection}>
                    <motion.div
                      key={activeHeroSlide.src}
                      custom={heroDirection}
                      initial={{ opacity: 0.35, x: heroDirection * 24, scale: 1.02 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0.35, x: heroDirection * -24, scale: 0.98 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full"
                    >
                      <ResilientImage
                        src={activeHeroSlide.src}
                        alt={activeHeroSlide.alt}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/70 via-[#18181B]/10 to-transparent" />
                </button>

                {/* Prev / Next Carousel Buttons */}
                <button
                  type="button"
                  onClick={() => goToHeroSlide(heroSlideIndex - 1)}
                  aria-label="Previous showcase slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/88 hover:bg-white text-[#18181B] shadow-md flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToHeroSlide(heroSlideIndex + 1)}
                  aria-label="Next showcase slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/88 hover:bg-white text-[#18181B] shadow-md flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleHeroSlideAction(activeHeroSlide)}
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-xs px-3 py-1.5 text-[11px] font-bold text-[#18181B] shadow-sm hover:bg-[#FFC700] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E11D1D]" />
                  <span>{activeHeroSlide.ctaLabel}</span>
                </button>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 pointer-events-none">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFC700]">
                      {activeHeroSlide.kicker}
                    </p>
                    <p className="font-display text-lg sm:text-xl font-bold text-white leading-tight">
                      {activeHeroSlide.title}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#18181B] shadow-xs">
                    {activeHeroSlide.badge}
                  </span>
                </div>
              </motion.div>

              {/* Interactive Thumbnail Selector with Progress Bar */}
              <div
                className="w-full max-w-[540px] grid grid-cols-4 gap-2.5"
                role="tablist"
                aria-label="Preview packed hamper photos"
              >
                {HERO_SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = idx === heroSlideIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => goToHeroSlide(idx)}
                      className={`group relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#E11D1D] ring-2 ring-[#E11D1D]/25 scale-[1.02]'
                          : 'border-white/90 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={slide.src}
                        alt={slide.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {isActive && !heroPaused && (
                        <motion.span
                          key={`progress-${heroSlideIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 4.5, ease: 'linear' }}
                          style={{ transformOrigin: 'left center' }}
                          className="absolute inset-x-0 bottom-0 h-1 bg-[#FFC700]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Animated 4-Column Proof Strip */}
          <AnimatedProofStrip />
        </div>
      </section>

      {/* Scrolling Highlight Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="border-b border-[#EFEAE0] bg-[#FAF4E8]/80 overflow-hidden py-3 select-none"
      >
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E11D1D]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3 Vibrant Featured Combo Cards (Saffron Gold / Warm Cream / Chili Red) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Golden Saffron */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, scale: 1.015 }}
            transition={SPRING_BOUNCE}
            className="rounded-2xl bg-[#FFC700] text-[#18181B] p-6 flex items-center justify-between gap-4 overflow-hidden shadow-xs"
          >
            <div className="space-y-2.5 flex-1">
              <p className="text-xs font-bold tracking-wide uppercase opacity-80">
                Flagship · 32 Items
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight">
                Hamper A
              </h3>
              <p className="text-xs sm:text-sm opacity-85 leading-snug">
                Grand Christmas basket with dinner set — ₦300,000
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_BOUNCE}
                onClick={() => {
                  const mega = PANTRY_PRODUCTS[0];
                  onAddToCart({
                    id: mega.id,
                    name: mega.name,
                    priceNaira: mega.priceNaira,
                    meta: `${mega.weight} · ${mega.category}`,
                    image: mega.photo,
                    type: 'package',
                  });
                }}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#18181B] bg-white hover:bg-[#FFFDF9] rounded-full shadow-xs cursor-pointer"
              >
                <span>Order Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0 border-4 border-white/60 shadow-md">
              <ResilientImage
                src={IMAGES.jollofSuya}
                alt="Christmas Hamper Option A gift basket"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 2: Warm Vanilla Cream */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, scale: 1.015 }}
            transition={{ ...SPRING_BOUNCE, delay: 0.06 }}
            className="rounded-2xl bg-[#FAF4E8] border border-[#EFE6D5] text-[#18181B] p-6 flex items-center justify-between gap-4 overflow-hidden shadow-xs"
          >
            <div className="space-y-2.5 flex-1">
              <p className="text-xs font-bold tracking-wide uppercase text-[#E11D1D]">
                Popular · Basmati 5kg
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight">
                Hamper C
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] leading-snug">
                India Gate rice, oats & dinner set — ₦200,000
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_BOUNCE}
                onClick={() => {
                  const hamper = PANTRY_PRODUCTS[2];
                  onAddToCart({
                    id: hamper.id,
                    name: hamper.name,
                    priceNaira: hamper.priceNaira,
                    meta: `${hamper.weight} · ${hamper.category}`,
                    image: hamper.photo,
                    type: 'package',
                  });
                }}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full shadow-xs cursor-pointer"
              >
                <span>Order Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0 border-4 border-white shadow-md">
              <ResilientImage
                src={IMAGES.staplesGrains}
                alt="Christmas Hamper Option C with basmati rice"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 3: Vivid Chili Red */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, scale: 1.015 }}
            transition={{ ...SPRING_BOUNCE, delay: 0.12 }}
            className="rounded-2xl bg-[#E11D1D] text-white p-6 flex items-center justify-between gap-4 overflow-hidden shadow-xs"
          >
            <div className="space-y-2.5 flex-1">
              <p className="text-xs font-bold tracking-wide uppercase text-white/85">
                Sweet Start · ₦100k
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight">
                Hamper E
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-snug">
                Custard, Milo, oil & 6-piece dinner set — ₦100,000
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_BOUNCE}
                onClick={() => {
                  const hamper = PANTRY_PRODUCTS[4];
                  onAddToCart({
                    id: hamper.id,
                    name: hamper.name,
                    priceNaira: hamper.priceNaira,
                    meta: `${hamper.weight} · ${hamper.category}`,
                    image: hamper.photo,
                    type: 'package',
                  });
                }}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#E11D1D] bg-white hover:bg-[#FFF5F5] rounded-full shadow-xs cursor-pointer"
              >
                <span>Order Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0 border-4 border-white/35 shadow-md">
              <ResilientImage
                src={IMAGES.blueBasin}
                alt="Christmas Hamper Option E starter basket"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Christmas Hamper Options A–E Spotlight Carousel */}
      <HamperSpotlightCarousel
        onAddToCart={onAddToCart}
        onInspect={setInspectedProduct}
        cartQuantities={cartQuantities}
      />

      {/* Export Categories Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[#EFEAE0]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#E11D1D]">
              Export Categories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
              Christmas Hampers & Pantry Gifts
            </h2>
            <p className="text-base text-[#52525B]">
              Real packed baskets from our WhatsApp catalog — tulle, bows, and holiday tags included.
            </p>
          </div>
          <a
            href={WHATSAPP_CATALOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E11D1D] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Browse Full WhatsApp Catalog</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPORT_CATEGORIES.map((category, idx) => (
            <motion.button
              key={category.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.975 }}
              transition={{ ...SPRING_BOUNCE, delay: idx * 0.05 }}
              onClick={() => {
                setSelectedExportFilter(category.filterKey);
                document
                  .getElementById('featured-packages')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="group text-left bg-[#FFFDF9] border border-[#EFEAE0] rounded-2xl overflow-hidden hover:border-[#E11D1D]/40 hover:shadow-md transition-all flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F3EC] relative">
                <ResilientImage
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/35 via-transparent to-transparent opacity-80" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <p className="text-xs font-medium text-[#71717A]">
                    {category.countLabel}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#18181B] mt-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-[#52525B] mt-1.5 leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E11D1D] pt-2">
                  <span>Filter bundles</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured Products — Popular Export Bundles */}
      <section
        id="featured-packages"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#EFEAE0] scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#E11D1D]">
              Featured Products
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
              Popular Export Bundles
            </h2>
            <p className="text-base text-[#52525B]">
              Options A–E plus ready-to-gift baskets packed from the live photos.
            </p>
          </div>

          <div
            className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 bg-[#F7F3EC] border border-[#EAE3D7] p-1 rounded-xl max-w-full"
            role="tablist"
            aria-label="Filter export packages"
          >
            {EXPORT_FILTER_TABS.map((tab) => {
              const active = selectedExportFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedExportFilter(tab)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="export-filter-pill"
                      transition={SPRING_BOUNCE}
                      className="absolute inset-0 bg-[#E11D1D] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((item) => (
              <CatalogPackageCard
                key={item.id}
                item={item}
                qtyInCart={cartQuantities[item.id] || 0}
                onAddToCart={onAddToCart}
                onInspect={setInspectedProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Real packed hamper gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#EFEAE0]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#E11D1D]">
              Packed This Season
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
              The Baskets, As They Leave Our Hands
            </h2>
            <p className="text-base text-[#52525B]">
              Every photo is from our live WhatsApp catalog — real tulle, real
              bows, real handwritten tags. Tap any photo to inspect what&apos;s inside.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52525B] bg-[#FAF4E8] border border-[#EAE0CE] px-3.5 py-2 rounded-full whitespace-nowrap shrink-0">
            <Expand className="w-3.5 h-3.5 text-[#E11D1D]" />
            <span>8 Real Packing Photos · Click to Zoom</span>
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {HAMPER_GALLERY.map((shot, index) => (
            <motion.button
              key={shot.src}
              type="button"
              onClick={() => setLightboxIndex(index)}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_BOUNCE}
              aria-label={`Inspect photo: ${shot.caption}`}
              className={`group relative overflow-hidden rounded-2xl border border-[#EFEAE0] bg-[#FAF4E8] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E11D1D] ${
                index === 0 || index === 5
                  ? 'md:col-span-2 md:row-span-2 min-h-[260px]'
                  : 'min-h-[175px] sm:min-h-[210px]'
              }`}
            >
              <ResilientImage
                src={shot.src}
                alt={shot.alt}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/80 via-[#18181B]/10 to-transparent" />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-bold text-[#18181B] shadow-xs">
                <span>{shot.badge}</span>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3.5 h-3.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-2">
                <div>
                  <span className="text-xs sm:text-sm font-bold text-white block">
                    {shot.caption}
                  </span>
                  <span className="text-[11px] text-white/80 hidden sm:block line-clamp-1">
                    {shot.featuredItems.slice(0, 3).join(' · ')}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Akure Flagship Kitchen — Interactive Home Dining Menu with Enhanced Spring Bounce */}
      <section
        id="home-dining-menu"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#EFEAE0] scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#E11D1D]">
              Akure Flagship Kitchen
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
              Restaurant Dining Menu
            </h2>
            <p className="text-base text-[#52525B]">
              Cooked fresh daily at Fonts Hall Complex. Order for local delivery
              or reserve your table for dine-in service.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={SPRING_BOUNCE}
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#18181B] bg-[#FAF4E8] border border-[#EAE0CE] hover:bg-[#F3E9D6] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E11D1D]" />
              <span>Reserve a Table</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={SPRING_BOUNCE}
              onClick={() => onNavigate('menu-location', 'location-section')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#18181B] bg-[#FFC700] hover:bg-[#F5B800] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Akure Location & Hours</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>

        <div
          className="inline-flex items-center gap-1 overflow-x-auto bg-[#F7F3EC] border border-[#EAE3D7] p-1 rounded-xl mb-8 max-w-full"
          role="tablist"
          aria-label="Filter restaurant dishes"
        >
          {DISH_FILTER_TABS.map((tab) => {
            const active = selectedDishFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDishFilter(tab)}
                className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="home-dish-filter-pill"
                    transition={SPRING_BOUNCE}
                    className="absolute inset-0 bg-[#E11D1D] rounded-lg"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish) => {
              const qtyInCart = cartQuantities[dish.id] || 0;
              return (
                <motion.article
                  key={dish.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.99 }}
                  transition={SPRING_BOUNCE}
                  className="group bg-white border border-[#EFEAE0] hover:border-[#E11D1D]/40 hover:shadow-lg rounded-2xl overflow-hidden flex flex-col transition-all"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F3EC] relative">
                    <ResilientImage
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/25 via-transparent to-transparent" />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#52525B]">
                        <span className="font-semibold text-[#E11D1D]">
                          {dish.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{dish.spiceLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{dish.prepTime}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#18181B] leading-snug">
                        {dish.name}
                      </h3>
                      <p className="text-sm text-[#52525B] leading-relaxed">
                        {dish.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F2ECE1] flex items-center justify-between gap-3">
                      <span className="text-lg font-bold text-[#18181B] tabular-nums">
                        {formatNaira(dish.priceNaira)}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={buildWhatsAppOrderUrl(
                            `Hello HTML Chops, I would like to order:\n• 1x ${dish.name} (${formatNaira(
                              dish.priceNaira
                            )})`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Order ${dish.name} directly on WhatsApp`}
                          className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[#E5DFD3] text-[#18181B] hover:border-[#25D366] hover:text-[#16A34A] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.91 }}
                          transition={SPRING_BOUNCE}
                          onClick={() =>
                            onAddToCart({
                              id: dish.id,
                              name: dish.name,
                              priceNaira: dish.priceNaira,
                              meta: `${dish.category} · ${dish.prepTime}`,
                              image: dish.image,
                              type: 'dish',
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={qtyInCart}
                              initial={{ scale: 0.85, opacity: 0.6 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={SPRING_BOUNCE}
                            >
                              {qtyInCart > 0
                                ? `In Bag (${qtyInCart})`
                                : 'Order Dish'}
                            </motion.span>
                          </AnimatePresence>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Trusted Regional Carousel (Trusted in Akure / Alagbaka & FUTA / Abuja) right above Testimonials */}
      <TrustedCitiesCarousel />

      {/* Trusted Nigerians / Guest & Customer Reviews — Distinct Bricolage Grotesque font */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#EFEAE0] font-trusted">
        <div className="space-y-2 max-w-2xl mb-8">
          <p className="text-sm font-semibold text-[#E11D1D]">
            Trusted Nigerians & Global Guests
          </p>
          <h2 className="font-trusted text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
            Trusted Across Nigeria & Our Akure Dining Room
          </h2>
          <p className="text-base text-[#52525B] tabular-nums">
            Rated 4.9 out of 5 across 5,000+ foodstuff shipments and dining
            reservations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {GUEST_REVIEWS.map((review, idx) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -5, scale: 1.01 }}
              transition={{ ...SPRING_BOUNCE, delay: idx * 0.06 }}
              className="bg-[#FFFDF9] border border-[#EFEAE0] rounded-2xl p-6 flex flex-col justify-between gap-6 shadow-xs"
            >
              <p className="text-sm sm:text-base text-[#18181B] leading-relaxed">
                “{review.quote}”
              </p>
              <footer className="pt-4 border-t border-[#F2ECE1] space-y-1">
                <div className="text-sm font-bold text-[#18181B]">
                  {review.author}
                </div>
                <div className="text-xs text-[#52525B]">{review.role}</div>
                <div className="text-xs font-semibold text-[#E11D1D]">
                  {review.orderDetail}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* Contact Form directly below Testimonials */}
      <ContactSection />

      <ProductInspectModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={onAddToCart}
        qtyInCart={inspectedProduct ? cartQuantities[inspectedProduct.id] || 0 : 0}
      />

      <GalleryLightboxModal
        items={HAMPER_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onInspectProduct={handleInspectById}
      />
    </main>
  );
}
