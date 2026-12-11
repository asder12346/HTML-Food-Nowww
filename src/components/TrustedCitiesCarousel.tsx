import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRUSTED_CITIES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function TrustedCitiesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (nextIndex: number) => {
    const normalized =
      (nextIndex + TRUSTED_CITIES.length) % TRUSTED_CITIES.length;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(normalized);
  };

  const currentSlide = TRUSTED_CITIES[activeIndex];

  return (
    <section
      aria-label="Trusted Across Nigerian Cities"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#EFEAE0]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#E11D1D]">
            Nationwide Footprint
          </p>
          <h2 className="font-trusted text-3xl sm:text-4xl font-bold text-[#18181B] text-balance">
            Daily Kitchen & Pantry Dispatch Across Nigeria
          </h2>
        </div>

        {/* City Selector Buttons + Carousel Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex items-center gap-1 bg-[#F7F3EC] border border-[#EAE3D7] p-1 rounded-xl"
            role="tablist"
            aria-label="Select city"
          >
            {TRUSTED_CITIES.map((city, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={city.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goTo(idx)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="trusted-city-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 28,
                      }}
                      className="absolute inset-0 bg-[#E11D1D] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{city.title}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous city slide"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#E5DFD3] bg-white text-[#18181B] hover:bg-[#FAF4E8] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next city slide"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#E5DFD3] bg-white text-[#18181B] hover:bg-[#FAF4E8] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Animated Carousel Viewport */}
      <div className="relative overflow-hidden rounded-2xl bg-[#FAF4E8] border border-[#EFE6D5]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -28 }}
            transition={{
              type: 'spring',
              stiffness: 320,
              damping: 26,
            }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E11D1D]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{currentSlide.regionLabel}</span>
                </div>
                <h3 className="font-trusted text-2xl sm:text-4xl font-bold text-[#18181B] tracking-tight text-balance">
                  {currentSlide.title}
                </h3>
                <p className="text-base sm:text-lg font-semibold text-[#27272A] leading-snug">
                  {currentSlide.headline}
                </p>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                  {currentSlide.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-[#EAE0CE] grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-[#71717A]">Fulfilled Volume</div>
                  <div className="font-trusted text-sm sm:text-base font-bold text-[#18181B] mt-0.5 tabular-nums">
                    {currentSlide.metric}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#71717A]">
                    Most Ordered in City
                  </div>
                  <div className="text-sm font-semibold text-[#E11D1D] mt-0.5">
                    {currentSlide.highlightOrder}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-[#F3ECE1]">
              <ResilientImage
                src={currentSlide.image}
                alt={`${currentSlide.title} — ${currentSlide.headline}`}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
