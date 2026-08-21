import { Phone, MessageCircle, MapPin, Clock, Navigation } from 'lucide-react';
import { useSettings } from '@/lib/settings';
import { useReveal } from '@/lib/useReveal';

type ContactProps = {
  onConsult: () => void;
};

export default function Contact({ onConsult }: ContactProps) {
  const { settings } = useSettings();
  const { ref, visible } = useReveal<HTMLDivElement>();

  const mapsQuery = encodeURIComponent(settings.address);
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const whatsappSimple = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    "Hello AG Interior, I'm interested in your interior design services. I'd like to know more."
  )}`;

  return (
    <section id="contact" className="bg-ink-950 py-24 sm:py-32">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 sm:px-8`}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <p className="text-gold-400 text-xs tracking-widest uppercase mb-4">Contact</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-ivory-50 leading-[1.05]">
              Let’s create
              <br />
              something beautiful.
            </h2>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <MapPin size={20} className="text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-ivory-100/50 text-[11px] tracking-widest uppercase mb-1">Address</p>
                  <p className="text-ivory-50 text-[15px] leading-relaxed">{settings.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone size={20} className="text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-ivory-100/50 text-[11px] tracking-widest uppercase mb-1">Phone</p>
                  <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="text-ivory-50 text-[15px] hover:text-gold-400 transition-colors">
                    {settings.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock size={20} className="text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-ivory-100/50 text-[11px] tracking-widest uppercase mb-1">Opening Hours</p>
                  <p className="text-ivory-50 text-[15px]">{settings.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={`tel:${settings.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-400 hover:bg-gold-500 text-ink-950 text-[12px] tracking-widest uppercase font-medium transition-colors"
              >
                <Phone size={16} /> Call Now
              </a>
              <a
                href={whatsappSimple}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-ivory-200/25 hover:border-ivory-200/60 text-ivory-50 text-[12px] tracking-widest uppercase font-medium transition-colors"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-ivory-200/25 hover:border-ivory-200/60 text-ivory-50 text-[12px] tracking-widest uppercase font-medium transition-colors"
              >
                <Navigation size={16} /> Get Directions
              </a>
            </div>

            <button
              onClick={onConsult}
              className="mt-4 text-gold-400 text-[13px] tracking-wide underline-offset-4 hover:underline"
            >
              or start a full project enquiry →
            </button>
          </div>

          {/* Map */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-ink-900">
            <iframe
              title="AG Interior location map"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="absolute inset-0 w-full h-full grayscale contrast-[1.1]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory-200/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
