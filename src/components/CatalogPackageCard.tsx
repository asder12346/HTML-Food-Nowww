import { useState } from 'react';
import { Eye, MessageCircle, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  buildWhatsAppOrderUrl,
  formatNaira,
  type PantryProduct,
} from '../data/catalog';
import type { CartAddItem } from './HomePage';
import { ResilientImage } from './ResilientImage';

interface CatalogPackageCardProps {
  item: PantryProduct;
  qtyInCart: number;
  onAddToCart: (item: CartAddItem) => void;
  onInspect: (item: PantryProduct) => void;
  showWhatsAppButton?: boolean;
}

const SPRING_BOUNCE = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 20,
  mass: 0.78,
};

export function CatalogPackageCard({
  item,
  qtyInCart,
  onAddToCart,
  onInspect,
  showWhatsAppButton = false,
}: CatalogPackageCardProps) {
  const [showPhoto, setShowPhoto] = useState(false);

  const hasDualImages = Boolean(item.photo && item.photo !== item.image);
  const isFlyer = item.imageFit === 'contain' && !showPhoto;
  const activeSrc = showPhoto && hasDualImages ? item.photo : item.image;

  const singlePackageWhatsAppUrl = buildWhatsAppOrderUrl(
    `Hello HTML Chops, I would like to order:\n• 1x ${item.name} (${item.weight} - ${formatNaira(
      item.priceNaira
    )})\nPlease share shipping/pickup availability.`
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -6, scale: 1.015 }}
      transition={SPRING_BOUNCE}
      className="group bg-white border border-[#EFEAE0] hover:border-[#E11D1D]/40 hover:shadow-xl rounded-2xl overflow-hidden flex flex-col transition-all"
    >
      {/* Visual Frame */}
      <div
        className={`relative w-full overflow-hidden ${
          item.imageFit === 'contain'
            ? 'aspect-[3/4] bg-gradient-to-br from-[#FBF4E4] via-[#F6ECDA] to-[#EFE0C4] p-3'
            : 'aspect-[4/3] bg-[#F7F3EC]'
        }`}
      >
        <button
          type="button"
          onClick={() => onInspect(item)}
          aria-label={`Inspect ${item.name}`}
          className="w-full h-full block relative cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E11D1D] rounded-xl overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSrc}
              initial={{ opacity: 0.35, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <ResilientImage
                src={activeSrc}
                alt={item.name}
                fit={isFlyer ? 'contain' : 'cover'}
                className={`w-full h-full ${
                  isFlyer
                    ? 'rounded-xl drop-shadow-[0_10px_20px_rgba(24,24,27,0.16)] group-hover:scale-[1.02] transition-transform duration-500'
                    : 'rounded-xl group-hover:scale-105 transition-transform duration-500'
                }`}
              />
            </motion.div>
          </AnimatePresence>

          {!isFlyer && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/45 via-transparent to-transparent pointer-events-none" />
          )}
        </button>

        {/* Top-left View Toggle when Flyer + Real Photo both exist */}
        {hasDualImages && (
          <div className="absolute top-3 left-3 z-10 inline-flex items-center bg-white/92 backdrop-blur-xs border border-[#E5DFD3] p-0.5 rounded-full shadow-xs">
            <button
              type="button"
              onClick={() => setShowPhoto(false)}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-full transition-colors cursor-pointer ${
                !showPhoto
                  ? 'bg-[#E11D1D] text-white'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {item.imageFit === 'contain' ? 'Flyer' : 'Main'}
            </button>
            <button
              type="button"
              onClick={() => setShowPhoto(true)}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-full transition-colors cursor-pointer ${
                showPhoto
                  ? 'bg-[#E11D1D] text-white'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {item.imageFit === 'contain' ? 'Basket' : 'Detail'}
            </button>
          </div>
        )}

        {/* Top-right Inspect Affordance */}
        <button
          type="button"
          onClick={() => onInspect(item)}
          aria-label={`View items inside ${item.name}`}
          className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-xs border border-[#E5DFD3] text-[10px] font-bold text-[#18181B] hover:bg-[#FFC700] hover:border-[#FFC700] shadow-xs transition-colors cursor-pointer"
        >
          <Eye className="w-3 h-3" />
          <span>Inspect</span>
        </button>

        {/* Bottom-right quick-flip thumbnail preview */}
        {hasDualImages && (
          <button
            type="button"
            onClick={() => setShowPhoto((prev) => !prev)}
            aria-label={
              showPhoto
                ? `Show ${item.name} flyer`
                : `Show ${item.name} packed photo`
            }
            className="absolute bottom-3.5 right-3.5 z-10 w-14 h-14 rounded-xl overflow-hidden border-2 border-white shadow-lg hover:scale-105 transition-transform cursor-pointer bg-[#FAF4E8]"
          >
            <ResilientImage
              src={showPhoto ? item.image : item.photo}
              alt={`${item.name} alternate view`}
              className="w-full h-full object-cover"
            />
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#52525B]">
            <span className="font-semibold text-[#E11D1D]">{item.tag}</span>
            <span aria-hidden="true">·</span>
            <span>{item.weight}</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <h3 className="font-display text-lg font-bold text-[#18181B] leading-snug">
            <button
              type="button"
              onClick={() => onInspect(item)}
              className="text-left hover:text-[#E11D1D] transition-colors cursor-pointer"
            >
              {item.name}
            </button>
          </h3>
          <p className="text-sm text-[#52525B] leading-relaxed line-clamp-3">
            {item.description}
          </p>
        </div>

        <div className="pt-3 border-t border-[#F2ECE1] space-y-3">
          {showWhatsAppButton ? (
            <>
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
                      image: item.photo || item.image,
                      type: 'package',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{qtyInCart > 0 ? `Added (${qtyInCart})` : 'Add'}</span>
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
            </>
          ) : (
            <div className="flex items-center justify-between gap-3">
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
                    image: item.photo || item.image,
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
          )}
        </div>
      </div>
    </motion.article>
  );
}
