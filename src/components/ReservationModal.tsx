import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, MessageCircle, X } from 'lucide-react';
import {
  LOCATION_ADDRESS,
  WHATSAPP_DISPLAY,
  buildWhatsAppOrderUrl,
} from '../data/catalog';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('4');
  const [date, setDate] = useState('2026-12-12');
  const [time, setTime] = useState('18:30');
  const [notes, setNotes] = useState('');
  const [prepared, setPrepared] = useState(false);

  if (!isOpen) return null;

  const message = [
    'Hello HTML Foods! I would like to reserve a table at Fonts Hall Complex, Akure:',
    `• Guest Name: ${guestName.trim() || 'Guest'}`,
    phone.trim() ? `• Phone: ${phone.trim()}` : '',
    `• Party Size: ${guests} Guests`,
    `• Date: ${date}`,
    `• Preferred Time: ${time}`,
    notes.trim() ? `• Notes / Dish Pre-order: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const bookingUrl = buildWhatsAppOrderUrl(message);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPrepared(true);
  };

  const handleClose = () => {
    setPrepared(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
    >
      <div className="fixed inset-0" onClick={handleClose} aria-hidden="true" />
      <div className="relative z-10 bg-white border border-[#EFEAE0] text-[#18181B] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E11D1D]">
              <Calendar className="w-3.5 h-3.5" />
              <span>Akure Flagship Dining Room</span>
            </div>
            <h2
              id="reserve-modal-title"
              className="font-display text-2xl font-bold text-[#18181B]"
            >
              Reserve a Table
            </h2>
            <p className="text-xs text-[#52525B]">{LOCATION_ADDRESS}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close reservation dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#F7F3EC] text-[#52525B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {prepared ? (
          <div className="space-y-5 pt-2">
            <div className="p-4 rounded-xl bg-[#FAF4E8] border border-[#EAE0CE] space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#16A34A]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Reservation summary ready</span>
              </div>
              <p className="text-sm text-[#18181B] leading-relaxed">
                Table for <span className="font-bold">{guests}</span> on{' '}
                <span className="font-bold tabular-nums">{date}</span> at{' '}
                <span className="font-bold tabular-nums">{time}</span> under{' '}
                <span className="font-bold">{guestName}</span>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPrepared(false)}
                className="px-4 py-2.5 text-sm font-semibold text-[#52525B] hover:text-[#18181B] cursor-pointer"
              >
                Edit Details
              </button>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Booking to WhatsApp ({WHATSAPP_DISPLAY})</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="res-name"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Full Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Chukwuemeka Okafor"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-2 focus:outline-[#E11D1D]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="res-phone"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Phone / WhatsApp Number
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0803 000 0000"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] tabular-nums focus:outline-2 focus:outline-[#E11D1D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="res-guests"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Guests
                </label>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] tabular-nums focus:outline-2 focus:outline-[#E11D1D]"
                >
                  {['1', '2', '4', '6', '8', '10', '12+'].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="res-date"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] tabular-nums focus:outline-2 focus:outline-[#E11D1D]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="res-time"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Time
                </label>
                <input
                  id="res-time"
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] tabular-nums focus:outline-2 focus:outline-[#E11D1D]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="res-notes"
                className="block text-xs font-semibold text-[#18181B]"
              >
                Special Requests or Dish Pre-Order (optional)
              </label>
              <textarea
                id="res-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Anniversary table, fresh Akure Pounded Yam & Egusi ready for 6:30 PM..."
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-2 focus:outline-[#E11D1D]"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 text-sm font-semibold text-[#52525B] hover:text-[#18181B] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Review Booking</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
