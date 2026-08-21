import { Phone, MessageCircle, FileText } from 'lucide-react';
import { useSettings } from '@/lib/settings';

type MobileBarProps = {
  onConsult: () => void;
};

export default function MobileBar({ onConsult }: MobileBarProps) {
  const { settings } = useSettings();
  const whatsapp = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    "Hello AG Interior, I'm interested in your interior design services. I'd like to know more."
  )}`;

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 border-t border-ivory-200/10 bg-ink-950/95 backdrop-blur-md">
      <a
        href={`tel:${settings.phone.replace(/\s/g, '')}`}
        className="flex flex-col items-center justify-center gap-1 py-3 text-ivory-100/80 active:bg-ink-800 transition-colors"
      >
        <Phone size={20} strokeWidth={1.5} />
        <span className="text-[10px] tracking-wide">Call</span>
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 py-3 text-[#25D366] active:bg-ink-800 transition-colors"
      >
        <MessageCircle size={20} strokeWidth={1.5} />
        <span className="text-[10px] tracking-wide">WhatsApp</span>
      </a>
      <button
        onClick={onConsult}
        className="flex flex-col items-center justify-center gap-1 py-3 text-gold-400 active:bg-ink-800 transition-colors"
      >
        <FileText size={20} strokeWidth={1.5} />
        <span className="text-[10px] tracking-wide">Get Quote</span>
      </button>
    </div>
  );
}
