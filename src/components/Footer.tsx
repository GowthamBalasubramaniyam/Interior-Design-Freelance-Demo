import { Phone, MessageCircle } from 'lucide-react';
import { useSettings } from '@/lib/settings';
import { NAV_LINKS } from '@/lib/content';

type FooterProps = {
  onConsult: () => void;
};

export default function Footer({ onConsult }: FooterProps) {
  const { settings } = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 border-t border-ivory-200/10 pt-16 pb-28 lg:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <span className="font-display text-2xl font-semibold text-ivory-50">
              Fine Oak<span className="text-gold-400">.</span> Interior
            </span>
            <p className="text-ivory-100/50 text-[14px] mt-4 max-w-xs leading-relaxed">
              Thoughtfully designed interiors. Beautifully executed. Chennai, Tamil Nadu.
            </p>
          </div>

          <div>
            <p className="text-ivory-100/40 text-[11px] tracking-widest uppercase mb-4">Explore</p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-ivory-100/70 hover:text-gold-400 text-[14px] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-ivory-100/40 text-[11px] tracking-widest uppercase mb-4">Get in Touch</p>
            <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-ivory-100/70 hover:text-gold-400 text-[14px] transition-colors mb-2.5">
              <Phone size={15} /> {settings.phone}
            </a>
            <a
              href={`https://wa.me/${settings.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-ivory-100/70 hover:text-gold-400 text-[14px] transition-colors mb-4"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
            <button
              onClick={onConsult}
              className="inline-flex items-center px-5 py-3 bg-gold-400 hover:bg-gold-500 text-ink-950 text-[11px] tracking-widest uppercase font-medium transition-colors"
            >
              Get Free Consultation
            </button>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-ivory-200/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-ivory-100/40 text-[12px]">© {year} Fine Oak. All rights reserved.</p>
          <p className="text-ivory-100/40 text-[12px]">Interior Designer in Thoraipakkam, Chennai</p>
        </div>
      </div>
    </footer>
  );
}
