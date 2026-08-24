import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/content';
import { useSettings } from '@/lib/settings';

type NavbarProps = {
  onConsult: () => void;
};

export default function Navbar({ onConsult }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { settings } = useSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ink-950/90 backdrop-blur-md py-3 shadow-[0_1px_0_0_rgba(255,255,255,0.06)]'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
          <a href="#home" className="group flex items-center gap-2.5" aria-label="AG Interior home">
            <span className="font-display text-2xl font-semibold tracking-tight text-ivory-50">
              Fine Oak<span className="text-gold-400">.</span>
            </span>
            <span className="hidden sm:inline text-[10px] tracking-widest uppercase text-ivory-200/70 font-medium border-l border-ivory-200/20 pl-2.5">
              Interior
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] tracking-wide text-ivory-100/80 hover:text-gold-400 transition-colors duration-300"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onConsult}
              className="hidden sm:inline-flex items-center px-5 py-2.5 text-[12px] tracking-widest uppercase font-medium text-ink-950 bg-gold-400 hover:bg-gold-500 transition-colors duration-300"
            >
              Get Free Consultation
            </button>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden text-ivory-50 p-1.5"
              aria-label="Open menu"
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile menu */}
      <div
        className={`fixed inset-0 z-[60] bg-ink-950 transition-opacity duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <span className="font-display text-2xl font-semibold text-ivory-50">
            AG<span className="text-gold-400">.</span>
          </span>
          <button onClick={() => setOpen(false)} className="text-ivory-50 p-1.5" aria-label="Close menu">
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 mt-16 px-8">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display text-4xl text-ivory-50 hover:text-gold-400 transition-colors duration-300 py-3"
              style={{
                animation: open ? `fadeUp 0.6s ${i * 0.07}s both` : undefined,
              }}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="absolute bottom-10 inset-x-0 flex flex-col items-center gap-4">
          <button
            onClick={() => {
              setOpen(false);
              onConsult();
            }}
            className="px-8 py-3.5 text-[12px] tracking-widest uppercase font-medium text-ink-950 bg-gold-400"
          >
            Get Free Consultation
          </button>
          <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="text-ivory-100/70 text-sm tracking-wide">
            {settings.phone}
          </a>
        </div>
      </div>
    </>
  );
}
