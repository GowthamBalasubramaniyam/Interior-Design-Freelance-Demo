import { MessageCircle } from 'lucide-react';
import { useSettings } from '@/lib/settings';

export default function FloatingWhatsApp() {
  const { settings } = useSettings();
  const url = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    "Hello AG Interior, I'm interested in your interior design services. I'd like to know more."
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-40 right-5 bottom-24 lg:bottom-6 inline-flex items-center gap-2.5 pl-4 pr-5 py-3.5 bg-[#25D366] hover:bg-[#1fae54] text-white shadow-xl shadow-black/20 transition-colors group"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={22} className="shrink-0" />
      <span className="hidden sm:inline text-[13px] font-medium tracking-wide">Chat With Us</span>
    </a>
  );
}
