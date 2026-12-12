import { useState } from 'react';
import { ExternalLink, Instagram, Mail, MapPin, Phone, X } from 'lucide-react';
import {
  CONTACT_EMAIL,
  LOCATION_ADDRESS,
  WHATSAPP_CATALOG_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppOrderUrl,
} from '../data/catalog';
import type { ActivePage } from './Navbar';

interface FooterProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

type LegalDocKey = 'shipping' | 'terms' | 'refund' | 'privacy' | null;

const LEGAL_CONTENT: Record<
  Exclude<LegalDocKey, null>,
  { title: string; body: string }
> = {
  shipping: {
    title: 'Shipping Policy',
    body: 'Hot dining orders within Akure are dispatched immediately from our Fonts Hall Complex kitchen. Vacuum-sealed Nigerian foodstuff packages ship nationwide across all 36 states within 24–72 hours and internationally via express air freight in 4–7 business days.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'All orders placed via our Order Bag or directly on WhatsApp (0906 701 9742) are confirmed upon payment verification or dine-in reservation confirmation. Export bundle weights are verified prior to vacuum sealing.',
  },
  refund: {
    title: 'Refund Policy',
    body: 'If any pantry parcel arrives damaged, unsealed, or incorrect, please message our Akure dispatch desk on WhatsApp within 24 hours of delivery with a clear photo for an immediate replacement or refund.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'Delivery addresses, reservation details, and contact numbers shared for WhatsApp ordering are used solely to fulfill your meal or pantry order and coordinate table bookings.',
  },
};

export function Footer({ onNavigate }: FooterProps) {
  const [activeLegal, setActiveLegal] = useState<LegalDocKey>(null);

  return (
    <footer className="bg-[#FAF4E8] text-[#18181B] border-t border-[#EAE0CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-full bg-[#E11D1D] flex items-center justify-center"
              >
                <span className="w-2.5 h-2.5 rounded-full border-2 border-white" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#18181B] tracking-tight">
                HTML CHOPS
              </h2>
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed max-w-sm">
              HTML Chops — hyper tasty meal language. Authentic Nigerian dining in
              Akure and premium Nigerian foodstuffs delivered across Nigeria and
              worldwide — from dried fish to palm oil and freshly roasted spices.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_CATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E11D1D] hover:underline transition-colors"
              >
                <span>Open WhatsApp Catalog</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#18181B]">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#52525B]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#E11D1D] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('menu-location', 'dining-menu-section')
                  }
                  className="hover:text-[#E11D1D] transition-colors cursor-pointer"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu-location', 'packages-section')}
                  className="hover:text-[#E11D1D] transition-colors cursor-pointer"
                >
                  Food Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'contact-section')}
                  className="hover:text-[#E11D1D] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#18181B]">Legal</h3>
            <ul className="space-y-2.5 text-sm text-[#52525B]">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveLegal('shipping')}
                  className="hover:text-[#E11D1D] transition-colors cursor-pointer"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveLegal('terms')}
                  className="hover:text-[#E11D1D] transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveLegal('refund')}
                  className="hover:text-[#E11D1D] transition-colors cursor-pointer"
                >
                  Refund Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveLegal('privacy')}
                  className="hover:text-[#E11D1D] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-[#18181B]">Contact Us</h3>
            <ul className="space-y-3 text-sm text-[#52525B]">
              <li>
                <a
                  href={buildWhatsAppOrderUrl(
                    'Hello HTML Chops, I would like to place an order.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#E11D1D] transition-colors tabular-nums font-medium"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#E11D1D]" />
                  <span>{WHATSAPP_DISPLAY} (WhatsApp Direct Orders)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#E11D1D] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#E11D1D]" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#E11D1D]" />
                <span className="leading-relaxed">{LOCATION_ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#EAE0CE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© 2026 HTML Chops. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#52525B] hover:text-[#E11D1D] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
            <a
              href={WHATSAPP_CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#52525B] hover:text-[#E11D1D] transition-colors"
            >
              WhatsApp Catalog
            </a>
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {activeLegal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div className="bg-white border border-[#EFEAE0] text-[#18181B] max-w-lg w-full rounded-2xl p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h3
                id="legal-modal-title"
                className="font-display text-xl font-bold"
              >
                {LEGAL_CONTENT[activeLegal].title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                aria-label="Close modal"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#F7F3EC] text-[#52525B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {LEGAL_CONTENT[activeLegal].body}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                className="px-5 py-2 text-sm font-semibold bg-[#E11D1D] text-white rounded-full hover:bg-[#C81818] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
