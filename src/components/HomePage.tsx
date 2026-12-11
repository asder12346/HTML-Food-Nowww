import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  MessageCircle,
  Plus,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DINING_MENU,
  DISH_FILTER_TABS,
  EXPORT_CATEGORIES,
  EXPORT_FILTER_TABS,
  GUEST_REVIEWS,
  HERO_STATS,
  IMAGES,
  PANTRY_PRODUCTS,
  WHATSAPP_CATALOG_URL,
  buildWhatsAppOrderUrl,
  formatNaira,
  type DishCategoryKey,
  type ExportCategoryKey,
} from '../data/catalog';
import { ContactSection } from './ContactSection';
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
  const [heroSearch, setHeroSearch] = useState('');

  const normalizedQuery = heroSearch.trim().toLowerCase();

  const filteredPackages = PANTRY_PRODUCTS.filter((p) => {
    const matchesTab =
      selectedExportFilter === 'All' || p.category === selectedExportFilter;
    const matchesQuery =
      !normalizedQuery ||
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery);
    return matchesTab && matchesQuery;
  });

  const filteredDishes = DINING_MENU.filter((d) => {
    const matchesTab =
      selectedDishFilter === 'All' || d.category === selectedDishFilter;
    const matchesQuery =
      !normalizedQuery ||
      d.name.toLowerCase().includes(normalizedQuery) ||
      d.description.toLowerCase().includes(normalizedQuery) ||
      d.category.toLowerCase().includes(normalizedQuery);
    return matchesTab && matchesQuery;
  });

  const handleHeroSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!normalizedQuery) {
      onNavigate('menu-location', 'dining-menu-section');
      return;
    }
    const dishMatch = DINING_MENU.some(
      (d) =>
        d.name.toLowerCase().includes(normalizedQuery) ||
        d.description.toLowerCase().includes(normalizedQuery)
    );
    const targetId = dishMatch ? 'home-dining-menu' : 'featured-packages';
    document
      .getElementById(targetId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="bg-white text-[#18181B]">
      {/* Warm Ivory Hero Section matching Reference Image */}
      <section className="bg-gradient-to-b from-[#FFF5E6] via-[#FFFBF3] to-white border-b border-[#F2ECE1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#E11D1D] tracking-tight">
                Akure Flagship Restaurant & Pantry · Trusted Across Nigeria
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-[#18181B] text-balance">
                Hyper Tasty Nigerian Meals & Pantry Staples
              </h1>
              <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl">
                Dine inside our warm Akure dining room or order authentic
                Nigerian foodstuffs — from vacuum-sealed dried catfish and
                cold-pressed red palm oil to wood-fired party jollof and pounded
                yam delivered to your door.
              </p>

              {/* Interactive Search / Find Bar inspired by reference image */}
              <form
                onSubmit={handleHeroSearchSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-xl pt-1"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#71717A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Search jollof, pounded yam, dried fish, palm oil..."
                    aria-label="Search Nigerian dishes or foodstuff packages"
                    className="w-full h-12 pl-10 pr-4 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#8A857C] shadow-xs focus:outline-2 focus:outline-[#E11D1D]"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_BOUNCE}
                  className="h-12 px-6 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Find Food
                </motion.button>
              </form>

              <div className="flex flex-wrap items-center gap-3 pt-1">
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
              </div>
            </div>

            {/* Right Column: Bright Sculptural Dish Showcase */}
            <motion.div
              whileHover={{ y: -5, scale: 1.015 }}
              transition={SPRING_BOUNCE}
              className="lg:col-span-6 flex justify-center"
            >
              <div className="relative w-full max-w-[540px] aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-[0_24px_60px_-15px_rgba(24,24,27,0.14)] bg-[#FAF4EA]">
                <ResilientImage
                  src={IMAGES.heroFeast}
                  alt="Smoky party jollof rice, hand-pounded yam with egusi soup, grilled catfish, and fried plantain at HTML Foods Akure"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-white border border-[#EFEAE0] rounded-2xl p-6 sm:p-7 shadow-[0_8px_24px_-12px_rgba(24,24,27,0.06)]">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#52525B]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Vibrant Featured Combo Cards (Saffron Gold / Warm Cream / Chili Red) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Golden Saffron */}
          <motion.div
            whileHover={{ y: -6, scale: 1.015 }}
            transition={SPRING_BOUNCE}
            className="rounded-2xl bg-[#FFC700] text-[#18181B] p-6 flex items-center justify-between gap-4 overflow-hidden shadow-xs"
          >
            <div className="space-y-2.5 flex-1">
              <p className="text-xs font-bold tracking-wide uppercase opacity-80">
                Best Value · 50kg Pack
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight">
                Ultimate Bundle
              </h3>
              <p className="text-xs sm:text-sm opacity-85 leading-snug">
                Dried fish, palm oil, garri, egusi & spices — ₦5,000
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_BOUNCE}
                onClick={() => {
                  const mega = PANTRY_PRODUCTS[7];
                  onAddToCart({
                    id: mega.id,
                    name: mega.name,
                    priceNaira: mega.priceNaira,
                    meta: `${mega.weight} · ${mega.category}`,
                    image: mega.image,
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
                src={IMAGES.palmOilSpices}
                alt="Ultimate Nigerian Foodstuff Bundle"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 2: Warm Vanilla Cream */}
          <motion.div
            whileHover={{ y: -6, scale: 1.015 }}
            transition={SPRING_BOUNCE}
            className="rounded-2xl bg-[#FAF4E8] border border-[#EFE6D5] text-[#18181B] p-6 flex items-center justify-between gap-4 overflow-hidden shadow-xs"
          >
            <div className="space-y-2.5 flex-1">
              <p className="text-xs font-bold tracking-wide uppercase text-[#E11D1D]">
                Akure Signature · 20 mins
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight">
                Pounded Yam
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] leading-snug">
                Silky white yam & royal egusi soup — ₦6,500
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_BOUNCE}
                onClick={() => {
                  const yam = DINING_MENU[0];
                  onAddToCart({
                    id: yam.id,
                    name: yam.name,
                    priceNaira: yam.priceNaira,
                    meta: `${yam.category} · ${yam.prepTime}`,
                    image: yam.image,
                    type: 'dish',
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
                src={IMAGES.heroFeast}
                alt="Akure Pounded Yam and Egusi Royal"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 3: Vivid Chili Red */}
          <motion.div
            whileHover={{ y: -6, scale: 1.015 }}
            transition={SPRING_BOUNCE}
            className="rounded-2xl bg-[#E11D1D] text-white p-6 flex items-center justify-between gap-4 overflow-hidden shadow-xs"
          >
            <div className="space-y-2.5 flex-1">
              <p className="text-xs font-bold tracking-wide uppercase text-white/85">
                Wood-Fired · 15 mins
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight">
                Party Jollof
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-snug">
                Open-ember jollof, dodo & suya chicken — ₦5,800
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_BOUNCE}
                onClick={() => {
                  const jollof = DINING_MENU[1];
                  onAddToCart({
                    id: jollof.id,
                    name: jollof.name,
                    priceNaira: jollof.priceNaira,
                    meta: `${jollof.category} · ${jollof.prepTime}`,
                    image: jollof.image,
                    type: 'dish',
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
                src={IMAGES.jollofSuya}
                alt="Smoky Wood-Fired Party Jollof"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Export Categories Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[#EFEAE0]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#E11D1D]">
              Export Categories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
              Authentic Nigerian Foodstuffs
            </h2>
            <p className="text-base text-[#52525B]">
              Premium quality products shipped worldwide from Nigeria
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
          {EXPORT_CATEGORIES.map((category) => (
            <motion.button
              key={category.id}
              type="button"
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.975 }}
              transition={SPRING_BOUNCE}
              onClick={() => {
                setHeroSearch('');
                setSelectedExportFilter(category.filterKey);
                document
                  .getElementById('featured-packages')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="group text-left bg-[#FFFDF9] border border-[#EFEAE0] rounded-2xl overflow-hidden hover:border-[#E11D1D]/40 hover:shadow-md transition-all flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F3EC]">
                <ResilientImage
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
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
              Our bestselling Nigerian foodstuff packages shipped worldwide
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
            {filteredPackages.map((item) => {
              const qtyInCart = cartQuantities[item.id] || 0;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={SPRING_BOUNCE}
                  className="bg-white border border-[#EFEAE0] hover:border-[#E11D1D]/40 hover:shadow-md rounded-2xl overflow-hidden flex flex-col transition-all"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F3EC]">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#52525B]">
                        <span className="font-semibold text-[#E11D1D]">
                          {item.tag}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.weight}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#18181B] leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#52525B] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F2ECE1] flex items-center justify-between gap-3">
                      <span className="text-base font-bold text-[#18181B] tabular-nums">
                        {formatNaira(item.priceNaira)}
                      </span>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.92 }}
                        transition={SPRING_BOUNCE}
                        onClick={() =>
                          onAddToCart({
                            id: item.id,
                            name: item.name,
                            priceNaira: item.priceNaira,
                            meta: `${item.weight} · ${item.category}`,
                            image: item.image,
                            type: 'package',
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>
                          {qtyInCart > 0 ? `Added (${qtyInCart})` : 'Add to Cart'}
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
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
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F3EC]">
                    <ResilientImage
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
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
                            `Hello HTML Foods, I would like to order:\n• 1x ${dish.name} (${formatNaira(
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

      {/* Trusted Regional Carousel (Trusted in Abuja / Akure / Lagos) right above Testimonials */}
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
          {GUEST_REVIEWS.map((review) => (
            <motion.blockquote
              key={review.id}
              whileHover={{ y: -5, scale: 1.01 }}
              transition={SPRING_BOUNCE}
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
    </main>
  );
}
