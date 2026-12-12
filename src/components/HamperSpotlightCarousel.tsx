import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Gift,
  Pause,
  Play,
  Plus,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PANTRY_PRODUCTS,
  formatNaira,
  type PantryProduct,
} from '../data/catalog';
import type { CartAddItem } from './HomePage';
import { ResilientImage } from './ResilientImage';

interface HamperSpotlightCarouselProps {
  onAddToCart: (item: CartAddItem) => void;
  onInspect: (product: PantryProduct) => void;
  cartQuantities: Record<string, number>;
}

const SLIDE_SPRING = {
  type: 'spring' as const,
  stiffness: 310,
  damping: 26,
  mass: 0.85,
};

const AUTO_ADVANCE_MS = 5500;

export function HamperSpotlightCarousel({
  onAddToCart,
  onInspect,
  cartQuantities,
}: HamperSpotlightCarouselProps) {
  const slides = PANTRY_PRODUCTS.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = (nextIndex: number) => {
    const normalized = (nextIndex + slides.length) % slides.length;
    setDirection(nextIndex >= activeIndex ? 1 : -1);
    setActiveIndex(normalized);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const current = slides[activeIndex];
  const qtyInCart = cartQuantities[current.id] || 0;
  const optionShortLabel = (name: string) => {
    const match = name.match(/Option\s+[A-E]/i);
    return match ? match[0] : name;
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Christmas Hamper 2026 Spotlight Carousel"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[#EFEAE0]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Header + Option Selector Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E11D1D]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Hamper Showcase</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
            Compare Options A–E Side by Side
          </h2>
          <p className="text-base text-[#52525B]">
            Swipe through all five Christmas 2026 tiers with their printed menu
            flyers and real tulle-wrapped baskets.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="inline-flex items-center gap-1 overflow-x-auto bg-[#F7F3EC] border border-[#EAE3D7] p-1 rounded-xl max-w-full"
            role="tablist"
            aria-label="Select hamper tier"
          >
            {slides.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goTo(idx)}
                  className={`relative px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hamper-spotlight-pill"
                      transition={SLIDE_SPRING}
                      className="absolute inset-0 bg-[#E11D1D] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">
                    {optionShortLabel(slide.name)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume carousel' : 'Pause carousel'}
              className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[#E5DFD3] bg-white text-[#52525B] hover:text-[#18181B] hover:bg-[#FAF4E8] transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
            </button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous hamper tier"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[#E5DFD3] bg-white text-[#18181B] hover:bg-[#FAF4E8] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next hamper tier"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[#E5DFD3] bg-white text-[#18181B] hover:bg-[#FAF4E8] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Carousel Viewport */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFF8EB] via-[#FAF4E8] to-[#F3E8D4] border border-[#EAE0CE] shadow-[0_18px_50px_-20px_rgba(24,24,27,0.14)]">
        {/* Top Progress Bar */}
        <div className="h-1 w-full bg-[#EFE5D2] overflow-hidden">
          <motion.div
            key={`${current.id}-${isPaused ? 'paused' : 'running'}`}
            initial={{ width: '0%' }}
            animate={{ width: isPaused ? '0%' : '100%' }}
            transition={{
              duration: isPaused ? 0.2 : AUTO_ADVANCE_MS / 1000,
              ease: 'linear',
            }}
            className="h-full bg-gradient-to-r from-[#E11D1D] to-[#FFC700]"
          />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -36 }}
            transition={SLIDE_SPRING}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-8 lg:p-10 items-center"
          >
            {/* Left Info & Checklist Preview */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E11D1D] text-white text-xs font-bold shadow-xs">
                  <Gift className="w-3.5 h-3.5" />
                  <span>{current.tag}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#E5DFD3] text-xs font-semibold text-[#18181B]">
                  {current.weight}
                </span>
                <span className="text-xs font-medium text-[#71717A] tabular-nums">
                  Tier {activeIndex + 1} of {slides.length}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#18181B] tracking-tight leading-tight">
                  {current.name}
                </h3>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                  {current.description}
                </p>
              </div>

              {current.itemsList && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white/80 backdrop-blur-xs border border-[#EAE0CE] rounded-2xl p-4">
                  {current.itemsList.slice(0, 6).map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#27272A]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <div className="mr-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    Hamper Worth
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] tabular-nums">
                    {formatNaira(current.priceNaira)}
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  transition={SLIDE_SPRING}
                  onClick={() =>
                    onAddToCart({
                      id: current.id,
                      name: current.name,
                      priceNaira: current.priceNaira,
                      meta: `${current.weight} · ${current.category}`,
                      image: current.photo || current.image,
                      type: 'package',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full shadow-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {qtyInCart > 0 ? `In Bag (${qtyInCart})` : 'Add to Bag'}
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  transition={SLIDE_SPRING}
                  onClick={() => onInspect(current)}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-semibold text-[#18181B] bg-white hover:bg-[#FFFDF9] border border-[#E5DFD3] rounded-full transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#E11D1D]" />
                  <span>Full Checklist</span>
                </motion.button>
              </div>
            </div>

            {/* Right Dual Visual Stage (Flyer + Real Packed Basket) */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4 items-center">
              <motion.button
                type="button"
                onClick={() => onInspect(current)}
                whileHover={{ y: -4, rotate: -1 }}
                transition={SLIDE_SPRING}
                aria-label={`Inspect ${current.name} flyer`}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-white border-2 border-white shadow-[0_18px_40px_-14px_rgba(24,24,27,0.22)] cursor-pointer group"
              >
                <ResilientImage
                  src={current.image}
                  alt={`${current.name} flyer`}
                  fit="contain"
                  className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#18181B]/75 backdrop-blur-xs text-[10px] font-bold text-white">
                  Menu Flyer
                </span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onInspect(current)}
                whileHover={{ y: -4, rotate: 1 }}
                transition={SLIDE_SPRING}
                aria-label={`Inspect ${current.name} real basket photo`}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF4EA] border-4 border-white shadow-[0_18px_40px_-14px_rgba(24,24,27,0.24)] cursor-pointer group sm:translate-y-3"
              >
                <ResilientImage
                  src={current.photo}
                  alt={`${current.name} packed basket`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/55 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-xs text-[10px] font-bold text-[#18181B]">
                  Real Packed Basket
                </span>
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Dot Indicators */}
        <div className="px-6 pb-5 flex items-center justify-center gap-2">
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to ${slide.name}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'w-7 bg-[#E11D1D]'
                    : 'w-2 bg-[#D6CCB8] hover:bg-[#B8AA90]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
