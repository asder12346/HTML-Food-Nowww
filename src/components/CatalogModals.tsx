import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Gift,
  MessageCircle,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  buildWhatsAppOrderUrl,
  formatNaira,
  type HamperGalleryItem,
  type PantryProduct,
} from '../data/catalog';
import type { CartAddItem } from './HomePage';
import { ResilientImage } from './ResilientImage';

interface ProductInspectModalProps {
  product: PantryProduct | null;
  onClose: () => void;
  onAddToCart: (item: CartAddItem) => void;
  qtyInCart: number;
}

const MODAL_SPRING = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 26,
  mass: 0.85,
};

export function ProductInspectModal({
  product,
  onClose,
  onAddToCart,
  qtyInCart,
}: ProductInspectModalProps) {
  const [viewMode, setViewMode] = useState<'flyer' | 'basket'>('flyer');

  useEffect(() => {
    setViewMode('flyer');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const hasDualImages = Boolean(product.photo && product.photo !== product.image);
  const activeSrc =
    viewMode === 'basket' && hasDualImages ? product.photo : product.image;
  const activeIsFlyer =
    viewMode === 'flyer' && product.imageFit === 'contain';

  const whatsappUrl = buildWhatsAppOrderUrl(
    `Hello HTML Chops, I would like to order:\n• 1x ${product.name} (${product.weight} - ${formatNaira(
      product.priceNaira
    )})\nPlease share packing & delivery availability.`
  );

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inspect-modal-title"
      >
        <div
          className="fixed inset-0"
          onClick={onClose}
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={MODAL_SPRING}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-[#FFFDF9] border border-[#EAE0CE] rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
        >
          {/* Left Visual Column */}
          <div className="md:col-span-6 relative bg-gradient-to-br from-[#FBF4E4] via-[#F6ECDA] to-[#EFE0C4] p-4 sm:p-6 flex flex-col justify-between min-h-[280px] sm:min-h-[420px]">
            <div className="flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#E6D7BE] text-[11px] font-bold text-[#E11D1D] shadow-xs">
                <Gift className="w-3.5 h-3.5" />
                <span>{product.tag}</span>
              </span>

              {hasDualImages && (
                <div
                  className="inline-flex items-center bg-white/90 border border-[#E6D7BE] p-0.5 rounded-full shadow-xs"
                  role="tablist"
                  aria-label="Toggle product view"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'flyer'}
                    onClick={() => setViewMode('flyer')}
                    className={`px-3 py-1 text-[11px] font-semibold rounded-full transition-colors cursor-pointer ${
                      viewMode === 'flyer'
                        ? 'bg-[#E11D1D] text-white'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    {product.imageFit === 'contain' ? 'Menu Flyer' : 'Main Photo'}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'basket'}
                    onClick={() => setViewMode('basket')}
                    className={`px-3 py-1 text-[11px] font-semibold rounded-full transition-colors cursor-pointer ${
                      viewMode === 'basket'
                        ? 'bg-[#E11D1D] text-white'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    {product.imageFit === 'contain' ? 'Real Basket' : 'Close-Up'}
                  </button>
                </div>
              )}
            </div>

            <div className="relative flex-1 flex items-center justify-center my-3 overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSrc}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="w-full h-full max-h-[380px] flex items-center justify-center"
                >
                  <ResilientImage
                    src={activeSrc}
                    alt={product.name}
                    fit={activeIsFlyer ? 'contain' : 'cover'}
                    className={`w-full h-full max-h-[380px] rounded-2xl ${
                      activeIsFlyer
                        ? 'drop-shadow-[0_14px_28px_rgba(24,24,27,0.16)]'
                        : 'object-cover shadow-md'
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="text-[11px] text-[#71717A] text-center">
              Photographed & packed fresh by HTML Chops Akure
            </p>
          </div>

          {/* Right Details & Checklist Column */}
          <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between max-h-[55vh] md:max-h-[92vh] overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#E11D1D] uppercase tracking-wider">
                    {product.category} · {product.weight}
                  </p>
                  <h2
                    id="inspect-modal-title"
                    className="font-display text-2xl font-bold text-[#18181B] leading-tight"
                  >
                    {product.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close product details"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F7F3EC] hover:bg-[#EFE6D5] text-[#18181B] shrink-0 cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="inline-flex items-baseline gap-2 bg-[#FAF4E8] border border-[#EAE0CE] px-3.5 py-2 rounded-xl">
                <span className="font-display text-2xl font-bold text-[#18181B] tabular-nums">
                  {formatNaira(product.priceNaira)}
                </span>
                <span className="text-xs text-[#71717A]">
                  Tulle & ribbon gift wrap included
                </span>
              </div>

              <p className="text-sm text-[#52525B] leading-relaxed">
                {product.description}
              </p>

              {product.itemsList && product.itemsList.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#18181B]">
                      What&apos;s Inside This Basket
                    </h3>
                    <span className="text-[11px] font-medium text-[#71717A]">
                      {product.itemsList.length} curated entries
                    </span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white border border-[#EFEAE0] rounded-2xl p-3.5 max-h-48 overflow-y-auto">
                    {product.itemsList.map((entry) => (
                      <li
                        key={entry}
                        className="flex items-start gap-2 text-xs text-[#27272A] leading-snug"
                      >
                        <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-5 mt-5 border-t border-[#EFEAE0] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  onAddToCart({
                    id: product.id,
                    name: product.name,
                    priceNaira: product.priceNaira,
                    meta: `${product.weight} · ${product.category}`,
                    image: product.photo || product.image,
                    type: 'package',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {qtyInCart > 0 ? `Add Another (${qtyInCart} in Bag)` : 'Add to Order Bag'}
                </span>
              </motion.button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#18181B] bg-[#FFC700] hover:bg-[#F5B800] rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

interface GalleryLightboxModalProps {
  items: HamperGalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onInspectProduct: (productId: string) => void;
}

export function GalleryLightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  onInspectProduct,
}: GalleryLightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];
  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label={current.caption}
      >
        <div
          className="fixed inset-0"
          onClick={onClose}
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={MODAL_SPRING}
          className="relative z-10 w-full max-w-4xl bg-[#FFFDF9] border border-[#EAE0CE] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[92vh]"
        >
          {/* Image Canvas */}
          <div className="md:col-span-7 relative bg-[#18181B] flex items-center justify-center min-h-[280px] sm:min-h-[440px]">
            <ResilientImage
              src={current.src}
              alt={current.alt}
              className="w-full h-full max-h-[540px] object-cover"
            />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#FFC700]" />
              <span>{current.badge}</span>
            </div>
            <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-xs font-medium tabular-nums">
              {activeIndex + 1} / {items.length}
            </div>

            <button
              type="button"
              onClick={() => onChangeIndex(prevIndex)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#18181B] shadow-md flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex(nextIndex)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#18181B] shadow-md flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Editorial Details */}
          <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E11D1D]">
                    Real Dispatch Photo
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#18181B] mt-1">
                    {current.caption}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-full bg-[#F7F3EC] hover:bg-[#EFE6D5] text-[#18181B] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-[#52525B] leading-relaxed">
                {current.story}
              </p>

              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#18181B]">
                  Spotted Inside
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {current.featuredItems.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-[#FAF4E8] border border-[#EAE0CE] text-xs font-medium text-[#18181B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  const targetId = current.linkedProductId;
                  onClose();
                  onInspectProduct(targetId);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors cursor-pointer"
              >
                <Gift className="w-4 h-4" />
                <span>Inspect Matching Hamper</span>
              </button>
              <a
                href={buildWhatsAppOrderUrl(
                  `Hello HTML Chops! I saw the "${current.caption}" hamper photo and would like to order a similar basket.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#18181B] bg-[#FFC700] hover:bg-[#F5B800] rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request This Basket on WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
