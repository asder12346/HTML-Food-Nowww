import { useState } from 'react';
import {
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plus,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CONTACT_EMAIL,
  DINING_MENU,
  DISH_FILTER_TABS,
  EXPORT_FILTER_TABS,
  GOOGLE_MAPS_URL,
  IMAGES,
  LOCATION_ADDRESS,
  PANTRY_PRODUCTS,
  WHATSAPP_CATALOG_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppOrderUrl,
  formatNaira,
  type DishCategoryKey,
  type ExportCategoryKey,
} from '../data/catalog';
import type { CartAddItem } from './HomePage';
import { ResilientImage } from './ResilientImage';

interface MenuLocationPageProps {
  onAddToCart: (item: CartAddItem) => void;
  onOpenReservation: () => void;
  cartQuantities: Record<string, number>;
}

const SPRING_BOUNCE = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 20,
  mass: 0.78,
};

export function MenuLocationPage({
  onAddToCart,
  onOpenReservation,
  cartQuantities,
}: MenuLocationPageProps) {
  const [selectedDishFilter, setSelectedDishFilter] =
    useState<DishCategoryKey>('All');
  const [selectedExportFilter, setSelectedExportFilter] =
    useState<ExportCategoryKey>('All');

  const filteredDishes =
    selectedDishFilter === 'All'
      ? DINING_MENU
      : DINING_MENU.filter((d) => d.category === selectedDishFilter);

  const filteredPackages =
    selectedExportFilter === 'All'
      ? PANTRY_PRODUCTS
      : PANTRY_PRODUCTS.filter((p) => p.category === selectedExportFilter);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="bg-white text-[#18181B]">
      {/* Page 2 Editorial Intro */}
      <section className="bg-gradient-to-b from-[#FFF5E6] via-[#FFFBF3] to-white border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-[#E11D1D]">
                Menu, Foodstuff Packages & Akure Flagship Location
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#18181B] tracking-tight text-balance">
                Dine at Fonts Hall Complex or Order Direct via WhatsApp
              </h1>
              <p className="text-base text-[#52525B] leading-relaxed">
                Explore our complete daily dining dishes and vacuum-sealed
                Nigerian pantry packages. Add items to your Order Bag or browse
                our live WhatsApp Catalog anytime.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_BOUNCE}
                href={WHATSAPP_CATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full shadow-xs transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open WhatsApp Catalog</span>
                <ExternalLink className="w-4 h-4" />
              </motion.a>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_BOUNCE}
                onClick={onOpenReservation}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#18181B] bg-[#FFC700] hover:bg-[#F5B800] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Table</span>
              </motion.button>
            </div>
          </div>

          {/* Sub-page section jumps */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => jumpTo('dining-menu-section')}
              className="px-4 py-2 text-xs font-semibold text-[#18181B] bg-white border border-[#E5DFD3] hover:bg-[#FAF4E8] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Restaurant Dining Menu (6)
            </button>
            <button
              type="button"
              onClick={() => jumpTo('packages-section')}
              className="px-4 py-2 text-xs font-semibold text-[#18181B] bg-white border border-[#E5DFD3] hover:bg-[#FAF4E8] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Foodstuff & Export Packages (8)
            </button>
            <button
              type="button"
              onClick={() => jumpTo('location-section')}
              className="px-4 py-2 text-xs font-semibold text-[#18181B] bg-white border border-[#E5DFD3] hover:bg-[#FAF4E8] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Akure Location & Hours
            </button>
          </div>
        </div>
      </section>

      {/* Complete Restaurant Dining Menu */}
      <section
        id="dining-menu-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-b border-[#EFEAE0] scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#E11D1D]">
              Akure Flagship Kitchen
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
              Freshly Prepared Dining Menu
            </h2>
            <p className="text-base text-[#52525B]">
              Prepared fresh to order at Fonts Hall Complex for dine-in,
              takeaway pickup, or hot dispatch across Akure.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 overflow-x-auto bg-[#F7F3EC] border border-[#EAE3D7] p-1 rounded-xl max-w-full"
            role="tablist"
            aria-label="Filter menu dishes"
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
                      layoutId="page2-dish-pill"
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish) => {
              const qtyInCart = cartQuantities[dish.id] || 0;
              const singleDishWhatsAppUrl = buildWhatsAppOrderUrl(
                `Hello HTML Foods, I would like to order:\n• 1x ${dish.name} (${formatNaira(
                  dish.priceNaira
                )})\nPlease confirm preparation and delivery details.`
              );

              return (
                <motion.article
                  key={dish.id}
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
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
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

                    <div className="pt-4 border-t border-[#F2ECE1] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#71717A]">Price</span>
                        <span className="text-lg font-bold text-[#18181B] tabular-nums">
                          {formatNaira(dish.priceNaira)}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.94 }}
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
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>
                            {qtyInCart > 0
                              ? `In Bag (${qtyInCart})`
                              : 'Add to Bag'}
                          </span>
                        </motion.button>
                        <a
                          href={singleDishWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#18181B] bg-[#FAF4E8] hover:bg-[#F3E9D6] border border-[#EAE0CE] rounded-full transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#16A34A]" />
                          <span>WhatsApp Order</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Complete Pantry & Export Foodstuff Packages */}
      <section
        id="packages-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-b border-[#EFEAE0] scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#E11D1D]">
              Export & Household Pantry
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
              Nigerian Foodstuff Packages
            </h2>
            <p className="text-base text-[#52525B]">
              Vacuum-sealed seafood, cold-pressed red palm oil, pounded yam
              flour, garri, spices, and complete 50kg household bundles.
            </p>
          </div>

          <div
            className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 bg-[#F7F3EC] border border-[#EAE3D7] p-1 rounded-xl max-w-full"
            role="tablist"
            aria-label="Filter pantry packages"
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
                      layoutId="page2-export-pill"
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
              const singlePackageWhatsAppUrl = buildWhatsAppOrderUrl(
                `Hello HTML Foods, I would like to order:\n• 1x ${item.name} (${item.weight} - ${formatNaira(
                  item.priceNaira
                )})\nPlease share shipping/pickup availability.`
              );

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

                    <div className="pt-3 border-t border-[#F2ECE1] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#71717A]">Pack Price</span>
                        <span className="text-base font-bold text-[#18181B] tabular-nums">
                          {formatNaira(item.priceNaira)}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.94 }}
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
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>
                            {qtyInCart > 0 ? `Added (${qtyInCart})` : 'Add'}
                          </span>
                        </motion.button>
                        <a
                          href={singlePackageWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-[#18181B] bg-[#FAF4E8] hover:bg-[#F3E9D6] border border-[#EAE0CE] rounded-full transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#16A34A]" />
                          <span>Order</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Akure Flagship Location & Dining Room Showcase */}
      <section
        id="location-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#EFEAE0] bg-[#FAF4E8] aspect-[16/10] lg:aspect-auto lg:min-h-[460px] shadow-xs">
              <ResilientImage
                src={IMAGES.akureDiningRoom}
                alt="Warm timber dining room inside HTML Foods at Fonts Hall Complex, Akure"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FFFDF9] border border-[#EFEAE0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xs">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#E11D1D]">
                Visit Our Flagship Dining Room
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
                Akure Dining Room & Dispatch Hub
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                Join us for freshly pounded yam, smoky jollof, and chef-hosted
                family dinners, or pick up vacuum-sealed pantry boxes directly
                from our Akure complex.
              </p>

              <div className="pt-2 space-y-4 divide-y divide-[#F2ECE1]">
                <div className="flex items-start gap-3 pt-1">
                  <MapPin className="w-5 h-5 text-[#E11D1D] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-[#71717A]">
                      Street Address
                    </div>
                    <div className="text-sm font-semibold text-[#18181B] mt-0.5">
                      {LOCATION_ADDRESS}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4">
                  <Clock className="w-5 h-5 text-[#E11D1D] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-[#71717A]">
                      Dining & Dispatch Hours
                    </div>
                    <div className="text-sm font-medium text-[#18181B] mt-0.5 tabular-nums">
                      Monday – Saturday: 8:00 AM – 9:30 PM
                    </div>
                    <div className="text-sm text-[#52525B] tabular-nums">
                      Sunday: 12:00 PM – 8:30 PM
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4">
                  <Phone className="w-5 h-5 text-[#E11D1D] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-[#71717A]">
                      Direct WhatsApp & Order Line
                    </div>
                    <div className="text-sm font-bold text-[#18181B] mt-0.5 tabular-nums">
                      {WHATSAPP_DISPLAY}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4">
                  <Mail className="w-5 h-5 text-[#E11D1D] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-[#71717A]">
                      Email & Catering Inquiries
                    </div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-sm font-semibold text-[#E11D1D] hover:underline mt-0.5 inline-block"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F2ECE1] flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppOrderUrl(
                  'Hello HTML Foods, I would like to place a direct order or inquire about pickup at Fonts Hall Complex, Akure.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#18181B] bg-white border border-[#E5DFD3] hover:bg-[#FAF4E8] rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4 text-[#E11D1D]" />
                <span>Get Directions</span>
              </a>
              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#18181B] bg-[#FFC700] hover:bg-[#F5B800] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Table</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
