import { useState } from 'react';
import {
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  WHATSAPP_CATALOG_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppOrderUrl,
  formatNaira,
} from '../data/catalog';
import type { CartAddItem } from './HomePage';
import { ResilientImage } from './ResilientImage';

export interface CartItem extends CartAddItem {
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

type FulfillmentOption =
  | 'Akure Local Delivery'
  | 'Dine-In / Pickup at Fonts Hall Complex'
  | 'Nationwide / Worldwide Export Dispatch';

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [fulfillment, setFulfillment] = useState<FulfillmentOption>(
    'Akure Local Delivery'
  );

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.priceNaira * item.quantity,
    0
  );

  const lines = items.map(
    (item) =>
      `• ${item.quantity}x ${item.name} (${formatNaira(
        item.priceNaira * item.quantity
      )})`
  );

  const messageParts = [
    'Hello HTML Chops! I would like to place an order:',
    '',
    ...lines,
    '',
    `Estimated Subtotal: ${formatNaira(subtotal)}`,
    `Fulfillment: ${fulfillment}`,
    customerName.trim() ? `Name: ${customerName.trim()}` : '',
    deliveryAddress.trim()
      ? `Delivery Address / Note: ${deliveryAddress.trim()}`
      : '',
  ].filter(Boolean);

  const checkoutWhatsAppUrl = buildWhatsAppOrderUrl(messageParts.join('\n'));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-bag-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-white text-[#18181B] h-full flex flex-col shadow-2xl border-l border-[#EFEAE0]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#EFEAE0] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E11D1D]" />
            <h2
              id="order-bag-title"
              className="font-display text-xl font-bold text-[#18181B]"
            >
              Your Order Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Order Bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#F7F3EC] text-[#52525B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FFF5E6] text-[#E11D1D] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-lg font-bold text-[#18181B]">
                  Your bag is currently empty
                </p>
                <p className="text-sm text-[#52525B]">
                  Add freshly cooked Akure meals or foodstuff bundles to send
                  your order straight to our WhatsApp desk.
                </p>
              </div>
              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppOrderUrl(
                    'Hello HTML Chops! I would like to place an order.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Directly on WhatsApp ({WHATSAPP_DISPLAY})</span>
                </a>
                <a
                  href={WHATSAPP_CATALOG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#18181B] bg-[#FAF4E8] hover:bg-[#F3E9D6] border border-[#EAE0CE] rounded-full transition-colors"
                >
                  <span>Browse Full WhatsApp Catalog</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 pb-4 border-b border-[#F2ECE1]"
                  >
                    <div className="w-20 h-16 rounded-xl overflow-hidden bg-[#F7F3EC] shrink-0">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#18181B] leading-snug">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#71717A] hover:text-[#E11D1D] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#52525B]">{item.meta}</p>
                      <div className="pt-1.5 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#E5DFD3] rounded-full bg-[#FFFDF9]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#18181B] hover:bg-[#FAF4E8] rounded-l-full cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#18181B] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#18181B] hover:bg-[#FAF4E8] rounded-r-full cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-[#18181B] tabular-nums">
                          {formatNaira(item.priceNaira * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment & Customer Details */}
              <div className="space-y-4 pt-1">
                <div className="space-y-1.5">
                  <label
                    htmlFor="fulfillment-select"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Fulfillment Method
                  </label>
                  <select
                    id="fulfillment-select"
                    value={fulfillment}
                    onChange={(e) =>
                      setFulfillment(e.target.value as FulfillmentOption)
                    }
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] focus:outline-2 focus:outline-[#E11D1D]"
                  >
                    <option value="Akure Local Delivery">
                      Akure Local Delivery
                    </option>
                    <option value="Dine-In / Pickup at Fonts Hall Complex">
                      Dine-In / Pickup at Fonts Hall Complex
                    </option>
                    <option value="Nationwide / Worldwide Export Dispatch">
                      Nationwide / Worldwide Export Dispatch
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="customer-name-input"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="customer-name-input"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Adebayo Ogunleye"
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-2 focus:outline-[#E11D1D]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="delivery-address-input"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Delivery Location or Spice Note (optional)
                  </label>
                  <textarea
                    id="delivery-address-input"
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Street address in Akure, state/city, or export destination..."
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-2 focus:outline-[#E11D1D]"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#EFEAE0] bg-[#FFFDF9] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#52525B]">Order Subtotal</span>
              <span className="font-display text-xl font-bold text-[#18181B] tabular-nums">
                {formatNaira(subtotal)}
              </span>
            </div>

            <a
              href={checkoutWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Order via WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>

            <div className="flex items-center justify-between text-xs text-[#71717A]">
              <button
                type="button"
                onClick={onClearCart}
                className="hover:text-[#18181B] underline cursor-pointer"
              >
                Clear bag
              </button>
              <a
                href={WHATSAPP_CATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#E11D1D] font-semibold hover:underline"
              >
                <span>Open WhatsApp Catalog</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
