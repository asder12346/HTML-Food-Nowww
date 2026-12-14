import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CONTACT_EMAIL,
  LOCATION_ADDRESS,
  WHATSAPP_DISPLAY,
  buildWhatsAppOrderUrl,
} from '../data/catalog';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Akure');
  const [topic, setTopic] = useState('Food & Pantry Order');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsAppText = [
    'Hello HTML Chops! Contact Form Inquiry:',
    `• Name: ${name.trim() || 'Guest'}`,
    phone.trim() ? `• Phone: ${phone.trim()}` : '',
    email.trim() ? `• Email: ${email.trim()}` : '',
    `• City: ${city}`,
    `• Topic: ${topic}`,
    message.trim() ? `• Message: ${message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsAppUrl = buildWhatsAppOrderUrl(whatsAppText);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact-section"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-t border-[#EFEAE0] scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#E11D1D]">Get in Touch</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] tracking-tight text-balance">
              Questions, Catering & Bulk Foodstuff Orders
            </h2>
            <p className="text-base text-[#52525B] leading-relaxed">
              Send us a message for custom diaspora export crates, private
              dining at Fonts Hall Complex, or recurring office meal deliveries
              in Akure, Ondo State, and Abuja.
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#EFEAE0]">
            <div className="flex items-start gap-3 pt-4">
              <Phone className="w-4 h-4 text-[#E11D1D] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#71717A]">Direct WhatsApp</div>
                <a
                  href={buildWhatsAppOrderUrl(
                    'Hello HTML Chops, I have a question.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-[#18181B] hover:text-[#E11D1D] transition-colors tabular-nums"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#E11D1D] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#71717A]">Email Desk</div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm font-bold text-[#18181B] hover:text-[#E11D1D] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#E11D1D] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#71717A]">Akure Flagship</div>
                <p className="text-sm text-[#3F3F46] leading-relaxed">
                  {LOCATION_ADDRESS}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#EFEAE0] rounded-2xl p-6 sm:p-8 shadow-xs">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="py-6 space-y-5"
            >
              <div className="flex items-center gap-2.5 text-[#16A34A]">
                <CheckCircle2 className="w-5 h-5" />
                <h3 className="font-display text-xl font-bold text-[#18181B]">
                  Inquiry prepared for our Akure desk
                </h3>
              </div>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Thank you,{' '}
                <span className="text-[#18181B] font-semibold">{name}</span>.
                For the fastest reply, forward this formatted message straight
                to our WhatsApp line or reset to send another note.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp ({WHATSAPP_DISPLAY})</span>
                </motion.a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-3 text-sm font-semibold text-[#52525B] hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Edit or Send Another
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-2 focus:outline-[#E11D1D]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0803 000 0000"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] tabular-nums focus:outline-2 focus:outline-[#E11D1D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Email (optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-2 focus:outline-[#E11D1D]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-city"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    City / Region
                  </label>
                  <select
                    id="contact-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] focus:outline-2 focus:outline-[#E11D1D]"
                  >
                    <option value="Akure">Akure</option>
                    <option value="Ondo Town">Ondo Town</option>
                    <option value="Abuja">Abuja</option>
                    <option value="Ibadan">Ibadan</option>
                    <option value="Other Nigerian State">
                      Other Nigerian State
                    </option>
                    <option value="International Export">
                      International Export
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-[#18181B]"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] focus:outline-2 focus:outline-[#E11D1D]"
                  >
                    <option value="Food & Pantry Order">
                      Food & Pantry Order
                    </option>
                    <option value="Table Reservation">Table Reservation</option>
                    <option value="Corporate & Event Catering">
                      Corporate & Event Catering
                    </option>
                    <option value="Export Bulk Bundle">
                      Export Bulk Bundle
                    </option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#18181B]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us the dishes, export bundles, delivery date, or table details you need..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] rounded-xl text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-2 focus:outline-[#E11D1D]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#71717A]">
                  Direct response within minutes on WhatsApp ({WHATSAPP_DISPLAY}).
                </p>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E11D1D] hover:bg-[#C81818] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </motion.button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
